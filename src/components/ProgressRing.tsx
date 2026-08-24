import { motion } from 'framer-motion'
import type { TimerMode } from '../types'

interface ProgressRingProps {
  /** 已流逝进度 0~1 */
  progress: number
  mode: TimerMode
  /** 环直径（px），移动端与桌面端由调用方决定 */
  size?: number
  children?: React.ReactNode
}

/** 工作 / 休息模式的渐变色 */
const GRADIENTS = {
  work: { from: '#f97316', to: '#ef4444', id: 'grad-work' },
  break: { from: '#22d3ee', to: '#3b82f6', id: 'grad-break' },
} as const

/** 圆形进度环：SVG stroke-dasharray + Framer Motion 平滑动画 */
export function ProgressRing({ progress, mode, size = 280, children }: ProgressRingProps) {
  const strokeWidth = size >= 260 ? 10 : 8
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const gradient = GRADIENTS[mode]

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gradient.id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradient.from} />
            <stop offset="100%" stopColor={gradient.to} />
          </linearGradient>
        </defs>
        {/* 底环 */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#262626"
          strokeWidth={strokeWidth}
        />
        {/* 进度环 */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradient.id})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: circumference * (1 - progress) }}
          transition={{ type: 'tween', ease: 'linear', duration: 0.3 }}
        />
      </svg>
      {/* 中央内容由调用方注入（倒计时数字、模式标签） */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}
