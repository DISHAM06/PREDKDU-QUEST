import { Fragment, useState } from 'react'
import { PHASES, TRACKS } from '../data/plan.js'
import { useStore } from '../state/store.jsx'
import * as P from '../lib/progress.js'
import { formatDate } from '../lib/dates.js'
import { download, toCSV } from '../lib/files.js'
import Accordion from '../components/Accordion.jsx'
import ProgressBar from '../components/ProgressBar.jsx'

const FILTERS = [
  ['all', 'All days', () => true],
  ['pending', 'With pending tasks', (s) => !s.complete],
  ['completed', 'Completed days', (s) => s.complete],
]

function TableView({ shown, compact }) {
  const { state, today, toggleTask } = useStore()
  const overall = P.overallStats(state)
  return (
    <>
      <div className="sheet-wrap">
        <table className={`sheet ${compact ? 'compact' : ''}`}>
          <thead>
            <tr>
              <th className="stick c-day">Day</th>
              <th className="stick c-date">Date</th>
              {TRACKS.map((t) => (
                <th key={t.key} className={`c-${t.key}`}>{t.short}<small>{t.xp} XP</small></th>
              ))}
              <th>Done</th>
              <th>XP</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {PHASES.map((phase) => {
              const days = shown.filter((d) => d.phaseId === phase.id)
              if (!days.length) return null
              const ps = P.phaseStats(state, phase.id)
              return (
                <Fragment key={phase.id}>
                  <tr className="phase-row">
                    <th colSpan={TRACKS.length + 5}>
                      <span>{phase.label} — {phase.name} · {ps.done}/{ps.total} tasks · {ps.pct}%</span>
                    </th>
                  </tr>
                  {days.map((d) => {
                    const tasks = P.tasksForDay(d)
                    const s = P.dayStats(state, d)
                    const status = P.dayStatus(state, d, today)
                    return (
                      <tr key={d.day} className={d.date === today ? 'is-today' : ''}>
                        <th className="stick c-day" scope="row"><a href={`#/missions/${d.day}`}>{d.day}</a></th>
                        <td className="stick c-date">{formatDate(d.date, { day: 'numeric', month: 'short' })}<small>{formatDate(d.date, { weekday: 'short' })}</small></td>
                        {TRACKS.map((track) => {
                          const t = tasks.find((x) => x.key === track.key)
                          if (!t) return <td key={track.key} className="empty" title="No task in the plan for this day">—</td>
                          const done = P.isDone(state, t.id)
                          const note = state.tasks[t.id]?.note
                          const routine = track.key === 'revision' || track.key === 'diary'
                          return (
                            <td key={track.key} className={`cell ${done ? 'done' : ''}`}>
                              <label title={t.text + (note ? `\n\nNote: ${note}` : '')}>
                                <input type="checkbox" checked={done} onChange={() => toggleTask(t.id)} aria-label={`Day ${d.day} ${t.label}: ${t.text}`} />
                                {!compact && !routine && (
                                  <span>
                                    {t.text}
                                    {track.key === 'project' && d.outcome && <small>Outcome: {d.outcome}</small>}
                                  </span>
                                )}
                                {note && <i className="has-note" aria-label="Has a note">✎</i>}
                              </label>
                            </td>
                          )
                        })}
                        <td className="num-cell">
                          <b>{s.pct}%</b>
                          <div className="mini"><div style={{ width: `${s.pct}%` }} /></div>
                        </td>
                        <td className="num-cell">{s.xp}</td>
                        <td><span className={`pill status-${status.replace(' ', '-').toLowerCase()}`}>{status}</span></td>
                      </tr>
                    )
                  })}
                </Fragment>
              )
            })}
            {!shown.length && <tr><td colSpan={TRACKS.length + 5} className="empty">No days match this filter yet.</td></tr>}
          </tbody>
          <tfoot>
            <tr>
              <th className="stick c-day" colSpan={2}>All 20 days</th>
              {TRACKS.map((t) => {
                const s = P.trackStats(state, t.key)
                return <td key={t.key}><b>{s.done}/{s.total}</b></td>
              })}
              <td><b>{overall.pct}%</b></td>
              <td><b>{P.totalXP(state)}</b></td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="muted">— means the plan lists no task there. Click a day number to add notes.</p>
    </>
  )
}

export default function TrackerSheet() {
  const { state, today, resetDates } = useStore()
  const [filter, setFilter] = useState('all')
  const [view, setView] = useState('sheet')
  const [compact, setCompact] = useState(false)
  const [search, setSearch] = useState('')
  const keep = FILTERS.find((f) => f[0] === filter)[2]
  const query = search.trim().toLowerCase()
  const matches = (d) =>
    !query || P.tasksForDay(d).some((t) => [t.text, ...t.parts.map((x) => x.text)].some((x) => x.toLowerCase().includes(query)))
  const shown = P.days(state).filter((d) => keep(P.dayStats(state, d)) && matches(d))

  const exportCSV = () => {
    const header = ['Day', 'Date', 'Phase', ...TRACKS.flatMap((t) => [t.label, `${t.short} done`, `${t.short} note`]), 'Expected outcome', 'Done %', 'XP', 'Status']
    const rows = P.days(state).map((d) => {
      const tasks = P.tasksForDay(d)
      const s = P.dayStats(state, d)
      return [
        d.day, d.date, PHASES.find((p) => p.id === d.phaseId).label,
        ...TRACKS.flatMap((track) => {
          const t = tasks.find((x) => x.key === track.key)
          return t ? [t.text, P.isDone(state, t.id) ? 'Yes' : 'No', state.tasks[t.id]?.note ?? ''] : ['', '', '']
        }),
        d.outcome ?? '', s.pct, s.xp, P.dayStatus(state, d, today),
      ]
    })
    download(`prekdu-tracker-${today}.csv`, '﻿' + toCSV([header, ...rows]), 'text/csv;charset=utf-8')
  }

  return (
    <>
      <header className="page-head">
        <h1>Tracker Sheet</h1>
        <p className="muted">Open a phase, then a day, and tick off the points. A track earns its XP when all its points are done.</p>
      </header>

      <section className="card">
        <ProgressBar label="Overall preparation" stats={P.overallStats(state)} tone="teal" />
        <div className="track-bars">
          <ProgressBar label="Course" stats={P.trackStats(state, 'course')} tone="violet" />
          <ProgressBar label="Project" stats={P.trackStats(state, 'project')} tone="teal" />
          <ProgressBar label="Eng. Edge" stats={P.trackStats(state, 'edge')} tone="amber" />
        </div>
      </section>

      <div className="toolbar">
        <input type="text" className="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search in this sheet, e.g. JOIN" aria-label="Search in this sheet" />
        <div className="segmented">
          {[['sheet', 'Dropdown view'], ['table', 'Table view']].map(([key, label]) => (
            <button type="button" key={key} className={view === key ? 'on' : ''} onClick={() => setView(key)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="toolbar">
        <div className="segmented">
          {FILTERS.map(([key, label]) => (
            <button type="button" key={key} className={filter === key ? 'on' : ''} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </div>
        {view === 'table' && (
          <label className="inline">
            <input type="checkbox" checked={compact} onChange={(e) => setCompact(e.target.checked)} /> Compact view
          </label>
        )}
        {Object.keys(state.dates).length > 0 && (
          <button type="button" onClick={() => window.confirm('Put every day back on its original plan date?') && resetDates()}>Restore plan dates</button>
        )}
        <button type="button" onClick={exportCSV}>Download as spreadsheet (CSV)</button>
      </div>

      {view === 'sheet' ? <Accordion shown={shown} searching={!!query} /> : <TableView shown={shown} compact={compact} />}
    </>
  )
}
