#!/usr/bin/env python3
"""Validate the built single-file itinerary site."""

from __future__ import annotations

import argparse
import re
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

REQUIRED_IDS = {
    "main",
    "mapSvg",
    "profileSvg",
    "planBadge",
    "planIntro",
    "planDays",
    "confirmForm",
    "confirmText",
    "copyConfirm",
    "copyStatus",
    "logic",
    "trains",
    "stay",
    "team",
    "confirm",
}
REQUIRED_TEXT = (
    "A · 首尾连穿",
    "B · 前重后轻",
    "C · 均衡长线",
    "深圳 1–2 人",
    "71.6",
    "54.5",
    "504m",
    "24.87444, 110.49580",
)
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


class Document(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.internal_anchors: list[str] = []
        self.external_scripts: list[str] = []
        self.external_styles: list[str] = []
        self.images: list[str] = []
        self.html_attrs: dict[str, str] = {}
        self.metas: list[dict[str, str]] = []
        self.external_links: list[str] = []
        self.inline_scripts: list[str] = []
        self._in_script = False
        self._script_buf: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        data = {k: (v or "") for k, v in attrs}
        if tag == "html":
            self.html_attrs = data
        if "id" in data:
            self.ids.append(data["id"])
        if tag == "a" and data.get("href", "").startswith("#"):
            self.internal_anchors.append(data["href"][1:])
        if tag == "a" and data.get("href", "").startswith(("http://", "https://")):
            self.external_links.append(data["href"])
        if tag == "script":
            if data.get("src"):
                self.external_scripts.append(data["src"])
            else:
                self._in_script = True
                self._script_buf = []
        if tag == "link" and "stylesheet" in data.get("rel", "").split():
            self.external_styles.append(data.get("href", ""))
        if tag == "img":
            self.images.append(data.get("src", ""))
        if tag == "meta":
            self.metas.append(data)

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag not in VOID:
            self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag: str) -> None:
        if tag == "script" and self._in_script:
            self.inline_scripts.append("".join(self._script_buf))
            self._in_script = False

    def handle_data(self, data: str) -> None:
        if self._in_script:
            self._script_buf.append(data)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("html", type=Path, help="Built HTML file, e.g. dist/index.html")
    parser.add_argument("--version", required=True, help="Expected semantic version, e.g. 1.0.0")
    parser.add_argument("--revision", default="", help="Expected short revision, if supplied")
    args = parser.parse_args()

    html = args.html.read_text(encoding="utf-8")
    doc = Document()
    doc.feed(html)
    doc.close()

    errors: list[str] = []
    version = args.version.lstrip("v")
    if doc.html_attrs.get("data-site-version") != version:
        errors.append(f"version attribute mismatch: {doc.html_attrs.get('data-site-version')!r}")
    if args.revision and doc.html_attrs.get("data-site-revision") != args.revision[:7]:
        errors.append(f"revision attribute mismatch: {doc.html_attrs.get('data-site-revision')!r}")
    if not any(m.get("name") == "generator" and f"v{version}" in m.get("content", "") for m in doc.metas):
        errors.append("generator meta tag missing current version")

    counts = Counter(doc.ids)
    duplicates = sorted(name for name, count in counts.items() if count > 1)
    if duplicates:
        errors.append("duplicate ids: " + ", ".join(duplicates))
    missing_ids = sorted(REQUIRED_IDS - set(doc.ids))
    if missing_ids:
        errors.append("missing required ids: " + ", ".join(missing_ids))
    missing_anchors = sorted({anchor for anchor in doc.internal_anchors if anchor not in counts})
    if missing_anchors:
        errors.append("broken internal anchors: " + ", ".join(missing_anchors))
    missing_text = [text for text in REQUIRED_TEXT if text not in html]
    if missing_text:
        errors.append("missing required copy: " + ", ".join(missing_text))
    if doc.external_scripts:
        errors.append("external scripts found: " + ", ".join(doc.external_scripts))
    if doc.external_styles:
        errors.append("external styles found: " + ", ".join(doc.external_styles))
    remote_images = [src for src in doc.images if src.startswith(("http://", "https://", "//"))]
    if remote_images:
        errors.append("remote images found: " + ", ".join(remote_images))
    leftovers = sorted(set(re.findall(r"__[A-Z][A-Z0-9_]+__", html)))
    if leftovers:
        errors.append("unreplaced markers: " + ", ".join(leftovers))
    if not doc.inline_scripts or "const ROUTE =" not in doc.inline_scripts[-1]:
        errors.append("embedded app script missing route data")
    if "data:image/png;base64," not in html:
        errors.append("offline map image missing")
    if f"v{version}" not in html:
        errors.append("visible version missing")
    if not (600_000 <= len(html.encode("utf-8")) <= 1_500_000):
        errors.append("unexpected HTML byte size")

    if errors:
        for error in errors:
            print("FAIL:", error, file=sys.stderr)
        return 1
    print(
        f"OK: {args.html} · v{version} · {len(doc.ids)} ids · "
        f"{len(doc.internal_anchors)} internal anchors · {len(doc.external_links)} source links · "
        f"{len(html.encode('utf-8')) / 1024:.1f} KB"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
