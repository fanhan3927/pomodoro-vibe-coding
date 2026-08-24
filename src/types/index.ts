/** 计时模式：工作 / 休息 */
export type TimerMode = 'work' | 'break'

/** 用户可自定义的应用设置 */
export interface Settings {
  /** 工作时长（分钟） */
  workMinutes: number
  /** 休息时长（分钟） */
  breakMinutes: number
  /** 是否播放提示音 */
  soundEnabled: boolean
  /** 是否发送浏览器通知 */
  notificationsEnabled: boolean
}

/** 完成番茄钟的统计数据 */
export interface Stats {
  /** 今日完成数（跨天自动清零） */
  todayCount: number
  /** 历史累计完成数 */
  totalCount: number
  /** 统计归属日期（ISO yyyy-mm-dd），用于跨天判断 */
  lastDate: string
}
