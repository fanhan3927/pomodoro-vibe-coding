# 技术设计

## 技术栈
- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion（动画效果）
- Web Notification API + HTML5 Audio（通知与提示音）
- localStorage（持久化设置与统计数据）

## 项目结构
```
src/
  components/
    Header.tsx
    Timer.tsx
    Controls.tsx
    Settings.tsx
    Stats.tsx
    ProgressRing.tsx
  hooks/
    useTimer.ts
    useNotification.ts
  data/
    defaultSettings.ts
  types/
    index.ts
  App.tsx
  main.tsx
  index.css
```

## 数据管理
- 用户自定义时长、提示音开关、已完成番茄钟数量存储在 localStorage
- 使用 TypeScript 接口定义设置与统计数据结构，方便扩展
- 倒计时状态由自定义 Hook（useTimer）统一管理
