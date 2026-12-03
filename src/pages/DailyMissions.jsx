import { PHASES, TIME_BLOCKS, OVERVIEW } from '../data/plan.js'
import { useStore } from '../state/store.jsx'
import * as P from '../lib/progress.js'
import { formatDate } from '../lib/dates.js'
import DayPicker from '../components/DayPicker.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import TaskCard from '../components/TaskCard.jsx'

export default function DailyMissions({ day }) {
  const { state } = useStore()
  const phase = PHASES.find((p) => p.id === day.phaseId)
  const tasks = P.tasksForDay(day)
  const s = P.dayStats(state, day)
  const pending = tasks.filter((t) => !P.isDone(state, t.id))
  const done = tasks.filter((t) => P.isDone(state, t.id))
  const card = (t) => <TaskCard key={t.id} task={t} outcome={t.key === 'project' ? day.outcome : null} />

  return (
    <>
      <header className="page-head">
        <h1>Daily Missions</h1>
        <p className="muted">{phase.label} — {phase.name}</p>
      </header>
      <DayPicker selected={day.day} base="missions" />

      <section className="card">
        <h2>Day {day.day} · {formatDate(day.date, { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
        <ProgressBar label="Day completion" stats={s} />
        <p className="muted">{s.xp} XP earned on this day{s.complete ? ', including the 10 XP full-day bonus.' : '. Finish every task for a 10 XP bonus.'}</p>
        {!day.course && <p className="callout">Final Phase day: the plan lists a focus and an expected outcome, with no separate course or Engineering Edge task.</p>}
      </section>

      <h2 className="section-title">Pending ({pending.length})</h2>
      {pending.length ? <div className="tasks">{pending.map(card)}</div> : <p className="success">Nothing pending for this day.</p>}
      <h2 className="section-title">Completed ({done.length})</h2>
      {done.length ? <div className="tasks">{done.map(card)}</div> : <p className="muted">No tasks ticked yet.</p>}

      <details className="card">
        <summary>Daily time distribution</summary>
        <p className="muted">{OVERVIEW.commitment}</p>
        <div className="table-scroll">
          <table className="plain">
            <thead><tr><th>Time</th><th>Activity</th><th>Purpose</th></tr></thead>
            <tbody>{TIME_BLOCKS.map((r) => <tr key={r[0] + r[1]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </>
  )
}
