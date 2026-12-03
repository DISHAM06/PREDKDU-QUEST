export default function AchievementCard({ phase, stats }) {
  const unlocked = stats.complete
  return (
    <article className={`achievement ${unlocked ? 'unlocked' : ''}`}>
      <div className="medal" aria-hidden="true">{unlocked ? '★' : '🔒'}</div>
      <h3>{phase.achievement.title}</h3>
      <p className="muted">{phase.achievement.rule}</p>
      <span className="pill">{unlocked ? 'Unlocked' : `Locked · ${stats.done}/${stats.total}`}</span>
    </article>
  )
}
