import { useCallback, useRef } from 'react'
import type { Settings } from '../types'

/**
 * 阶段完成提醒：浏览器通知 + Web Audio 提示音。
 * 提示音用振荡器合成，无需本地音频文件；开关由 settings 控制。
 */
export function useNotification(settings: Settings) {
  /** 复用 AudioContext（浏览器限制每个页面可创建的数量） */
  const audioCtxRef = useRef<AudioContext | null>(null)

  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) return 'denied' as NotificationPermission
    if (Notification.permission === 'default') {
      return Notification.requestPermission()
    }
    return Notification.permission
  }, [])

  /** 播放两声上扬提示音（工作结束）/ 单长音（休息结束） */
  const playBeep = useCallback((double: boolean) => {
    try {
      audioCtxRef.current ??= new AudioContext()
      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') void ctx.resume()

      const beep = (startOffset: number, freq: number) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.value = freq
        // 快速起音 + 指数衰减，听感柔和
        gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset)
        gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + startOffset + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startOffset + 0.5)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(ctx.currentTime + startOffset)
        osc.stop(ctx.currentTime + startOffset + 0.55)
      }

      if (double) {
        beep(0, 660)
        beep(0.35, 880)
      } else {
        beep(0, 520)
      }
    } catch {
      // 音频不可用时静默降级，不影响主流程
    }
  }, [])

  /** 发送阶段完成提醒；返回是否实际触发了通知（用于测试与调试） */
  const notify = useCallback(
    (finished: 'work' | 'break') => {
      if (settings.soundEnabled) playBeep(finished === 'work')

      if (!settings.notificationsEnabled || !('Notification' in window)) return false
      if (Notification.permission !== 'granted') return false

      const title = finished === 'work' ? '🍅 工作完成！' : '☕ 休息结束！'
      const body =
        finished === 'work' ? '起来活动一下，享受休息时间吧' : '准备好开始下一轮专注了吗？'
      new Notification(title, { body })
      return true
    },
    [settings.soundEnabled, settings.notificationsEnabled, playBeep],
  )

  return { requestPermission, notify }
}
