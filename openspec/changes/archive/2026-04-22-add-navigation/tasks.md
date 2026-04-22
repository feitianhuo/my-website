## 1. Phase 1 — 页面结构与锚点准备

- [x] 1.1 为首页新增 `#home` 与 `#contact` section（或等效锚点），确保与导航目标一致
- [x] 1.2 为 `#home/#projects/#contact` 添加 `scroll-mt-*`（解决 fixed nav 遮挡）
- [x] 1.3 验证目标缺失时的降级路径（点击导航不抛错）

## 2. Phase 2 — Navigation 组件（布局与可访问性）

- [x] 2.1 创建 `Navigation` 组件骨架（TypeScript 函数组件、PascalCase 文件名）
- [x] 2.2 实现左侧品牌位（Logo 或名字），与现有 `Hero` 文案一致
- [x] 2.3 实现右侧 3 个导航链接：`首页/#home`、`项目/#projects`、`联系我/#contact`
- [x] 2.4 补齐 focus 样式与键盘可达性（Tab/Enter），确保小屏不溢出不可用

## 3. Phase 3 — 平滑滚动与 reduced-motion 降级

- [x] 3.1 实现 smooth scroll：默认平滑滚动到目标 section
- [x] 3.2 支持 `prefers-reduced-motion: reduce`：禁用平滑滚动（回退为立即跳转）
- [x] 3.3 处理目标元素不存在（异常场景）：不抛错、保持可交互

## 4. Phase 4 — 背景模糊效果（nav-blur）

- [x] 4.1 为导航栏加入半透明底色 + `backdrop-blur`（light/dark 分别调色）
- [x] 4.2 根据滚动状态增强背景可读性（例如 `scrollY > 0` 时提高不透明度/模糊）
- [x] 4.3 在不支持 `backdrop-filter` 的环境下验证降级（仍保持可读）

## 5. Phase 5 — 验证与收尾

- [x] 5.1 `npm run dev` 验证：固定顶部、三链接跳转、平滑滚动、主题适配、模糊效果
- [x] 5.2 `npm run build` 验证无构建错误
