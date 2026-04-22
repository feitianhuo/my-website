## 1. Phase 1 — 组件骨架与页面接入

- [ ] 1.1 创建 `src/components/About/AboutSection.tsx`（TypeScript 函数组件 + Tailwind）
- [ ] 1.2 在 `App.tsx` 中将 `AboutSection` 插入到 `Hero` 与 `ProjectSection` 之间
- [ ] 1.3 为 About 区域设置合理的 section 语义（`<section aria-label="About">`）与 spacing（与现有 `max-w-5xl` 容器对齐）

## 2. Phase 2 — 内容结构（照片 / 三段简介 / 品牌标签）

- [ ] 2.1 左侧实现照片区域：`<img loading="lazy">` + `alt` + 适配 light/dark 的边框/背景
- [ ] 2.2 右侧实现 3 段简介文本（严格 3 段），设置可读的排版（`leading-relaxed`、段落间距）
- [ ] 2.3 下方实现品牌标签 Badge：固定文本 `赋范空间`（`rounded-full` + 半透明背景，适配 `dark:`）

## 3. Phase 3 — 响应式布局与降级

- [ ] 3.1 实现 `md:` 以上左右两列布局、`md` 以下上下布局（不出现横向溢出）
- [ ] 3.2 实现图片加载失败降级：`onError` 切换为占位块（不抛错）
- [ ] 3.3 验证 About 区域不包含任何表单控件（遵守 out-of-scope）

## 4. Phase 4 — 验证与收尾

- [ ] 4.1 `npm run dev` 验证：About 布局位置正确（Hero 下方、Projects 前），light/dark 可读
- [ ] 4.2 验证小屏（360px）不横向溢出、图片与文字可阅读
- [ ] 4.3 `npm run build` 验证无构建错误

