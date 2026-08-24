import { motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { Controls } from './components/Controls'
import { Header } from './components/Header'
import { SettingsPanel } from './components/Settings'
import { StatsPanel } from './components/Stats'
import { Timer } from './components/Timer'
import { loadSettings, loadStats, saveSettings, saveStats } from './data/defaultSettings'
import { useNotification } from './hooks/useNotification'
import { useTimer } from './hooks/useTimer'
import type { Settings, Stats, TimerMode } from './types'

export default function App() {
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const [stats, setStats] = useState<Stats>(loadStats)

  // 设置与统计变更即持久化
  useEffect(() => saveSettings(settings), [settings])
  useEffect(() => saveStats(stats), [stats])

  const { requestPermission, notify } = useNotification(settings)

  // 一个阶段自然完成：工作 → 计入统计；随后自动进入下一阶段（useTimer 内处理）
  const handleComplete = useCallback(
    (finished: TimerMode) => {
      notify(finished)
      if (finished === 'work') {
        setStats((prev) => ({
          todayCount: prev.todayCount + 1,
          totalCount: prev.totalCount + 1,
          lastDate: new Date().toISOString().slice(0, 10),
        }))
      }
    },
    [notify],
  )

  const timer = useTimer(settings, handleComplete)

  // 用户开启通知开关时立即请求授权（必须在用户手势内调用）
  const updateSettings = useCallback(
    (next: Settings) => {
      setSettings(next)
      if (
        next.notificationsEnabled &&
        !settings.notificationsEnabled &&
        'Notification' in window
      ) {
        void requestPermission()
      }
    },
    [settings.notificationsEnabled, requestPermission],
  )

  return (
    <div className="flex min-h-dvh flex-col items-center px-4 py-8 sm:py-12">
      <main className="flex w-full max-w-md flex-col gap-6">
        <Header />

        {/* 计时区：模式切换时整体渐变过渡 */}
        <motion.section
          layout
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-8 rounded-3xl border border-neutral-800 bg-neutral-900/30 p-6 sm:p-8"
        >
          <motion.div
            key={timer.mode}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex justify-center"
          >
            <Timer
              mode={timer.mode}
              secondsLeft={timer.secondsLeft}
              totalSeconds={timer.totalSeconds}
              progress={timer.progress}
            />
          </motion.div>

          <Controls
            isRunning={timer.isRunning}
            mode={timer.mode}
            onToggle={timer.toggle}
            onReset={timer.reset}
          />
        </motion.section>

        <StatsPanel stats={stats} />
        <SettingsPanel settings={settings} onChange={updateSettings} />

        <footer className="pb-2 text-center text-xs text-neutral-600">
          专注一个番茄钟，休息一下，再战一轮
        </footer>
      </main>
    </div>
  )
}
