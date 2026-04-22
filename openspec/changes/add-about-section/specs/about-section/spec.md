## ADDED Requirements

### Requirement: 在 Hero 下方展示 About 区域

系统 MUST 在首页 `Hero Section` 下方、`Projects` 区块之前渲染一个“关于我（About）”区域。

该区域 MUST 在 light/dark 两种主题下保持可读，并在小屏设备下布局不溢出、内容可滚动可阅读。

#### Scenario: 页面加载后 About 区域位于 Hero 下方
- **WHEN** 用户打开站点首页并向下滚动到 Hero 下方
- **THEN** 页面展示 About 区域，且其位置在 Hero 之后、Projects 之前

#### Scenario: 小屏设备下 About 区域不溢出（边界场景）
- **WHEN** 用户在小屏设备（例如 360x640）访问页面
- **THEN** About 区域内容不发生横向溢出，图片与文字仍可阅读

### Requirement: About 区域内容结构（照片 + 3 段简介 + 品牌标签）

About 区域 MUST 包含以下内容结构：

- 左侧：个人照片（`<img>`），必须设置 `loading="lazy"` 与 `alt`
- 右侧：个人简介文字，必须为 3 段（3 个 `<p>` 或等效语义结构）
- 下方：品牌标签展示，文本固定为 `赋范空间`

当照片资源缺失或加载失败时，系统 MUST 以占位块降级展示，且页面不抛出运行时错误。

#### Scenario: About 区域渲染照片与三段简介
- **WHEN** 页面渲染 About 区域
- **THEN** 左侧显示照片（lazy loading），右侧显示 3 段简介文字，下方展示标签“赋范空间”

#### Scenario: 照片加载失败时的降级（异常场景）
- **WHEN** About 区域的照片请求失败（例如 404 或网络错误）
- **THEN** 照片区域显示占位块，且页面保持可交互、不抛出运行时错误

### Requirement: 不包含联系表单（out-of-scope 约束）

系统 MUST NOT 在 About 区域中渲染任何“联系我”表单元素，包括但不限于输入框、文本域、提交按钮、表单提交逻辑。

#### Scenario: About 区域不展示联系表单（边界/约束场景）
- **WHEN** 用户查看 About 区域
- **THEN** 页面不包含任何表单输入与提交控件

