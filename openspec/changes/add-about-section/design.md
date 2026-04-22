## Context

站点当前结构为：顶部导航 + Hero + Projects + Contact，并已支持 light/dark 主题与 fixed nav 的锚点滚动。为了补齐个人品牌表达，需要在 Hero 下方新增“关于我（About）”区块，包含个人照片、三段简介文字，以及品牌标签“赋范空间”。

## Goals / Non-Goals

**Goals:**

- 新增 `AboutSection`，展示在 Hero 下方、Projects 上方。
- 左侧个人照片（支持 `loading="lazy"`，图片缺失/加载失败时有可读的占位降级）。
- 右侧个人简介固定 3 段文字（段落结构清晰）。
- 下方展示品牌标签：`赋范空间`。
- 小屏设备下布局降级为上下结构（图片在上/文字在下或等效），不溢出、可阅读。
- 适配 light/dark。

**Non-Goals:**

- 不做联系表单（不出现输入框/提交按钮/邮件发送等）。
- 不引入新依赖。
- 不做复杂动画；仅允许轻微 hover 视觉反馈（如阴影/边框变化）。

## Decisions

### 1) 组件与文件结构

**Decision:** 新增 `src/components/About/AboutSection.tsx`（PascalCase，TypeScript 函数组件）。About 内容在组件内部以静态数据渲染（3 段文字 + 标签字符串）。

**Rationale:**

- 与现有组件结构一致，职责清晰。
- 静态文案无需引入数据层或 CMS。

**Alternatives considered:**

- 将文案写在 `App.tsx`：不利于复用与后续扩展。

### 2) 布局：响应式两列 → 单列

**Decision:** 采用 `grid`（或 `flex`）实现两列布局：`md:` 以上左图右文；`md` 以下单列垂直堆叠。容器与现有 `max-w-5xl px-6 sm:px-10` 对齐。

**Rationale:**

- 简单稳定，易于控制小屏表现。
- 与 Tailwind 的响应式断点天然契合。

### 3) 图片策略：lazy loading + onError 降级

**Decision:** `<img loading="lazy">`，并在加载失败时切换为占位块（使用 `useState` 记录 error，或通过 CSS 占位容器兜底）。

**Rationale:**

- 满足性能约束（lazy loading）。
- 真实照片资源可能后续替换，降级路径必须稳定。

### 4) 品牌标签展示

**Decision:** 标签以 pill/Badge 样式展示（例如 `rounded-full` + 半透明背景），固定文本为 `赋范空间`，并适配 light/dark。

**Rationale:**

- 强化品牌记忆点。
- 低实现成本且符合科技感风格。

## Risks / Trade-offs

- **[照片资源缺失]** 初期可能没有真实图片文件 → **Mitigation:** 默认使用占位路径/占位块 + onError 降级。
- **[小屏可读性]** 文字过长导致视觉拥挤 → **Mitigation:** 限制段落宽度与行高，保持合适间距（`leading-relaxed` + `space-y-*`）。

