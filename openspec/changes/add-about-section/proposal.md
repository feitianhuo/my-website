## Why

当前站点已具备 Hero、Projects、Contact 等基础信息区块，但缺少一个能快速建立信任与人格化的“关于我”内容区。增加 About 区域可以让访客更清楚你是谁、擅长什么、价值观与品牌定位是什么，从而提升整体转化与停留时长。

## What Changes

- 在 `Projects` 区块之前新增一个 `About Section`（显示在 Hero 下方）。
- About 区域采用左右布局：
  - 左侧：个人照片（帅气照片），支持 `loading="lazy"`，并提供降级占位。
  - 右侧：个人简介（固定 3 段文本）。
  - 下方：品牌标签展示（固定为：`赋范空间`）。
- About 区域在 light/dark 两种主题下保持可读，并在小屏设备下自动切换为上下布局。

### Out-of-scope（严禁开发）

- 不做“联系我”表单（包括任何输入框、提交按钮、邮件发送等）。

## Capabilities

### New Capabilities

- `about-section`：在首页 Hero 下方展示关于我区域（照片 + 三段简介 + 品牌标签）。

### Modified Capabilities

- （无）

## Impact

- **UI/组件**：新增 `AboutSection` 组件；在 `App.tsx` 布局中插入到 Hero 与 Projects 之间。
- **样式**：全部使用 Tailwind（含响应式布局、`dark:` 变体、边框/阴影等）。
- **资源**：需要新增或引用一张个人照片资源（本变更允许先用占位图路径，后续由你替换为真实照片文件）。
- **可访问性**：图片必须提供 `alt`；文本使用语义化标题与段落结构。

