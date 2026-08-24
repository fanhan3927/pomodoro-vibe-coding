import { motion } from 'framer-motion'
import type { Settings } from '../types'

interface SettingsPanelProps {
  settings: Settings
  onChange: (next: Settings) => void
}

interface NumberFieldProps {
  label: string
  value: number
  min?: number
  max?: number
  onCommit: (value: number) => void
}

/** 分钟数输入：受控输入框，失焦或回车时提交并夹取范围 */
function MinuteField({ label, value, min = 1, max = 120, onCommit }: NumberFieldProps) {
  return (
    <label className="flex flex-1 flex-col gap-2">
      <span className="text-xs font-medium tracking-wide text-neutral-400">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          defaultValue={value}
          key={value}
          onBlur={(e) => {
            const n = Math.min(max, Math.max(min, Math.round(Number(e.target.value))))
            if (!Number.isFinite(n)) return
            e.target.value = String(n)
            if (n !== value) onCommit(n)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.currentTarget.blur()
          }}
          className="w-full rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-center text-lg text-white outline-none transition-colors focus:border-orange-500/60"
        />
        <span className="text-sm text-neutral-500">分钟</span>
      </div>
    </label>
  )
}

/** 开关行 */
function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between py-1">
      <div>
        <p className="text-sm text-white">{label}</p>
        <p className="text-xs text-neutral-500">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-neutral-700'
        }`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow ${checked ? 'right-1' : 'left-1'}`}
        />
      </button>
    </div>
  )
}

/** 设置面板：自定义时长（实时生效）+ 声音/通知开关，变更即写入 localStorage */
export function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  const patch = (partial: Partial<Settings>) => onChange({ ...settings, ...partial })

  return (
    <section className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-neutral-400">
        设置
      </h2>

      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <MinuteField
          label="工作时长"
          value={settings.workMinutes}
          onCommit={(v) => patch({ workMinutes: v })}
        />
        <MinuteField
          label="休息时长"
          value={settings.breakMinutes}
          onCommit={(v) => patch({ breakMinutes: v })}
        />
      </div>

      <div className="mt-4 divide-y divide-neutral-800 border-t border-neutral-800 pt-2">
        <ToggleRow
          label="提示音"
          description="阶段结束时播放提示音"
          checked={settings.soundEnabled}
          onChange={(v) => patch({ soundEnabled: v })}
        />
        <ToggleRow
          label="浏览器通知"
          description="阶段结束时发送系统通知（需授权）"
          checked={settings.notificationsEnabled}
          onChange={(v) => patch({ notificationsEnabled: v })}
        />
      </div>
    </section>
  )
}
