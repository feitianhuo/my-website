## Why

当前站点只有首屏 Hero 与后续内容区块，缺少一个稳定、可预期的全局导航入口。增加固定顶部导航栏可以让访客在任意位置快速回到首页/定位到项目与联系我区块，提升信息可达性与浏览效率。

## What Changes

- 新增一个固定在页面顶部的 `Navigation`（top navbar）。
- 左侧展示个人 `Logo` 或名字（与现有品牌文案一致）。
- 右侧提供导航链接：`首页` / `项目` / `联系我`。
- 点击导航链接时，平滑滚动（smooth scroll）到对应 section。
- 滚动/切换期间为导航栏增加背景模糊（backdrop blur）与半透明底色，增强科技感与可读性。

### Out-of-scope（严禁开发）

- 不做搜索。
- 不做多级下拉菜单。
- 不做用户登录与注册。

## Capabilities

### New Capabilities

- `top-navigation`: 顶部固定导航栏能力（左侧品牌位 + 右侧导航链接）。
- `section-scroll`: 导航链接平滑滚动到页面 section，并处理滚动目标缺失的降级。
- `nav-blur`: 导航栏背景模糊/半透明效果（在滚动或切换时显著，且适配 light/dark）。

### Modified Capabilities

- （无）

## Impact

- **UI/组件**：新增 `Navigation` 组件；需要在 `App` 的布局中放置在最顶层且不遮挡内容。
- **页面结构**：需要确保存在可跳转的 section id（例如 `#home`、`#projects`、`#contact`），并考虑固定导航导致的 scroll offset（避免标题被遮住）。
- **样式**：全部使用 Tailwind（含 `backdrop-blur`、透明度、`dark:` 变体）。
- **可访问性**：导航链接需 keyboard 可达；当前激活状态（可选）需不影响可用性；外链不在本变更范围。
