# 漓江元旦徒步 · 2.5 天长线

2027 年元旦（2026.12.31 夜—2027.01.03）桂林—漓江—阳朔徒步的**离线单文件交互行程站**。武汉 4 人走 A「首尾连穿」主线；深圳 1–2 人不要求走全程，作为机动汇合组，可在 D1 追线、D2 跟精华到兴坪后乘接应车去酒店、D3 自由安排/汇合。

- 在线站点（首次需由仓库管理员启用 Pages，见[部署说明](#部署说明)）：<https://quadimodo.github.io/hiking-plan/>
- 自动构建：[Build & Publish](https://github.com/quadimodo/hiking-plan/actions/workflows/publish.yml)
- 版本发布：<https://github.com/quadimodo/hiking-plan/releases>
- 当前版本：见 [`VERSION`](VERSION)，变更记录见 [`CHANGELOG.md`](CHANGELOG.md)

> 车次余票、酒店房态与报价为 2026-12-21 的公开信息/估算，出发前需按 12306 与平台实时核对。D1 km10.2 涉水点、S1/S2 接驳路口必须提前核实。页面中的数据快照不代表 2027 年元旦实时状况。

## 页面内容

- 三套方案切换：A 首尾连穿 71.6km、B 前重后轻 71.6km（仅武汉强组）、C 均衡长线 54.5km（涉水/天气降级）。
- 离线路线地图（内嵌 OSM 瓦片）与 GPX 海拔剖面。切换方案会同步更新地图高亮、剖面、逐日时间线、票务备注和适合人群。
- 逐日时刻表、两辆车接驳（S1/S2 主线专车 + 兴坪接应车）、住宿候选、预算、分工与五条安全规则。
- 「我的长线确认」表单：只保存在当前浏览器，摘要手动复制，不自动发送或上传。

## 统一命名

| 对象 | 规范 |
| --- | --- |
| 项目 slug | `liriver-2027-newyear` |
| 仓库 | `quadimodo/hiking-plan` |
| 当前站点产物 | `dist/index.html`（单文件，完全离线可打开） |
| 版本号 | `VERSION` 中的 `MAJOR.MINOR.PATCH`；Git 标签 `vX.Y.Z` |
| 版本化 HTML | `liriver-2027-newyear-vX.Y.Z.html`（GitHub Release 资产） |
| Actions 工作流 | `.github/workflows/publish.yml`，名称 `Build & Publish` |
| 自动发布分支 | `gh-pages`（仅由 CI 写入） |
| 页面内嵌元数据 | `data-site-version`、`data-site-revision`、`meta[name=generator]`、页脚版本与短 SHA |

当前页面对应 `VERSION=1.0.0`，发布标签 `v1.0.0`。版本号会写入构建产物的 `<html data-site-version>`、`meta[name=generator]` 和页脚；短提交 SHA 与构建日期同样在页脚可核对。

## 快速开始

只需要 Python 3.10+（标准库，无第三方依赖），无需 Node.js。

```bash
make build    # src + assets → dist/index.html + dist/build-info.json（嵌入 VERSION 版本号）
make check    # 编译检查 + 重建 + 产物质量门禁
make serve    # 在 http://localhost:8000/ 预览 dist
```

直接运行构建：

```bash
python3 src/build.py --version "$(tr -d '[:space:]' < VERSION)" --revision local
python3 src/check.py dist/index.html --version "$(tr -d '[:space:]' < VERSION)"
```

`build.py` 的 `--version` 也接受环境变量 `RELEASE_VERSION`，`--revision` 默认读 `GITHUB_SHA`，`--built-at` 默认读 `BUILD_TIME`（否则取当前 UTC 时间）。`dist/`、`release/`、`_site/` 均为可再生的构建产物，已加入 `.gitignore`。

## 目录结构

```text
.
├── .github/workflows/publish.yml   # CI：构建、校验、发布 gh-pages、打标签即发 Release
├── assets/
│   ├── source-track.gpx           # 2025-03-27 原始 GPX（来源与审计）
│   ├── route.json                 # 从 GPX 提取的去噪剖面、轨迹与标注点
│   └── map_z11.png                # 离线 OSM 瓦片拼接底图（2×4，z11）
├── src/
│   ├── index.template.html         # 页面模板与内容
│   ├── style.css                  # 响应式视觉样式
│   ├── app.js                     # 方案切换、地图/剖面绘制、确认单逻辑
│   ├── build.py                   # 构建脚本（写入版本并内嵌资产）
│   └── check.py                   # 构建产物检查
├── VERSION                        # 语义版本，Git 标签必须与之匹配
├── CHANGELOG.md
├── Makefile
└── README.md
```

## 自动构建与发布

工作流：[`.github/workflows/publish.yml`](.github/workflows/publish.yml)，名称 `Build & Publish`。

| 触发 | 行为 |
| --- | --- |
| 推送到 `main` | 检出 → Python 3.12 → `build.py` → `check.py` → 以 `gh-pages` 分支发布当前站点 |
| 推送 `v*` 标签 | 同上；另生成 `liriver-2027-newyear-v<version>.html` 并创建 GitHub Release；标签版本必须等于 `VERSION` |
| Pull Request 到 `main` | 只构建与检查，不上线、不创建 Release |
| `workflow_dispatch` | 手动重新触发构建与发布；标签版本校验与分支相同 |

发布采用「强制更新单一 `gh-pages` 分支」：`gh-pages` 根目录只有 `index.html`、`build-info.json`、`version.txt` 与 `.nojekyll`，不保留历史。每一条主线变更可追溯；不可变的版本化 HTML 只存放在 GitHub Release 资产中。

构建报告位于 Actions 日志和 artifact（`site-v<version>`、标签时的 `release-v<version>`）；`dist/build-info.json` 记录版本、提交、构建时间、文件 SHA-256 与输入资产哈希。

## 版本发布流程

1. 合并改动到 `main`，`Build & Publish` 自动部署当前版本。
2. 修改 `VERSION` 与 `CHANGELOG.md`，提交 `chore(release): vX.Y.Z`。
3. 打附注标签并推送：`git tag -a vX.Y.Z -m "release: vX.Y.Z" && git push origin main vX.Y.Z`。
4. 标签流水线再次构建并校验版本一致，随后创建 GitHub Release 并上传 `liriver-2027-newyear-vX.Y.Z.html`。

当前 `main` 分支发布与标签发布使用同一个 concurrency 组，避免 `gh-pages` 互相覆盖。`main` 更新不会自动打标签；只有显式推送标签才会生成版本资产。

## 部署说明

站点为单页静态文件，页面不加载任何外部脚本、样式或远程图片（外链仅为可点击的信息来源）；适合直接放到 GitHub Pages。首次启用 Pages 时，如仓库设置尚未开启，请在 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，分支 `gh-pages`、目录 `/ (root)` 保存即可。启用后每次 `main` 或标签构建会由 CI 更新 `gh-pages`。

> 为什么需要这一步：`GITHUB_TOKEN` 不能调用「创建 Pages 站点」的管理员接口，即使 workflow 已申请 `pages: write`。流水线会尽力尝试启用；若仍返回 404，会在运行摘要中输出 `Enable GitHub Pages` 警告，但构建与 `gh-pages` 发布仍保持成功。管理员手动选择一次 `gh-pages / (root)` 后无需再操作，后续 CI 自动覆盖该分支。

如 Pages 设置改由 GitHub Actions 部署（`build_type=workflow`），需要同步把工作流发布步骤切换为 Pages artifact 方式；本仓库当前按分支方式设计。

## 信息与免责声明

- 路线数据来自 2025 年 3 月原 GPX（`assets/source-track.gpx`）；去噪后全程约 99.4km，A/B 主线覆盖约 71.6km。GPX 是历史记录，不代表 2027 年元旦实时封路、渡口或塌方情况。
- D1 km10.2「涉水」、D2 504m 高点体力门槛、S1/S2 接驳路口是三个必须提前确认的风险；雨天或水位不明时降级到 C 或取消江边段。
- 底图 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)（ODbL）；离线搜索取自公开瓦片。车次/余票与住宿信息为公开检索快照，最终以 12306 和平台/店家书面确认为准。
