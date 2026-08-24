import { motion } from 'framer-motion'
import type { TimerMode } from '../types'

interface ControlsProps {
  isRunning: boolean
  mode: TimerMode
  onToggle: () => void
  onReset: () => void
}

/** 开始 / 暂停 + 重置按钮；渐变色随模式切换 */
export function Controls({ isRunning, mode, onToggle, onReset }: ControlsProps) {
  const gradient =
    mode === 'work'
      ? 'from-orange-500 to-red-500 shadow-orange-500/25'
      : 'from-cyan-500 to-blue-500 shadow-cyan-500/25'

  return (
    <div className="flex items-center justify-center gap-4">
      <motion.button
        whileTap={{ scale: 0.94 }}
        onClick={onReset}
        aria-label="重置"
        className="rounded-full border border-neutral-700 bg-neutral-900 px-6 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white active:bg-neutral-800"
      >
        重置
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={onToggle}
        className={`min-w-[9rem] rounded-full bg-gradient-to-r px-10 py-3.5 text-base font-semibold text-white shadow-lg transition-shadow ${gradient}`}
      >
        {isRunning ? '暂停' : '开始'}
      </motion.button>
    </div>
  )
}
