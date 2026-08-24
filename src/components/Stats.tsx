import { motion } from 'framer-motion'
import type { Stats } from '../types'

interface StatsPanelProps {
  stats: Stats
}

/** 统计面板：今日 / 累计完成的番茄钟数量 */
export function StatsPanel({ stats }: StatsPanelProps) {
  return (
    <section className="grid grid-cols-2 gap-4">
      <motion.div
        layout
        className="rounded-2xl border border-neutral-800 bg-gradient-to-br from-orange-500/10 to-red-500/5 p-5"
      >
        <p className="text-xs font-medium tracking-wide text-neutral-400">今日完成</p>
        <motion.p
          key={stats.todayCount}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-4xl font-bold tabular-nums text-transparent"
        >
          {stats.todayCount}
        </motion.p>
        <p className="text-xs text-neutral-600">🍅 个番茄钟</p>
      </motion.div>

      <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5">
        <p className="text-xs font-medium tracking-wide text-neutral-400">累计完成</p>
        <p className="text-4xl font-bold tabular-nums text-white">{stats.totalCount}</p>
        <p className="text-xs text-neutral-600">自使用以来</p>
      </div>
    </section>
  )
}
