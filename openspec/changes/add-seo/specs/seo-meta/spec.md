## ADDED Requirements

### Requirement: 设置基础 SEO meta（title/description）

系统 MUST 在 HTML `<head>` 中设置站点的：

- `<title>`
- `meta name="description"`

上述内容 MUST 与个人品牌站定位一致，且在页面加载后即存在（无需用户交互触发）。

#### Scenario: 首次加载页面时包含 title 与 description
- **WHEN** 用户首次打开站点（首次加载或刷新）
- **THEN** HTML `<head>` 中包含 `<title>` 与 `meta name="description"`，且浏览器标签页标题可读

#### Scenario: description 缺失时的降级（异常场景）
- **WHEN** 站点未提供 description（配置缺失）
- **THEN** 系统 MUST 使用一个合理的默认 description（占位文本），且不影响页面渲染

### Requirement: 社交身份元信息（Open Graph / Twitter Card）

系统 MUST 在 HTML `<head>` 中提供基础社交分享元信息，用于在社交平台分享时生成预览卡片，至少包含：

- `meta property="og:title"`
- `meta property="og:description"`
- `meta property="og:url"`
- `meta property="og:type"`（例如 `website`）
- `meta name="twitter:card"`（例如 `summary_large_image` 或 `summary`）

#### Scenario: 分享预览所需的基础 OG 字段存在
- **WHEN** 社交平台抓取站点首页 HTML
- **THEN** 抓取到的 `<head>` 中包含基础 OG 字段（title/description/url/type）

#### Scenario: 未提供 OG image 时的降级（边界场景）
- **WHEN** 站点未提供 `og:image`
- **THEN** 系统仍提供其他 OG/Twitter 字段，分享预览退化但不缺失标题与描述

