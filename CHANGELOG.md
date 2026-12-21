# 更新日志

本项目的版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)，格式为 `MAJOR.MINOR.PATCH`。所有正式版本以 `VERSION` 文件、Git 标签 `vX.Y.Z` 与 GitHub Release 为准。

## [1.0.0] - 2026-12-21

首个自动构建并公开发布的版本。

### Added

- 2026.12.31 夜—2027.01.03「2.5 天漓江长线」离线单页行程：三套可切换方案、路线地图、GPX 海拔剖面、逐日时间线、票务、住宿接驳、预算、分工与安全规则、行前确认单。
- 一键离线构建：`src/` 模板 + `assets/` 路线与地图 → 单文件 `dist/index.html`；构建时写入版本号、短提交 SHA 与 UTC 构建时间，并输出 `build-info.json`。
- 构建产物自动检查：版本元数据、必要 DOM ID、重复 ID、页内锚点、关键文案、离线资源与外部依赖约束。
- GitHub Actions 自动发布：`main` 推送自动构建并更新 `gh-pages`；`v*` 标签额外生成带版本号的单文件 GitHub Release 资产；支持 PR 校验和 `workflow_dispatch` 手动触发。

### Changed

- 深圳 1–2 人改为不参与全程的「机动汇合组」：D1 可选追线 10km，D2 跟杨堤→兴坪精华段后坐车去阳朔酒店，D3 自由安排/汇合。
- A「首尾连穿」升为主推：武汉 4 人走 D1 25.0 + D2 27.8 + D3 18.7 = 71.6km；D2 精华段固定在 1 月 2 日。
- B 保留为武汉 4 人全员可承受 31.8km / ↑864m 的极限选项；C 改为涉水点未核实、雨天或想稳到达日的降级方案。
- 统一项目命名与目录：项目 slug `liriver-2027-newyear`，站点产物 `dist/index.html`，版本资产 `liriver-2027-newyear-v<version>.html`；旧版草稿不再随当前构建输出。

### Notes

- 车次余票为 2026-12-21 11:32 的公开快照，最终以 12306 实时为准；D1 km10.2 涉水点与 S1/S2 接驳路口须出发前核实。
- 底图数据 © OpenStreetMap contributors（ODbL），已内嵌离线瓦片；原 GPX 与路线统计为 2025 年 3 月记录，不代表 2027 年元旦实时路况。
