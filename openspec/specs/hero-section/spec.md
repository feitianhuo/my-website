## ADDED Requirements

### Requirement: 首屏展示全屏 Hero Section

系统 MUST 在首页顶部渲染一个全屏高度（full-viewport height）的 `Hero Section`。`Hero Section` MUST 在视觉上居中展示以下信息：

- 姓名（name）
- 职业（role/title）
- 一句话介绍（tagline）

`Hero Section` 的内容在 light/dark 两种主题下 MUST 保持可读，并在常见视口尺寸（mobile/desktop）下不发生内容溢出导致不可交互。

#### Scenario: 初次进入页面时可见 Hero 内容
- **WHEN** 用户打开站点首页
- **THEN** 页面首屏可见居中的姓名、职业与一句话介绍

#### Scenario: 小屏设备下内容不溢出（边界场景）
- **WHEN** 用户在小屏设备（例如 360x640）打开站点首页
- **THEN** Hero 内容仍保持在可视区域内且不遮挡 CTA 的可点击/可聚焦

### Requirement: Hero 提供跳转到项目区的 CTA

系统 MUST 在 `Hero Section` 中提供一个 `CTA` 入口，用于跳转到页面内的"项目（Projects）"区域。

`CTA` MUST 可通过键盘操作（Tab 聚焦 + Enter/Space 触发），并具备可见的 focus 样式。

#### Scenario: 点击 CTA 跳转到项目区块
- **WHEN** 用户点击 `CTA` 按钮
- **THEN** 页面滚动/跳转到带有 `id="projects"` 的区块位置

#### Scenario: 项目区块不存在时的降级（异常场景）
- **WHEN** 用户点击 `CTA` 按钮且页面中不存在 `id="projects"` 的目标元素
- **THEN** 系统 MUST 不抛出运行时错误，且页面保持可交互
