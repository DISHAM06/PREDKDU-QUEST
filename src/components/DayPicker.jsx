import { useStore } from '../state/store.jsx'
import { dayStats, days } from '../lib/progress.js'
import { shortDate } from '../lib/dates.js'

export default function DayPicker({ selected, base }) {
  const { state, today } = useStore()
  const DAYS = days(state)
  const go = (n) => { window.location.hash = `#/${base}/${n}` }
  return (
    <div className="daypicker">
      <button type="button" onClick={() => go(selected - 1)} disabled={selected === 1}>← Previous</button>
      <div className="chips">
        {DAYS.map((d) => {
          const s = dayStats(state, d)
          const cls = [
            'chip',
            d.day === selected && 'selected',
            d.date === today && 'today',
            s.complete ? 'complete' : s.done > 0 && 'partial',
          ].filter(Boolean).join(' ')
          return (
            <button type="button" key={d.day} className={cls} onClick={() => go(d.day)}
              aria-label={`Day ${d.day}, ${shortDate(d.date)}, ${s.pct}% complete`} aria-pressed={d.day === selected}>
              <b>{d.day}</b>
              <span>{shortDate(d.date)}</span>
            </button>
          )
        })}
      </div>
      <button type="button" onClick={() => go(selected + 1)} disabled={selected === DAYS.length}>Next →</button>
    </div>
  )
}
