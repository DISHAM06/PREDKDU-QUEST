import { PHASES } from '../data/plan.js'
import { useStore } from '../state/store.jsx'
import * as P from '../lib/progress.js'
import { formatDate } from '../lib/dates.js'
import DayPicker from '../components/DayPicker.jsx'
import DiaryForm from '../components/DiaryForm.jsx'

const hasContent = (entry) =>
  !!entry && Object.entries(entry).some(([k, v]) => k !== 'updatedAt' && [v].flat().some((x) => x.trim()))

function Tabs({ history, day }) {
  return (
    <div className="segmented tabs">
      <a href={`#/diary/${day}`} className={history ? '' : 'on'}>Write entry</a>
      <a href="#/diary/history" className={history ? 'on' : ''}>Diary history</a>
    </div>
  )
}

function History() {
  const { state, today } = useStore()
  const days = P.days(state).filter((d) => hasContent(state.diary[d.day])).reverse()
  return (
    <>
      <header className="page-head"><h1>Diary History</h1></header>
      <Tabs history day={P.currentDay(state, today).day} />
      {!days.length && <p className="muted">No diary entries yet. Your saved entries will appear here.</p>}
      {days.map((d) => {
        const e = state.diary[d.day]
        return (
          <a className="card history" href={`#/diary/${d.day}`} key={d.day}>
            <div className="phase-title">
              <h2>Day {d.day} · {formatDate(d.date)}</h2>
              {e.status && <span className="pill">{e.status}</span>}
            </div>
            {e.mainFocus && <p><b>Main focus:</b> {e.mainFocus}</p>}
            {e.biggest && <p><b>Biggest learning:</b> {e.biggest}</p>}
            <p className="muted">View or edit →</p>
          </a>
        )
      })}
    </>
  )
}

export default function LearningDiary({ day, history }) {
  const { state, toggleTask } = useStore()
  if (history) return <History />
  const id = P.taskId(day.day, 'diary')
  const done = P.isDone(state, id)
  return (
    <>
      <header className="page-head">
        <h1>Daily Engineering Learning Diary</h1>
        <p className="muted">One entry per preparation day.</p>
      </header>
      <Tabs day={day.day} />
      <DayPicker selected={day.day} base="diary" />
      <DiaryForm key={day.day} day={day} phase={PHASES.find((p) => p.id === day.phaseId)} />
      <section className="card">
        <label className="inline">
          <input type="checkbox" checked={done} onChange={() => toggleTask(id)} /> I have completed Day {day.day}'s diary (+5 XP)
        </label>
      </section>
    </>
  )
}
