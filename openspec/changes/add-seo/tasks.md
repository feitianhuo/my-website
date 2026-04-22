## 1. Phase 1 — HTML meta（title/description/OG/Twitter）

- [x] 1.1 更新 `index.html`：设置 `<title>` 与 `meta name="description"`
- [x] 1.2 添加 Open Graph meta：`og:title` / `og:description` / `og:url` / `og:type`
- [x] 1.3 添加 Twitter Card meta：`twitter:card`（以及必要的 title/description 对应字段）
- [x] 1.4 验证 base path `/my-website/` 下 meta 的 URL/资源引用不错误（使用相对路径或显式 base）

## 2. Phase 2 — robots.txt

- [x] 2.1 新增 `public/robots.txt`：包含 `User-agent: *` 与 `Allow: /`
- [x] 2.2 `npm run build` 后验证构建产物包含 `dist/robots.txt`

## 3. Phase 3 — 语义化 HTML 审查与修正

- [x] 3.1 审查 `App.tsx` 的结构：确保主要内容存在 `<main>` landmark
- [x] 3.2 审查标题层级：全站仅保留一个 `h1`（Hero），其他 section 使用 `h2`
- [x] 3.3 审查导航语义：确认 `Navigation` 仍为 `header/nav` 结构且 aria-label 合理

## 4. Phase 4 — 验证与收尾

- [x] 4.1 `npm run dev`：在浏览器查看 `<head>` 中 meta 是否存在（title/description/OG/Twitter）
- [x] 4.2 验证 `GET /robots.txt` 可访问（dev 与 build 后静态文件）
- [x] 4.3 `npm run build`：确保无构建错误

