## Context

个人品牌站已有 Hero Section、顶部导航、主题切换功能。`#projects` 锚点已存在（占位内容）。本变更将该占位替换为真实的卡片式项目展示区，数据静态硬编码于前端，无后端依赖。

当前相关代码：

- `App.tsx`：`#projects` 为占位 `<section>`，`ctaHref="#projects"` 已正确指向
- `src/components/`：现有 `Hero/`、`Navigation/`、`ThemeToggle/` 目录

## Goals / Non-Goals

**Goals:**

- 用 `ProjectSection` + `ProjectCard` 两个组件替换占位 section。
- 静态项目数据集中管理于 `src/data/projects.ts`。
- 卡片悬浮微特效：轻微放大 + 阴影增强 + 边框高亮（纯 Tailwind，尊重 `prefers-reduced-motion`）。
- 响应式布局：小屏 1 列 → 中屏 2 列 → 大屏 3 列（CSS Grid）。
- 全图片 `loading="lazy"` + `alt` 属性；截图缺失时显示占位背景。
- light/dark 双主题适配。

**Non-Goals:**

- 不做项目详情页。
- 不做搜索/筛选。
- 不引入新 npm 依赖。

## Decisions

### 1) 数据层：静态 TypeScript 数组

**Decision:** 在 `src/data/projects.ts` 中定义 `Project` 类型与静态数组（最少 4 条）；图片使用 `string | null`，为 `null` 时渲染占位色块。

**Rationale:**

- 无后端部署成本，契合 GitHub Pages 静态站定位。
- TypeScript 类型约束防止字段遗漏。
- 数据与组件分离，后续可无缝替换为 fetch 调用。

**Alternatives considered:**

- 直接在组件内 hardcode：耦合度高，不利于后续扩展。
- 引入 headless CMS：成本过高，不符合本变更范围。

**数据结构：**

```typescript
type Project = {
  id: string
  name: string
  description: string
  githubUrl: string
  screenshotUrl: string | null  // null 时显示占位背景
  tags?: string[]
}
```

### 2) 组件拆分：ProjectSection + ProjectCard

**Decision:** `ProjectSection` 负责整体布局（标题、Grid 容器、迭代数据）；`ProjectCard` 负责单张卡片的渲染与交互。

**Rationale:**

- 职责单一，`ProjectCard` 可独立测试与复用。
- `ProjectSection` 只关注布局，不关心卡片内部细节。

**文件路径：**

- `src/components/Projects/ProjectSection.tsx`
- `src/components/Projects/ProjectCard.tsx`
- `src/data/projects.ts`

### 3) 悬浮微特效：Tailwind group-hover + motion-safe

**Decision:** 使用 Tailwind `group` + `group-hover:` 实现卡片整体响应；用 `motion-safe:` 前缀包裹 scale/shadow 等动效类，确保 `prefers-reduced-motion: reduce` 用户无动效。

**Rationale:**

- 零 JS 运行时成本，纯 CSS transition。
- `motion-safe:` 是 Tailwind 内置的无障碍前缀，无需额外代码处理 media query。

**效果清单：**

| 属性 | 默认 | 悬浮（motion-safe） |
|------|------|---------------------|
| scale | 1 | 1.02 |
| box-shadow | `shadow-sm` | `shadow-lg` |
| border-color | `zinc-200 / zinc-700` | `indigo-500/50` |
| transition | `transition-all duration-200` | — |

### 4) 响应式 Grid 布局

**Decision:** 使用 Tailwind `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`。

**Rationale:**

- 与现有 `max-w-5xl px-6 sm:px-10` 布局容器一致。
- 不引入外部 Grid 库。

### 5) GitHub 链接安全策略

**Decision:** 所有 GitHub 链接使用 `target="_blank" rel="noopener noreferrer"`，并附 `aria-label`。

**Rationale:**

- `rel="noopener noreferrer"` 防止 opener 劫持（安全基线）。
- `aria-label` 让屏幕阅读器识别链接目标。

## Risks / Trade-offs

- **[图片加载失败]** 远程截图 URL 可能失效 → **Mitigation:** `onError` 回退到占位背景色块（无需 JS，CSS `object-cover` + `bg-zinc-100 dark:bg-zinc-800` 兜底）。
- **[占位数据真实性]** 静态数据需手动维护 → **Mitigation:** 集中在 `projects.ts`，注释标注"替换为真实项目"。
- **[小屏卡片宽度]** 1 列布局在极小屏（<360px）可能图片溢出 → **Mitigation:** 图片使用 `w-full aspect-video object-cover`，自适应容器宽度。
