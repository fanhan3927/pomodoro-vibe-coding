import { AnimatePresence, motion } from 'framer-motion'
import type { TimerMode } from '../types'
import { ProgressRing } from './ProgressRing'

interface TimerProps {
  mode: TimerMode
  secondsLeft: number
  totalSeconds: number
  progress: number
}

/** 秒数格式化为 mm:ss */
function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const MODE_LABEL: Record<TimerMode, string> = {
  work: '专注工作中',
  break: '休息一下',
}

/** 大号倒计时数字 + 模式标签 + 进度环 */
export function Timer({ mode, secondsLeft, totalSeconds, progress }: TimerProps) {
  const timeText = formatTime(secondsLeft)

  return (
    <ProgressRing progress={progress} mode={mode} size={280}>
      {/* 模式切换时淡入淡出 */}
      <AnimatePresence mode="wait">
        <motion.span
          key={mode}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.25 }}
          className={
            mode === 'work'
              ? 'bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-sm font-medium tracking-widest text-transparent'
              : 'bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-sm font-medium tracking-widest text-transparent'
          }
        >
          {MODE_LABEL[mode]}
        </motion.span>
      </AnimatePresence>

      {/* 数字变化用 AnimatePresence 滚动过渡；key 取十位秒保证同一秒内不重复动画 */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={timeText}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="font-mono text-6xl font-bold tabular-nums text-white sm:text-7xl"
        >
          {timeText}
        </motion.div>
      </AnimatePresence>

      <span className="mt-2 text-xs text-neutral-500">
        共 {Math.round(totalSeconds / 60)} 分钟
      </span>
    </ProgressRing>
  )
}
