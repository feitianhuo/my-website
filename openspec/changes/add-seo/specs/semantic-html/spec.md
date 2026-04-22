## ADDED Requirements

### Requirement: 页面具备语义化结构（landmarks + 标题层级）

系统 MUST 使用语义化 HTML 结构表达页面内容，至少满足：

- 页面主要内容区域 MUST 存在且使用 `<main>`（或等效 landmark）包裹
- 顶部导航 MUST 使用 `header`/`nav` 语义结构（已存在时保持不回退）
- 每个主要内容区块 MUST 使用 `<section>` 并配合 `aria-label`（或等效可访问性标签）
- 标题层级必须合理：页面仅有一个 `h1`（Hero），其他区块使用 `h2`

#### Scenario: 页面包含 main landmark
- **WHEN** 用户打开站点首页
- **THEN** DOM 结构包含一个 `<main>`（或 role=main）元素包裹主要内容

#### Scenario: 标题层级不出现多个 h1（边界场景）
- **WHEN** 页面渲染所有 section
- **THEN** 页面仅包含一个 `h1`，其他区块标题使用 `h2`

