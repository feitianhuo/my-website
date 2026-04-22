## 1. Phase 1 — 数据层（Project 类型 + 静态数据）

- [x] 1.1 创建 `src/data/projects.ts`，定义 `Project` TypeScript 类型（id / name / description / githubUrl / screenshotUrl / tags）
- [x] 1.2 填充最少 4 条静态项目数据（占位数据，含截图 URL、名称、简介、GitHub 链接）
- [x] 1.3 确保 `screenshotUrl` 支持 `string | null`，验证 TypeScript 编译无错误

## 2. Phase 2 — ProjectCard 组件

- [x] 2.1 创建 `src/components/Projects/ProjectCard.tsx`，Props 接收 `Project` 类型
- [x] 2.2 实现截图区域：`loading="lazy"`、`alt` 属性、固定 16:9 宽高比（`aspect-video object-cover`）
- [x] 2.3 实现截图为 `null` 时的占位色块（`bg-zinc-100 dark:bg-zinc-800`）
- [x] 2.4 实现 `onError` 降级：截图加载失败时切换到占位背景
- [x] 2.5 实现卡片文字区：名称（粗体）、简介（截断超长文本）、GitHub 链接（`target="_blank" rel="noopener noreferrer"` + `aria-label`）
- [x] 2.6 实现悬浮微特效：`group-hover:scale-[1.02] group-hover:shadow-lg group-hover:border-indigo-500/50 motion-safe:transition-all duration-200`
- [x] 2.7 支持 light/dark 主题（卡片背景、边框、文字 `dark:` 变体）

## 3. Phase 3 — ProjectSection 组件 + 接入 App

- [x] 3.1 创建 `src/components/Projects/ProjectSection.tsx`，渲染区块标题与 Grid 容器
- [x] 3.2 在 Grid 中迭代 `projects` 数据，渲染 `ProjectCard` 列表（最少 4 张）
- [x] 3.3 响应式 Grid：`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
- [x] 3.4 在 `App.tsx` 中用 `<ProjectSection />` 替换现有 `#projects` 占位 section
- [x] 3.5 保留 `id="projects"` 与 `scroll-mt-20`，确保 Hero CTA 与导航栏锚点跳转正常

## 4. Phase 4 — 验证与收尾

- [x] 4.1 `npm run dev` 验证：卡片渲染、截图显示、GitHub 链接可点、悬浮特效、dark 模式
- [x] 4.2 验证小屏（360px）下单列布局不溢出
- [x] 4.3 验证 Hero CTA "查看项目" 与导航栏"项目"链接均能滚动到 `#projects`
- [x] 4.4 `npm run build` 验证无构建错误
