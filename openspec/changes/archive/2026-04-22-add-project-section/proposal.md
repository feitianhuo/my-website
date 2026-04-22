## Why

当前个人品牌站的 `#projects` 区域仅为占位内容，无法向访客真实展示开发者的项目成果。增加卡片式项目展示区可以将抽象的"项目"链接转化为可视化的具体展示，提升品牌专业感与访客的信息获取效率。

## What Changes

- 新增 `ProjectSection` 组件，替换 `App.tsx` 中现有的 `#projects` 占位 section，包含最少 4 个项目卡片。
- 新增 `ProjectCard` 组件，每张卡片展示：项目截图、项目名称、项目简介、GitHub 链接。
- 卡片支持鼠标悬浮微特效（轻微放大 + 阴影增强 + 边框高亮）。
- Hero Section 的 CTA 按钮锚点（`#projects`）现在跳转到真实的 `ProjectSection`（代码层面与现有锚点一致，语义更清晰）。
- 所有图片使用 `loading="lazy"`。
- 支持 light/dark 双主题。

### Out-of-scope（严禁开发）

- 不做项目详情页（点击卡片不跳转到独立页面）。
- 不做项目搜索 / 筛选功能。
- 不做后端 API 或 CMS 集成（数据静态硬编码）。

## Capabilities

### New Capabilities

- `project-section`：卡片式项目展示区块，含截图/名称/简介/GitHub 链接，支持悬浮微特效，最少展示 4 个项目。

### Modified Capabilities

- （无）— CTA 已经通过 `href="#projects"` 指向该区块，锚点 id 不变，spec 层面行为无变更。

## Impact

- **UI/组件**：新增 `ProjectSection`、`ProjectCard` 两个组件；`App.tsx` 中替换现有 `#projects` 占位 section。
- **数据**：在组件或独立数据文件中静态定义项目数组（`projects.ts`），后续可直接替换为 API 调用。
- **样式**：全部使用 Tailwind，含 `group-hover`、`motion-safe:` 前缀、`dark:` 变体、`lazy loading` 图片。
- **可访问性**：GitHub 链接需设置 `target="_blank" rel="noopener noreferrer"` 与可见的 focus 样式；图片需 `alt` 属性。
- **性能**：图片 lazy loading，无新增 npm 依赖。
