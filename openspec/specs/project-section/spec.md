# project-section Specification

## Purpose
TBD - created by archiving change add-project-section. Update Purpose after archive.
## Requirements
### Requirement: 卡片式项目展示区块

系统 MUST 在 Hero Section 下方渲染一个 `project-section`，使用 `id="projects"` 作为锚点。该区块 MUST 包含最少 4 张项目卡片，并以响应式 Grid 布局排列（小屏 1 列 → 中屏 2 列 → 大屏 3 列）。

`project-section` MUST 适配 light/dark 两种主题，并在常见视口尺寸（mobile/desktop）下不发生内容溢出或布局错乱。

#### Scenario: 页面滚动到 Projects 区块时可见项目卡片
- **WHEN** 用户滚动页面至 `#projects` 区块
- **THEN** 页面渲染最少 4 张项目卡片，每张卡片包含项目名称与 GitHub 链接

#### Scenario: 小屏设备下卡片单列排列（边界场景）
- **WHEN** 用户在小屏设备（viewport < 640px）访问页面
- **THEN** 卡片以单列形式排列，图片与文字内容不溢出视口

### Requirement: 项目卡片内容结构

每张 `ProjectCard` MUST 展示以下字段：

- 项目截图（`screenshotUrl`），使用 `loading="lazy"` 与 `alt` 属性
- 项目名称（`name`）
- 项目简介（`description`）
- GitHub 链接，以 `target="_blank" rel="noopener noreferrer"` 安全方式打开

当 `screenshotUrl` 为 `null` 时，系统 MUST 以占位背景色块替代图片，且不抛出渲染错误。

#### Scenario: 渲染完整项目卡片
- **WHEN** 项目数据包含截图 URL、名称、简介、GitHub 链接
- **THEN** 卡片完整展示四项内容，截图以固定宽高比（16:9）展示

#### Scenario: 截图 URL 为 null 时的降级（异常场景）
- **WHEN** 某个项目的 `screenshotUrl` 为 `null`
- **THEN** 卡片截图区域显示占位色块，不影响名称/简介/链接的正常渲染

#### Scenario: 截图加载失败时的降级（边界场景）
- **WHEN** 截图图片请求返回错误（404 或网络异常）
- **THEN** 图片区域降级为占位背景，页面不出现破损图标或布局错位

### Requirement: 卡片悬浮微特效

系统 MUST 为每张 `ProjectCard` 提供鼠标悬浮时的视觉微特效，以增强科技感与交互反馈。

微特效 MUST 包含：卡片轻微放大、阴影增强、边框高亮。

当用户系统开启 `prefers-reduced-motion: reduce` 时，系统 MUST 禁用所有 transform/transition 动效（仍允许颜色变化）。

#### Scenario: 鼠标悬浮卡片时触发微特效
- **WHEN** 用户将鼠标悬停在任意项目卡片上
- **THEN** 卡片呈现轻微放大（scale）、阴影增强与边框高亮效果，过渡动画流畅

#### Scenario: prefers-reduced-motion 时禁用动效（无障碍边界场景）
- **WHEN** 用户系统偏好设置为 `prefers-reduced-motion: reduce` 且鼠标悬停卡片
- **THEN** 卡片不产生 scale/transform 动效，页面保持静态可交互

