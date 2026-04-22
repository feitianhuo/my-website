## Context

本变更为个人品牌站增加首屏 Hero Section，包含：

- `Hero` 文案区：姓名、职业、一句话介绍
- `CTA` 按钮：跳转到“项目”区域（同页锚点）
- 背景：CSS gradient 底色 + Canvas 粒子叠加
- 主题：light/dark mode toggle（Tailwind `dark:`）

约束与环境：

- 技术栈：React 19 + Vite + TypeScript + Tailwind CSS v4
- 部署：GitHub Pages，base path 为 `/my-website/`
- 性能：首屏 < 2 秒
- 规则：proposal 中的 out-of-scope 为红线；本次明确“不做动画效果”

## Goals / Non-Goals

**Goals:**

- 提供一个占满首屏高度的 Hero 区域，内容居中且在移动端/桌面端均可读。
- 提供一个可访问的 `CTA`，可键盘操作，点击跳转到页面内项目区块（`#projects`）。
- 提供 light/dark mode 切换：
  - 默认遵循 `prefers-color-scheme`
  - 用户手动切换后使用 `localStorage` 持久化
  - 通过在根节点切换 `dark` class 驱动 Tailwind `dark:` 样式
- 背景实现“科技感”：CSS gradient 底色 + Canvas 粒子层叠加，且满足性能目标。
- 支持 `prefers-reduced-motion`：在 reduce 模式下自动降级（禁用/静态粒子）。

**Non-Goals:**

- 不做任何持续动画（包括粒子漂移、连线动态、渐变流动、元素入场动效）。
- 不新增导航栏（Navbar）。
- 不引入后端 API 或数据获取逻辑。

## Decisions

### 1) 以“同页锚点”实现 CTA 导航

**Decision:** `CTA` 使用 `<a href="#projects">` 或程序化滚动到 `id="projects"` 的元素，而不是新增路由。

**Rationale:**

- 避免 GitHub Pages `base path` 引发的路由/刷新问题。
- 交互简单、可访问性好（原生锚点可被浏览器与辅助技术理解）。

**Alternatives considered:**

- 使用 React Router：需要额外配置 `base` 与路由，且本次 out-of-scope 并未要求路由能力。

### 2) Tailwind v4 的主题切换采用“class 模式”

**Decision:** 在 `document.documentElement` 上切换 `dark` class；初始化逻辑遵循：

1) 若 `localStorage.theme` 存在：使用其值（`dark`/`light`）；
2) 否则跟随 `prefers-color-scheme`；
3) 监听系统主题变化仅在“未被用户锁定”时生效（避免与用户选择冲突）。

**Rationale:**

- Tailwind `dark:` 的最通用方式；与组件样式完全解耦。
- 可在首屏尽早应用，降低 theme 闪烁风险（FOUC）。

**Alternatives considered:**

- 仅用 `prefers-color-scheme`：不满足“支持切换”的需求。
- CSS variables 全量主题系统：复杂度高，本次不需要。

### 3) Canvas 粒子背景默认“静态绘制”

**Decision:** 粒子背景实现为一个全屏 Canvas 叠加层：

- 首次渲染时绘制一次；
- 仅在 `resize` / DPR 变化时重绘；
- **不启动动画 loop**（满足 out-of-scope “不做动画效果”）。

**Rationale:**

- “粒子感”可以通过静态分布 + 渐变底色 + 透明度/模糊获得。
- 避免持续渲染对首屏与低端设备的影响。

**Alternatives considered:**

- 引入 `tsparticles` 等库：功能完整但 bundle 更大；且默认偏“动画”，需额外禁用 loop。
- WebGL：实现与调试成本高，且与“不做动画”目标不匹配。

### 4) 背景分层与交互安全

**Decision:** 背景采用 2 层：

- 底层：纯 CSS gradient（`div`，`absolute inset-0`）
- 上层：`canvas` 粒子（`absolute inset-0 pointer-events-none`）
- 内容层：Hero 文案与按钮（`relative z-10`）

**Rationale:**

- 防止 Canvas 遮挡点击与焦点交互。
- 能独立调色与降级（关闭 canvas 不影响底色）。

## Risks / Trade-offs

- **[需求冲突]** Canvas “粒子”通常隐含动画 → **Mitigation:** 明确为静态绘制；若要动态需先放开 out-of-scope 并在 specs 中定义动画边界。
- **[移动端 100vh 抖动]** 地址栏收起/弹出会改变 viewport → **Mitigation:** Hero 使用 `min-h-[100svh]`（或 `min-h-screen` + `svh` 兼容写法）保证稳定高度。
- **[主题闪烁/FOUC]** React 挂载前主题未应用导致闪烁 → **Mitigation:** 在 `index.html` 加一段极小的 inline script，尽早设置 `dark` class（仅基于 localStorage/系统偏好）。
- **[Canvas 模糊/性能]** 未处理 DPR 会模糊，DPR 过高会耗时 → **Mitigation:** 以 `devicePixelRatio` 缩放绘图；设置上限（例如 `Math.min(dpr, 2)`）。
- **[可访问性]** 背景视觉过强影响可读性 → **Mitigation:** 在内容层加半透明 overlay 或使用 Tailwind 的 `backdrop-blur`/对比度配色，确保两种主题下文本对比度。
