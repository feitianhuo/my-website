# section-scroll Specification

## Purpose
TBD - created by archiving change add-navigation. Update Purpose after archive.
## Requirements
### Requirement: 导航链接平滑滚动到对应 section

系统 MUST 支持通过导航链接将视图切换到对应的 section：

- `首页` → `#home`
- `项目` → `#projects`
- `联系我` → `#contact`

当用户未开启减少动效偏好时，切换 SHOULD 使用平滑滚动（smooth scroll）。当检测到 `prefers-reduced-motion: reduce` 时，系统 MUST 禁用平滑滚动（回退为立即跳转或无动画滚动）。

#### Scenario: 点击“项目”后滚动到 Projects
- **WHEN** 用户点击导航栏中的“项目”
- **THEN** 页面滚动/跳转到 `id="projects"` 的 section

#### Scenario: 目标 section 不存在时不抛错（异常场景）
- **WHEN** 用户点击任意导航链接且目标 `id` 在页面中不存在
- **THEN** 系统 MUST 不抛出运行时错误，且页面保持可交互

