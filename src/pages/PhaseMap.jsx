import { useStore } from '../state/store.jsx'
import * as P from '../lib/progress.js'
import { shortDate } from '../lib/dates.js'
import ProgressBar from '../components/ProgressBar.jsx'

const LABEL = { locked: 'Locked', active: 'Active', completed: 'Completed' }

export default function PhaseMap() {
  const { state, today, toggleDeliverable } = useStore()
  return (
    <>
      <header className="page-head">
        <h1>Phase Map</h1>
        <p className="muted">A phase unlocks on its start date and completes when every task in it is ticked.</p>
      </header>
      <ol className="journey">
        {P.phases(state).map((phase) => {
          const status = P.phaseStatus(state, phase, today)
          const stats = P.phaseStats(state, phase.id)
          const overdue = status === 'active' && today > phase.end
          return (
            <li key={phase.id} className={status}>
              <article className="card">
                <div className="phase-title">
                  <div>
                    <p className="eyebrow">{phase.label} · {shortDate(phase.start)} – {shortDate(phase.end)}</p>
                    <h2>{phase.name}</h2>
                  </div>
                  <span className={`pill ${status}`}>{LABEL[status]}{overdue ? ' · catch up' : ''}</span>
                </div>
                <p>
                  <b>Objective: </b>
                  {phase.objective ?? <span className="muted">The plan gives no separate goal line for this phase; see each day's expected outcome below.</span>}
                </p>
                <ProgressBar label="Completion" stats={stats} />

                <details open={status === 'active' && today <= phase.end}>
                  <summary>Daily tasks</summary>
                  {P.days(state).filter((d) => d.phaseId === phase.id).map((d) => (
                    <div key={d.day} className="phase-day">
                      <a href={`#/missions/${d.day}`}>Day {d.day} · {shortDate(d.date)} · {P.dayStats(state, d).pct}%</a>
                      <ul>
                        {P.tasksForDay(d).filter((t) => t.key !== 'revision' && t.key !== 'diary').map((t) => (
                          <li key={t.id} className={P.isDone(state, t.id) ? 'struck' : ''}><b>{t.short}:</b> {t.text}</li>
                        ))}
                        {d.outcome && <li><b>Expected outcome:</b> {d.outcome}</li>}
                      </ul>
                    </div>
                  ))}
                </details>

                <details>
                  <summary>Expected deliverables ({phase.deliverables.filter((_, i) => state.deliverables[`p${phase.id}-${i}`]).length}/{phase.deliverables.length} reviewed)</summary>
                  <p className="muted">Tick during your end-of-phase review. These carry no XP and do not change percentages.</p>
                  <ul className="checklist">
                    {phase.deliverables.map((text, i) => (
                      <li key={text}>
                        <label>
                          <input type="checkbox" checked={!!state.deliverables[`p${phase.id}-${i}`]} onChange={() => toggleDeliverable(`p${phase.id}-${i}`)} />
                          <span>{text}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </details>
              </article>
            </li>
          )
        })}
      </ol>
    </>
  )
}
