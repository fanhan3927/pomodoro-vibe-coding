/** 页头：应用标题与当前日期 */
export function Header() {
  const today = new Date()
  const dateText = today.toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  return (
    <header className="text-center">
      <h1 className="text-2xl font-bold tracking-wide text-white">
        🍅 番茄钟
      </h1>
      <p className="mt-1 text-sm text-neutral-500">{dateText}</p>
    </header>
  )
}
