import type { Settings, Stats } from '../types'

/** 默认配置：工作 25 分钟、休息 5 分钟，声音与通知默认开启 */
export const DEFAULT_SETTINGS: Settings = {
  workMinutes: 25,
  breakMinutes: 5,
  soundEnabled: true,
  notificationsEnabled: true,
}

export const EMPTY_STATS: Stats = {
  todayCount: 0,
  totalCount: 0,
  lastDate: new Date().toISOString().slice(0, 10),
}

const SETTINGS_KEY = 'pomodoro-settings'
const STATS_KEY = 'pomodoro-stats'

/** 校验并合并存储中的设置，防止脏数据 */
function sanitizeSettings(raw: unknown): Settings {
  if (typeof raw !== 'object' || raw === null) return DEFAULT_SETTINGS
  const s = raw as Partial<Settings>
  const clampMinutes = (v: unknown, fallback: number) => {
    const n = Number(v)
    return Number.isFinite(n) && n >= 1 && n <= 120 ? Math.round(n) : fallback
  }
  return {
    workMinutes: clampMinutes(s.workMinutes, DEFAULT_SETTINGS.workMinutes),
    breakMinutes: clampMinutes(s.breakMinutes, DEFAULT_SETTINGS.breakMinutes),
    soundEnabled: typeof s.soundEnabled === 'boolean' ? s.soundEnabled : true,
    notificationsEnabled:
      typeof s.notificationsEnabled === 'boolean' ? s.notificationsEnabled : true,
  }
}

/** 从 localStorage 读取设置，不存在或损坏时返回默认值 */
export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    return raw ? sanitizeSettings(JSON.parse(raw)) : DEFAULT_SETTINGS
  } catch {
    return DEFAULT_SETTINGS
  }
}

/** 设置写入 localStorage */
export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  } catch {
    // 存储不可用（隐私模式等）时静默降级为内存态
  }
}

/** 跨天重置今日计数 */
function rollDate(stats: Stats): Stats {
  const today = new Date().toISOString().slice(0, 10)
  return stats.lastDate === today ? stats : { ...stats, todayCount: 0, lastDate: today }
}

/** 从 localStorage 读取统计，自动处理跨天重置 */
export function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STATS_KEY)
    if (!raw) return EMPTY_STATS
    const parsed = JSON.parse(raw) as Stats
    return rollDate({
      todayCount: Number(parsed.todayCount) || 0,
      totalCount: Number(parsed.totalCount) || 0,
      lastDate: typeof parsed.lastDate === 'string' ? parsed.lastDate : EMPTY_STATS.lastDate,
    })
  } catch {
    return EMPTY_STATS
  }
}

/** 统计写入 localStorage */
export function saveStats(stats: Stats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats))
  } catch {
    // 同上：静默降级
  }
}
