#!/usr/bin/env python3
"""Build the offline Li River New Year 2027 itinerary microsite."""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
ASSETS = ROOT / "assets"
SITE_SLUG = "liriver-2027-newyear"
VERSION_RE = re.compile(r"^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$")


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def normalize_version(value: str) -> str:
    version = value.strip().removeprefix("v")
    if not VERSION_RE.fullmatch(version):
        raise SystemExit(f"Invalid semantic version: {value!r}")
    return version


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--version",
        default=os.environ.get("RELEASE_VERSION", ""),
        help="Semantic version; defaults to RELEASE_VERSION or the VERSION file",
    )
    parser.add_argument(
        "--revision",
        default=os.environ.get("GITHUB_SHA", "local"),
        help="Git revision to record; defaults to GITHUB_SHA or 'local'",
    )
    parser.add_argument(
        "--built-at",
        default=os.environ.get("BUILD_TIME", ""),
        help="UTC ISO-8601 build timestamp; defaults to BUILD_TIME or current time",
    )
    parser.add_argument(
        "--output-dir",
        default=str(ROOT / "dist"),
        help="Directory for generated files (default: <repo>/dist)",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    version = normalize_version(args.version or read_text(ROOT / "VERSION"))
    revision = args.revision.strip() or "local"
    revision_short = revision[:7] if re.fullmatch(r"[0-9a-fA-F]{7,40}", revision) else revision[:12]
    if args.built_at:
        built_at = args.built_at.strip()
    else:
        built_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    built_date = built_at[:10]

    template = read_text(SRC / "index.template.html")
    css = read_text(SRC / "style.css")
    app = read_text(SRC / "app.js")

    route_path = ASSETS / "route.json"
    map_path = ASSETS / "map_z11.png"
    route_bytes = route_path.read_bytes()
    map_bytes = map_path.read_bytes()
    route = json.loads(route_bytes.decode("utf-8"))
    map_b64 = base64.b64encode(map_bytes).decode("ascii")
    route_js = json.dumps(route, ensure_ascii=False, separators=(",", ":"))
    app = app.replace("__ROUTE_DATA__", route_js, 1)
    app = app.replace('"__MAP_IMAGE__"', '"data:image/png;base64,' + map_b64 + '"', 1)

    html = template.replace("__STYLE__", css, 1).replace("__SCRIPT__", app, 1)
    substitutions = {
        "__APP_VERSION__": version,
        "__BUILD_REV__": revision_short,
        "__BUILD_TIME__": built_at,
        "__BUILD_DATE__": built_date,
    }
    for marker, value in substitutions.items():
        html = html.replace(marker, value)

    leftovers = sorted(set(re.findall(r"__[A-Z][A-Z0-9_]+__", html)))
    if leftovers:
        raise SystemExit("Unreplaced markers: " + ", ".join(leftovers))

    output_dir = Path(args.output_dir).expanduser().resolve()
    output_dir.mkdir(parents=True, exist_ok=True)
    output = output_dir / "index.html"
    output_bytes = html.encode("utf-8")
    output.write_bytes(output_bytes)

    info = {
        "name": SITE_SLUG,
        "version": version,
        "revision": revision,
        "revisionShort": revision_short,
        "builtAt": built_at,
        "file": "index.html",
        "bytes": len(output_bytes),
        "sha256": sha256_bytes(output_bytes),
        "inputs": {
            "route.json": sha256_bytes(route_bytes),
            "map_z11.png": sha256_bytes(map_bytes),
        },
    }
    (output_dir / "build-info.json").write_text(
        json.dumps(info, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    print(f"{SITE_SLUG} v{version} ({revision_short})")
    print(f"built: {output} ({len(output_bytes) / 1024:.1f} KB, sha256 {info['sha256'][:12]})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
