import { OVERVIEW } from '../data/plan.js'
import { useStore } from '../state/store.jsx'
import * as P from '../lib/progress.js'
import { formatDate, shortDate } from '../lib/dates.js'
import ProgressBar from '../components/ProgressBar.jsx'
import AchievementCard from '../components/AchievementCard.jsx'

export default function Dashboard() {
  const { state, today, toggleTask } = useStore()
  const DAYS = P.days(state)
  const PHASES = P.phases(state)
  const day = P.currentDay(state, today)
  const phase = PHASES.find((p) => p.id === day.phaseId)
  const todayStats = P.dayStats(state, day)
  const overall = P.overallStats(state)
  const pending = P.tasksForDay(day).filter((t) => !P.isDone(state, t.id))
  const missed = DAYS.filter((d) => d.date < today && !P.dayStats(state, d).complete)
  const milestone = P.nextMilestone(state)
  const xp = P.totalXP(state)
  const days = P.streak(state, today)
  const allDates = DAYS.map((d) => d.date).sort()
  const before = today < allDates[0]
  const after = today > allDates[allDates.length - 1]

  return (
    <>
      <header className="hero card">
        <div>
          <p className="eyebrow">{formatDate(today, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <h1>Day {day.day} <span className="muted">of 20</span></h1>
          <p>{phase.label} — {phase.name}</p>
          {before && <p className="muted">Preparation starts on {shortDate(allDates[0])}.</p>}
          {after && <p className="muted">The 20-day window has ended. You can still finish pending tasks.</p>}
        </div>
        <div className="ring" style={{ '--p': overall.pct }}>
          <div><b>{overall.pct}%</b><span>overall</span></div>
        </div>
      </header>

      <div className="stats">
        <div className="card stat"><span>Total XP</span><b className="gold">{xp}</b><small>of {P.MAX_XP}</small></div>
        <div className="card stat"><span>Current streak</span><b>{days}</b><small>{days === 1 ? 'day' : 'days'}</small></div>
        <div className="card stat"><span>Today's completion</span><b>{todayStats.pct}%</b><small>{todayStats.done} of {todayStats.total} tasks</small></div>
        <div className="card stat"><span>Current phase</span><b className="small">{phase.label}</b><small>{shortDate(phase.start)} – {shortDate(phase.end)}</small></div>
      </div>

      <div className="grid two">
        <section className="card">
          <h2>Progress</h2>
          <ProgressBar label="Overall preparation" stats={overall} />
          <ProgressBar label="Course" stats={P.trackStats(state, 'course')} tone="violet" />
          <ProgressBar label="Hotel Booking Engine" stats={P.trackStats(state, 'project')} tone="teal" />
          <ProgressBar label="Disha's Engineering Edge" stats={P.trackStats(state, 'edge')} tone="amber" />
        </section>

        <section className="card">
          <h2>Today's pending tasks</h2>
          {pending.length === 0 ? (
            <p className="success">All of Day {day.day} is done. +10 bonus XP earned.</p>
          ) : (
            <ul className="checklist">
              {pending.map((t) => (
                <li key={t.id}>
                  <label>
                    <input type="checkbox" checked={false} onChange={() => toggleTask(t.id)} />
                    <span><b>{t.short}</b> {t.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
          <p><a href={`#/missions/${day.day}`}>Open Day {day.day} mission →</a></p>
          {missed.length > 0 && (
            <p className="callout">
              {missed.length} earlier {missed.length === 1 ? 'day has' : 'days have'} pending tasks. Nothing is lost:{' '}
              <a href={`#/missions/${missed[0].day}`}>catch up from Day {missed[0].day} →</a>
            </p>
          )}
        </section>
      </div>

      <section className="card">
        <h2>Next milestone</h2>
        {milestone ? (
          <>
            <p>
              <b>{milestone.label}: {milestone.name}</b> · due {shortDate(milestone.end)}
              {milestone.end < today && <span className="pill warn">Overdue</span>}
            </p>
            <ProgressBar label={milestone.label} stats={P.phaseStats(state, milestone.id)} />
            <ul className="bullets">{milestone.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
          </>
        ) : (
          <p className="success">Every phase is complete. You are Pre-KDU ready.</p>
        )}
      </section>

      <h2 className="section-title">Achievements</h2>
      <div className="achievements">
        {PHASES.map((p) => <AchievementCard key={p.id} phase={p} stats={P.phaseStats(state, p.id)} />)}
      </div>
      <p className="muted footer-focus">{OVERVIEW.focus}</p>
    </>
  )
}
