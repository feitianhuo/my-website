## ADDED Requirements

### Requirement: 提供 light/dark mode 切换

系统 MUST 提供一个 `theme toggle` 控件，允许用户在 `light` 与 `dark` 主题之间切换。

主题切换 MUST 通过在根节点（例如 `document.documentElement`）切换 `dark` class 实现，以支持 Tailwind 的 `dark:` 样式。

#### Scenario: 用户切换到 dark theme
- **WHEN** 当前主题为 `light` 且用户触发 `theme toggle`
- **THEN** 系统切换到 `dark` 主题（根节点包含 `dark` class）

#### Scenario: 用户切换回 light theme
- **WHEN** 当前主题为 `dark` 且用户触发 `theme toggle`
- **THEN** 系统切换到 `light` 主题（根节点不包含 `dark` class）

### Requirement: 主题选择持久化

系统 MUST 在用户手动切换主题后持久化该选择，使得页面刷新/重新进入时仍保持用户选择。

#### Scenario: 刷新后保持用户主题
- **WHEN** 用户手动切换主题并刷新页面
- **THEN** 页面加载完成后主题与用户上次选择一致

#### Scenario: localStorage 不可用时的降级（异常场景）
- **WHEN** 浏览器禁用或拒绝访问 `localStorage`
- **THEN** 系统 MUST 不抛出运行时错误，并改为仅遵循 `prefers-color-scheme` 或使用默认主题

### Requirement: 默认遵循系统主题偏好

当用户未显式选择主题（例如未保存过偏好）时，系统 MUST 默认遵循 `prefers-color-scheme`。

#### Scenario: 未保存偏好时跟随系统偏好
- **WHEN** 用户首次访问且不存在已保存的主题偏好
- **THEN** 系统根据 `prefers-color-scheme` 初始化为 `light` 或 `dark`
