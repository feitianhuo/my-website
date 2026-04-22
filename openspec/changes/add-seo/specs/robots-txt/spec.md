## ADDED Requirements

### Requirement: 提供 robots.txt 并允许索引

系统 MUST 在站点根路径提供 `robots.txt`（例如 `https://<domain>/robots.txt`），并允许通用爬虫（包含 Googlebot）索引站点内容。

robots.txt MUST 至少包含：

- `User-agent: *`
- `Allow: /`

#### Scenario: robots.txt 可被访问且允许索引
- **WHEN** 爬虫请求 `GET /robots.txt`
- **THEN** 返回 200，内容包含 `User-agent: *` 与 `Allow: /`

#### Scenario: robots.txt 不存在时的风险提示（异常场景）
- **WHEN** 站点根路径缺少 `robots.txt`
- **THEN** 系统 MUST 在构建/校验阶段报告缺失（避免无意中降低可索引性）

