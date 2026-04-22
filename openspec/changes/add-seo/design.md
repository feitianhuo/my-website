## Context

站点为 React + Vite + TypeScript + Tailwind CSS v4 的静态站点，部署到 GitHub Pages（base path `/my-website/`）。目前已有 Hero / Projects / Contact 等页面区块与导航、主题切换能力，但缺少基础 SEO meta 信息与社交分享预览信息，也缺少 robots 索引配置。

## Goals / Non-Goals

**Goals:**

- 在 `index.html` 中补齐基础 SEO meta（title/description）与社交身份元信息（Open Graph / Twitter Card）。
- 新增 `public/robots.txt`，允许 Google/通用爬虫索引。
- 对页面语义化 HTML 做一次审查与必要修正（语义标签、标题层级、main landmark），不改变现有交互行为。

**Non-Goals:**

- 不做后端 sitemap 生成；不引入第三方 SEO SDK；不做站内搜索。

## Decisions

### 1) SEO meta 的落点：`index.html` 静态 meta 为主

**Decision:** 将站点的 title/description/OG/Twitter 等 meta 写入 `index.html`，作为静态站点的默认入口 meta。

**Rationale:**

- Vite SPA 的首屏 HTML 是搜索引擎与社交抓取的主要入口。
- 静态 meta 不引入运行时成本，最稳定。

**Alternatives considered:**

- 运行时用 React 修改 `<head>`（如 react-helmet）：需要引入依赖，且部分爬虫不执行 JS。

### 2) GitHub Pages base path 的资源链接策略

**Decision:** `robots.txt` 放在 `public/robots.txt`，由 Vite 直接复制到站点根路径；OG 图片等静态资源使用相对路径或明确 base path（后续若加入图片，统一放入 `public/`）。

**Rationale:**

- `public/` 文件在构建后位于站点根目录，符合爬虫访问习惯（`/robots.txt`）。
- 避免在代码中计算 base path。

### 3) 语义化 HTML 审查范围

**Decision:** 仅做结构性语义增强，不修改 UI 行为：

- 确保存在 `main` landmark（`<main>`）
- 现有 `Navigation` 已使用 `header/nav`，保持不变
- Section 使用 `<section aria-label>` 保持一致
- 标题层级：每个 section 使用一个 `h2`（Hero 使用 `h1` 已存在）

**Rationale:**

- 语义结构提升可访问性与爬虫理解，不改变交互。

## Risks / Trade-offs

- **[meta 文案不准确]** title/description 需要与你的实际品牌一致 → **Mitigation:** 先使用占位默认值，后续可集中在 `index.html` 快速替换。
- **[OG 图片缺失]** 未提供头像/封面图时分享预览可能退化 → **Mitigation:** 先提供基础 OG 字段（title/description/url），图片字段可后续补齐。

