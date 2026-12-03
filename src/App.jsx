import { useEffect, useState } from 'react'
import { useStore } from './state/store.jsx'
import { currentDay, days, totalXP } from './lib/progress.js'
import Nav from './components/Nav.jsx'
import Dashboard from './pages/Dashboard.jsx'
import TrackerSheet from './pages/TrackerSheet.jsx'
import DailyMissions from './pages/DailyMissions.jsx'
import PhaseMap from './pages/PhaseMap.jsx'
import DebuggingLab from './pages/DebuggingLab.jsx'
import LearningDiary from './pages/LearningDiary.jsx'
import RevisionCentre from './pages/RevisionCentre.jsx'
import Backup from './pages/Backup.jsx'

const readHash = () => window.location.hash.replace(/^#\/?/, '').split('/')

export default function App() {
  const { state, today, problem } = useStore()
  const [[page, arg], setRoute] = useState(readHash)

  useEffect(() => {
    const onHash = () => { setRoute(readHash()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const day = days(state).find((d) => d.day === Number(arg)) ?? currentDay(state, today)
  const pages = {
    dashboard: <Dashboard />,
    tracker: <TrackerSheet />,
    missions: <DailyMissions day={day} />,
    phases: <PhaseMap />,
    debugging: <DebuggingLab />,
    diary: <LearningDiary day={day} history={arg === 'history'} />,
    revision: <RevisionCentre />,
    backup: <Backup />,
  }
  const current = Object.hasOwn(pages, page) ? page : 'dashboard'

  return (
    <div className="layout">
      <Nav page={current} />
      <main className={current === 'tracker' ? 'wide' : ''}>
        <div className="xpbar">⬢ {totalXP(state)} XP</div>
        {problem && <p className="alert" role="alert">{problem}</p>}
        {pages[current]}
      </main>
    </div>
  )
}
