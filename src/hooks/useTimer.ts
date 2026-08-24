import { useCallback, useEffect, useRef, useState } from 'react'
import type { Settings, TimerMode } from '../types'

/** 单次 tick 间隔（毫秒）。基于绝对时间戳计算，间隔误差不影响精度 */
const TICK_MS = 250

export interface UseTimerResult {
  /** 当前模式 */
  mode: TimerMode
  /** 当前阶段剩余秒数 */
  secondsLeft: number
  /** 当前阶段总时长（秒），用于进度环计算 */
  totalSeconds: number
  /** 是否正在倒计时 */
  isRunning: boolean
  /** 进度 0~1（已流逝比例） */
  progress: number
  /** 开始 / 暂停切换 */
  toggle: () => void
  /** 重置为当前模式满时长并暂停 */
  reset: () => void
}

/**
 * 精确倒计时 Hook。
 * 不依赖 setInterval 的累计次数，而是记录「结束时刻」的时间戳，
 * 每次 tick 用 Date.now() 与结束时刻求差，天然免疫定时器漂移与后台节流。
 *
 * @param settings 含工作/休息时长配置
 * @param onComplete 一个阶段自然走完时回调（参数为新进入的模式），用于通知与统计
 */
export function useTimer(
  settings: Settings,
  onComplete?: (finished: TimerMode) => void,
): UseTimerResult {
  const durationFor = useCallback(
    (mode: TimerMode) => (mode === 'work' ? settings.workMinutes : settings.breakMinutes) * 60,
    [settings.workMinutes, settings.breakMinutes],
  )

  const [mode, setMode] = useState<TimerMode>('work')
  const [totalSeconds, setTotalSeconds] = useState(durationFor('work'))
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds)
  const [isRunning, setIsRunning] = useState(false)

  /** 用 ref 持有完成回调，避免调用方内联函数导致定时器 effect 反复重建 */
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  /** 当前阶段自然结束时的时间戳；null 表示未在计时 */
  const endTimeRef = useRef<number | null>(null)
  /** 记录设置变化前是否处于满时长空闲态，用于让自定义时长实时生效 */
  const idleAtFullRef = useRef(true)

  // 模式或时长配置变化时同步总时长
  useEffect(() => {
    const next = durationFor(mode)
    setTotalSeconds(next)
    // 仅当处于「未开始且满时长」状态时才跟随新时长，避免打断进行中的计时
    if (!isRunning && idleAtFullRef.current) {
      setSecondsLeft(next)
      endTimeRef.current = null
    }
  }, [mode, durationFor, isRunning])

  // 核心 tick：运行中每 TICK_MS 校准一次剩余时间
  useEffect(() => {
    if (!isRunning) return
    const tick = () => {
      if (endTimeRef.current === null) return
      const remaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000))
      setSecondsLeft(remaining)
      if (remaining <= 0) {
        // 本阶段完成：结算回调 → 切换到下一阶段并自动开始
        endTimeRef.current = null
        onCompleteRef.current?.(mode)
        const nextMode: TimerMode = mode === 'work' ? 'break' : 'work'
        const nextTotal = durationFor(nextMode)
        setMode(nextMode)
        setTotalSeconds(nextTotal)
        setSecondsLeft(nextTotal)
        endTimeRef.current = Date.now() + nextTotal * 1000
      }
    }
    tick()
    const id = window.setInterval(tick, TICK_MS)
    return () => window.clearInterval(id)
  }, [isRunning, mode, durationFor])

  const toggle = useCallback(() => {
    setIsRunning((running) => {
      if (running) {
        // 暂停：记住剩余时间，清除结束时间戳
        endTimeRef.current = null
        idleAtFullRef.current = false
        return false
      }
      // 从满时长启动：以当前剩余时间为基准设定结束时刻；从暂停恢复同理
      endTimeRef.current = Date.now() + secondsLeft * 1000
      idleAtFullRef.current = false
      return true
    })
  }, [secondsLeft])

  const reset = useCallback(() => {
    endTimeRef.current = null
    idleAtFullRef.current = true
    setIsRunning(false)
    setSecondsLeft(durationFor(mode))
  }, [durationFor, mode])

  // 组件卸载时确保定时器清理由 effect 返回值处理，无需额外操作
  const progress = totalSeconds > 0 ? 1 - secondsLeft / totalSeconds : 0

  return { mode, secondsLeft, totalSeconds, isRunning, progress, toggle, reset }
}
