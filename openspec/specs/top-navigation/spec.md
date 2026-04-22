# top-navigation Specification

## Purpose
TBD - created by archiving change add-navigation. Update Purpose after archive.
## Requirements
### Requirement: 顶部固定导航栏结构

系统 MUST 在页面顶部渲染一个固定（fixed）的 `top navigation`，在任意滚动位置都保持可见。

导航栏 MUST 包含：

- 左侧品牌位：展示个人 `Logo` 或名字
- 右侧导航链接：`首页`、`项目`、`联系我`

导航栏 MUST 适配 light/dark 两种主题，确保文本与背景对比度可读。

#### Scenario: 页面加载后顶部导航可见
- **WHEN** 用户打开站点任意位置（首次加载或刷新）
- **THEN** 顶部导航栏固定在页面顶部且可见

#### Scenario: 小屏设备下导航不换行导致不可用（边界场景）
- **WHEN** 用户在小屏设备（例如 360x640）访问页面
- **THEN** 导航链接仍可点击/可聚焦且布局不遮挡页面主要内容

