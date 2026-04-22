## Why

当前站点作为个人品牌入口，需要在搜索引擎与社交分享场景下呈现清晰、可控的身份信息。补齐基础 SEO（title/description）与社交身份元信息（Open Graph 等）可以提升被索引与被分享时的展示质量。

## What Changes

- 为站点设置基础 HTML meta tags（`<title>`、`meta name="description"` 等）。
- 增加社交身份支持（Open Graph / Twitter Card 元信息），用于分享预览展示。
- 进行语义化 HTML 审查与必要的结构性调整（例如 `header/nav/main/section/footer`、标题层级等），不改变页面功能行为。
- 新增 `robots.txt`，允许 Google 爬虫索引（`User-agent: *` + `Allow: /`），并可选提供 `Sitemap` 入口（若后续补充 sitemap）。

### Out-of-scope（严禁开发）

- 不做站内搜索。
- 不做动态生成 sitemap 的后端能力（静态站点不引入服务端）。
- 不引入第三方 SEO SDK（保持零依赖）。

## Capabilities

### New Capabilities

- `seo-meta`：基础 SEO meta（title/description）与社交分享元信息（Open Graph / Twitter Card）。
- `robots-txt`：提供 `robots.txt` 允许搜索引擎索引。
- `semantic-html`：对页面语义化结构进行审查与修正（不改变交互能力，只提升可读性/可爬取性）。

### Modified Capabilities

- （无）— 本变更不改变已有功能 spec（导航/滚动/主题/Projects 等）的交互行为，只补充文档结构与 meta 信息。

## Impact

- **HTML**：更新 `index.html`（或等效入口）以包含正确的 meta tags。
- **静态资源**：新增 `public/robots.txt`（Vite 静态资源目录）。
- **页面结构**：可能需要对 `App.tsx` 的语义标签进行轻量调整（例如包裹 `main`、补充 `footer`），确保与现有样式兼容。

