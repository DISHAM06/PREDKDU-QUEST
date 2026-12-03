import QuickLinks from './QuickLinks.jsx'

const LINKS = [
  ['dashboard', 'Dashboard', '◈'],
  ['tracker', 'Tracker Sheet', '▦'],
  ['missions', 'Daily Missions', '✓'],
  ['phases', 'Phase Map', '⟿'],
  ['debugging', 'Debugging Lab', '⚠'],
  ['diary', 'Learning Diary', '✎'],
  ['revision', 'Revision Centre', '↻'],
  ['backup', 'Backup & Reset', '⇅'],
]

export default function Nav({ page }) {
  return (
    <nav className="nav" aria-label="Main">
      <div className="brand">
        <strong>Pre-KDU Quest</strong>
        <span>Disha's Engineering Edge</span>
      </div>
      <ul>
        {LINKS.map(([key, label, icon]) => (
          <li key={key}>
            <a href={`#/${key}`} className={page === key ? 'active' : ''} aria-current={page === key ? 'page' : undefined}>
              <i aria-hidden="true">{icon}</i>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <QuickLinks />
    </nav>
  )
}
