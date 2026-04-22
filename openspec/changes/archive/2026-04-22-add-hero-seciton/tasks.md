## 1. Phase 1 — 基础结构与 Hero 区块

- [x] 1.1 创建 `Hero` 组件骨架（TypeScript 函数式组件），在 `App` 中放置到首屏顶部
- [x] 1.2 使用 Tailwind 实现全屏高度与内容居中布局（包含移动端 `100svh`/溢出处理）
- [x] 1.3 填充 Hero 文案占位（name/role/tagline）并确保两种主题下可读
- [x] 1.4 添加 `CTA`（锚点跳转到 `#projects`），补齐 focus 样式与键盘可达性
- [x] 1.5 增加“目标区块不存在”降级：点击 CTA 不抛错、页面保持可用

## 2. Phase 2 — 主题切换（light/dark）

- [x] 2.1 实现 `theme toggle` UI（按钮/开关），添加 `aria-label` 与键盘操作支持
- [x] 2.2 实现主题状态管理：读取 `localStorage`，否则跟随 `prefers-color-scheme`
- [x] 2.3 在根节点切换 `dark` class 并持久化用户选择到 `localStorage`
- [x] 2.4 处理 `localStorage` 不可用异常：不抛错并回退到系统偏好/默认主题
- [x] 2.5（可选）在 `index.html` 添加最小 inline 初始化脚本，减少主题闪烁（FOUC）

## 3. Phase 3 — 背景（CSS gradient + Canvas 静态粒子）

- [x] 3.1 为 Hero 添加背景分层结构：CSS gradient 层 + Canvas 粒子层 + 内容层（z-index 正确）
- [x] 3.2 实现 Canvas 粒子静态绘制（首次渲染绘制 + resize 重绘；无动画 loop）
- [x] 3.3 Canvas 适配 DPR 并限制上限（例如 `dpr <= 2`），避免模糊与过高开销
- [x] 3.4 设置 Canvas `pointer-events-none`，验证不遮挡 CTA 与 theme toggle 交互
- [x] 3.5 支持 `prefers-reduced-motion: reduce`：禁用或降级粒子层，仅保留 CSS gradient

## 4. Phase 4 — 收尾与验证

- [x] 4.1 运行 `npm run dev` 手工检查：首屏布局、CTA 跳转、主题切换、背景显示
- [x] 4.2 运行 `npm run build`，确保无构建错误且 GitHub Pages base path 不受影响
- [x] 4.3 基础性能检查：粒子数量/绘制耗时合理，首屏无明显卡顿
*** End of File
