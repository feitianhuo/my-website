## Why

当前站点缺少一个能在首屏清晰传达「我是谁 / 我做什么 / 我能提供什么」的入口区域。增加 Hero Section 可以在用户进入页面的前 2 秒内完成定位与引导，并为后续项目展示提供明确的 CTA 路径。

## What Changes

- 新增一个全屏高度（full-viewport height）的 `Hero` 区块：居中展示姓名、职业与一句简介。
- 新增一个 `CTA` 按钮：点击后跳转到“项目”区域（同页锚点）。
- 新增背景视觉：CSS gradient 作为底色，叠加一层 Canvas 粒子效果（见 out-of-scope/边界约束）。
- 新增明亮/暗黑模式切换（light/dark mode toggle），并在刷新后保持用户选择。
- 更新全局样式与主题变量（如需要）以匹配科技感视觉，并确保文本对比度与可读性。

### Out-of-scope（严禁开发）

- 不做动画效果（包括但不限于：粒子动态漂移、粒子连线动态变化、渐变流动、入场动效）。
- 不做导航栏（Navbar）。
- 不做后端 API。

> 说明：背景“Canvas 粒子叠加”与“不做动画效果”存在潜在冲突。本变更将默认实现 **静态粒子（static render）**：只在首次渲染/窗口尺寸变化时绘制，不做持续动画循环。若你希望粒子动态，请在后续 review 中明确放开 out-of-scope。

## Capabilities

### New Capabilities

- `hero-section`: 在首页提供全屏 Hero 区块，包含姓名/职业/一句简介与一个跳转到项目区的 CTA。
- `theme-toggle`: 提供 light/dark mode 切换，并持久化用户选择（localStorage），默认遵循 `prefers-color-scheme`。
- `hero-background`: 提供 CSS gradient 底色 + Canvas 粒子叠加的背景能力（默认静态绘制，支持 `prefers-reduced-motion` 降级）。

### Modified Capabilities

- （无）

## Impact

- **UI/组件**：新增 `Hero` 相关组件与主题切换 UI；可能需要调整 `App` 布局以让 Hero 位于首屏最顶部。
- **样式**：新增/调整 Tailwind CSS class 与少量全局 CSS（例如背景层、`min-h-[100svh]` 处理移动端地址栏）。
- **可访问性**：主题切换按钮需要 keyboard 可操作与 `aria-label`；CTA 需要可聚焦与清晰的 focus 样式。
- **性能**：Canvas 绘制需限制复杂度（粒子数量、DPR 处理），确保首屏 < 2 秒；对 `prefers-reduced-motion` 做降级（静态/关闭粒子层）。
- **部署（GitHub Pages）**：本变更不引入路由级改动；CTA 采用同页锚点避免 base path `/my-website/` 带来的路径问题。
