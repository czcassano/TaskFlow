import { CalendarDays, CheckCheck, Moon, Sun } from 'lucide-react'

export function Header({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const label = dark ? 'Use light mode' : 'Use dark mode'
  return <header className="border-b border-line bg-panel">
    <div className="wrap flex h-18 items-center justify-between">
      <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
        <span className="grid size-9 place-items-center rounded-xl bg-accent text-white">
          <CheckCheck strokeWidth={3} />
        </span>TaskFlow
      </div>
      <div className="flex items-center gap-5">
        <span className="hidden items-center gap-2 text-sm text-muted sm:flex">
          <CalendarDays size={17} />
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </span>
        <button className="icon border border-line" onClick={toggle} aria-label={label} title={label}>
          {dark ? <Sun size={19}/> : <Moon size={19}/>}
        </button>
      </div>
    </div>
  </header>
}
