import { useState } from 'react'
import { useStore } from '../state/store.jsx'
import * as P from '../lib/progress.js'
import { formatDate, shortDate } from '../lib/dates.js'
import ProgressBar from './ProgressBar.jsx'
import TaskCard from './TaskCard.jsx'

function Row({ open, onToggle, title, sub, stats, level }) {
  return (
    <button type="button" className={`acc-row level-${level} ${stats.complete ? 'complete' : ''}`} onClick={onToggle} aria-expanded={open}>
      <span className="chevron" aria-hidden="true">{open ? '▾' : '▸'}</span>
      <span className="acc-title"><b>{title}</b><small>{sub}</small></span>
      <span className="acc-bar"><ProgressBar stats={stats} tone={stats.complete ? 'green' : 'blue'} /></span>
      <span className="acc-count">{stats.done}/{stats.total} · {stats.pct}%</span>
    </button>
  )
}

function DateEditor({ day }) {
  const { setDayDate } = useStore()
  const [shift, setShift] = useState(true)
  const [draft, setDraft] = useState(day.date)
  const [shown, setShown] = useState(day.date)
  if (shown !== day.date) { setShown(day.date); setDraft(day.date) }
  const valid = draft >= '2026-01-01' && draft <= '2028-12-31'
  return (
    <form className="date-edit" onSubmit={(e) => { e.preventDefault(); if (valid) setDayDate(day.day, draft, shift) }}>
      <label className="inline">
        Date
        <input type="date" value={draft} min="2026-01-01" max="2028-12-31" aria-label={`Date for day ${day.day}`}
          onChange={(e) => setDraft(e.target.value)} />
      </label>
      <label className="inline">
        <input type="checkbox" checked={shift} onChange={(e) => setShift(e.target.checked)} /> Move all later days too
      </label>
      <button type="submit" disabled={!valid || draft === day.date}>Change date</button>
    </form>
  )
}

export default function Accordion({ shown, searching }) {
  const { state, today } = useStore()
  const current = P.currentDay(state, today)
  // Today's phase and day start open.
  const [open, setOpen] = useState(() => ({ [`p${current.phaseId}`]: true, [`d${current.day}`]: true }))
  const isOpen = (key) => searching || !!open[key]
  const toggle = (key) => setOpen((o) => ({ ...o, [key]: !o[key] }))

  if (!shown.length) return <p className="muted">Nothing matches.</p>

  return (
    <div className="accordion">
      {P.phases(state).map((phase) => {
        const list = shown.filter((d) => d.phaseId === phase.id)
        if (!list.length) return null
        const pk = `p${phase.id}`
        return (
          <section className="acc-phase" key={phase.id}>
            <Row level="phase" open={isOpen(pk)} onToggle={() => toggle(pk)} stats={P.phaseStats(state, phase.id)}
              title={`${phase.label}: ${phase.name}`} sub={`${shortDate(phase.start)} – ${shortDate(phase.end)}`} />
            {isOpen(pk) && list.map((d) => {
              const dk = `d${d.day}`
              return (
                <div className={`acc-day ${d.date === today ? 'is-today' : ''}`} key={d.day}>
                  <Row level="day" open={isOpen(dk)} onToggle={() => toggle(dk)} stats={P.dayStats(state, d)}
                    title={`Day ${d.day} · ${formatDate(d.date)}`}
                    sub={`${P.dayStatus(state, d, today)} · ${P.dayStats(state, d).xp} XP`} />
                  {isOpen(dk) && (
                    <div className="acc-body">
                      <DateEditor day={d} />
                      <div className="tasks">
                        {P.tasksForDay(d).map((t) => (
                          <TaskCard key={t.id} task={t} outcome={t.key === 'project' ? d.outcome : null} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </section>
        )
      })}
    </div>
  )
}
