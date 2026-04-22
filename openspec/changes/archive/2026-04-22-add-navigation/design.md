## Context

本变更为个人品牌站新增固定顶部导航栏（top navbar），提供首页/项目/联系我三个入口，并支持平滑滚动到对应 section，同时在滚动/切换过程中展示背景模糊（backdrop blur）效果。

当前站点已有：

- `Hero` 首屏与 `#projects` 区块
- light/dark mode toggle（通过根节点 `.dark` class + Tailwind `dark:`）
- GitHub Pages 部署，base path 为 `/my-website/`

## Goals / Non-Goals

**Goals:**

- 提供固定顶部导航栏：
  - 左侧展示个人品牌位（Logo 或名字）
  - 右侧展示导航链接：`首页`、`项目`、`联系我`
- 导航链接支持平滑滚动到 section（smooth scroll），并处理“目标 section 不存在”时不抛错。
- 导航栏在滚动或用户触发切换时，具备可读性良好的背景模糊/半透明效果，并适配 light/dark。
- 不引入新依赖（优先使用浏览器原生能力 + Tailwind）。

**Non-Goals:**

- 不做搜索。
- 不做多级下拉菜单。
- 不做用户登录/注册。

## Decisions

### 1) 采用原生锚点 + `scroll-behavior: smooth` 为主的滚动方案

**Decision:** 导航项使用 `<a href="#<id>">` 作为主路径，同时在点击时以 JS 方式补充“固定导航高度偏移”的滚动（`scrollIntoView` + `scroll-margin-top` 或 `window.scrollTo`）。

**Rationale:**

- 原生锚点对可访问性友好（可被浏览器与辅助技术理解）。
- GitHub Pages base path 下不会引入路由问题。
- 实现简单、性能成本低。

**Alternatives considered:**

- 引入滚动库：增加 bundle 与维护成本，不必要。

### 2) 用 `scroll-margin-top` 解决固定导航遮挡标题的问题

**Decision:** 对目标 section（`#home/#projects/#contact`）使用 Tailwind `scroll-mt-*`，让浏览器在锚点滚动时自动预留顶部空间。

**Rationale:**

- 纯 CSS 解决，行为稳定。
- 与原生锚点机制兼容。

**Alternatives considered:**

- 计算导航高度并用 `window.scrollTo` 修正：可行但更易出错，优先作为补充而非主策略。

### 3) 背景模糊效果以 `backdrop-blur` + 半透明底色实现，并基于滚动状态增强

**Decision:** 导航栏默认使用轻量半透明背景；当页面发生滚动（`scrollY > 0`）或点击触发导航切换时，提升模糊/不透明度以增强可读性。

**Rationale:**

- “科技感”与可读性兼顾。
- `backdrop-filter` 在不支持的浏览器会自然降级为无模糊（仍有半透明底色）。

**Alternatives considered:**

- 总是强模糊：会让首屏视觉过重；更适合滚动后增强。

### 4) 组件结构与命名

**Decision:** 新增 `Navigation` 组件（PascalCase）与一个小的 `useScrollState` hook（或组件内 effect）检测滚动状态；所有样式使用 Tailwind，禁用 inline style。

**Rationale:**

- 与现有代码规范一致（TypeScript + 函数组件 + Tailwind）。
- 逻辑边界清晰，便于后续扩展（如高亮当前 section）。

## Risks / Trade-offs

- **[固定导航遮挡内容]** 锚点跳转可能让 section 标题被挡住 → **Mitigation:** 统一为目标 section 添加 `scroll-mt-*`。
- **[backdrop-filter 兼容性]** 少数浏览器不支持模糊 → **Mitigation:** 保留半透明底色与边框，确保可读。
- **[平滑滚动在 reduce motion 场景]** 用户偏好减少动效 → **Mitigation:** 对 `prefers-reduced-motion: reduce` 禁用 smooth scroll（回退到瞬间跳转）。

