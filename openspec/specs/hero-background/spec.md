## ADDED Requirements

### Requirement: Hero 背景提供 CSS gradient 底色

系统 MUST 在 `Hero Section` 背景渲染一层 CSS gradient 作为底色，以形成科技感视觉，并在 light/dark 两种主题下提供不同的配色方案或对比度策略，确保前景文本可读。

#### Scenario: light theme 下显示 gradient 底色
- **WHEN** 当前主题为 `light`
- **THEN** Hero 背景显示为 light 方案的 CSS gradient

#### Scenario: dark theme 下显示 gradient 底色
- **WHEN** 当前主题为 `dark`
- **THEN** Hero 背景显示为 dark 方案的 CSS gradient

### Requirement: Hero 背景叠加 Canvas 粒子层（静态绘制）

系统 MUST 在 CSS gradient 底色之上叠加一层 Canvas 粒子视觉，用于增强"粒子感"。

该粒子层 MUST 默认采用 **静态绘制（static render）**：

- MUST 在首次渲染时绘制
- MUST 在 viewport 尺寸变化时重绘
- MUST NOT 进行持续动画循环（no animation loop）

Canvas 粒子层 MUST 不影响交互（例如不遮挡点击/焦点）。

#### Scenario: 粒子层不遮挡前景交互
- **WHEN** 用户在 Hero 中点击 `CTA` 或操作 `theme toggle`
- **THEN** 交互正常触发（Canvas 层不拦截 pointer events）

#### Scenario: resize 时粒子层重绘（边界场景）
- **WHEN** 用户调整窗口大小或设备发生旋转导致 viewport 变化
- **THEN** 粒子层完成重绘且不产生明显拉伸/模糊

### Requirement: 减少动态效果偏好下的降级

系统 MUST 在检测到 `prefers-reduced-motion: reduce` 时对背景粒子层进行降级（例如禁用粒子层或仅保留 CSS gradient），以避免引发不适并提升性能。

#### Scenario: prefers-reduced-motion 时禁用或降级粒子层（异常/边界场景）
- **WHEN** 用户系统设置为 `prefers-reduced-motion: reduce`
- **THEN** 粒子层被禁用或降级，且页面仍保持可读与可用
