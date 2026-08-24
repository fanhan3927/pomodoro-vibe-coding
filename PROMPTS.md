# 分步提示词（直接复制给 Coding Agent）

## 1. 初始化项目
请根据 PRD.md、TECH_DESIGN.md 和 AGENTS.md 的要求，初始化一个 React + TypeScript + Vite 项目，并安装 Tailwind CSS 和 Framer Motion。配置好深色主题基础样式。

## 2. 创建类型与默认数据
创建 types/index.ts 定义 TimerMode、Settings、Stats 等接口，并在 data/defaultSettings.ts 中提供默认工作 25 分钟、休息 5 分钟的配置。

## 3. 创建 useTimer Hook
创建 hooks/useTimer.ts，实现完整的倒计时逻辑：开始、暂停、重置、工作/休息切换、自定义时长、完成一轮后自动进入下一阶段。使用精确计时，支持剩余秒数实时更新。

## 4. 创建 ProgressRing 与 Timer 组件
创建 ProgressRing.tsx（圆形进度环）和 Timer.tsx（大号倒计时数字 + 当前模式显示）。使用 Framer Motion 实现平滑过渡，深色主题 + 渐变强调色。

## 5. 创建 Controls 组件
创建 Controls.tsx，包含开始 / 暂停、重置按钮，根据当前状态切换显示文字与样式，移动端友好。

## 6. 创建 Settings 组件
创建 Settings.tsx，允许用户自定义工作时长和休息时长（分钟），保存到 localStorage，并实时生效。

## 7. 创建 Stats 组件
创建 Stats.tsx，显示今日 / 总计完成的番茄钟数量，数据持久化到 localStorage。

## 8. 实现通知与提示音
创建 hooks/useNotification.ts，在时间到达时请求并发送浏览器通知，同时播放提示音。提供开关控制。

## 9. 组装 App 与最终联调
在 App.tsx 中组合 Header、Timer、Controls、Settings、Stats。添加整体布局与动画，确保移动端适配，在浏览器中完整测试开始→暂停→重置→自动切换→通知→统计全流程。

## 10. 部署（可选）
请帮我配置并部署到 Github。
