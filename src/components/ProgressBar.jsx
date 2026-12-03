export default function ProgressBar({ label, stats, tone = 'blue' }) {
  return (
    <div className="progress">
      {label && (
        <div className="progress-head">
          <span>{label}</span>
          <span className="muted">
            {stats.done}/{stats.total} · <b>{stats.pct}%</b>
          </span>
        </div>
      )}
      <div className="track" role="progressbar" aria-label={label || 'Progress'} aria-valuenow={stats.pct} aria-valuemin={0} aria-valuemax={100}>
        <div className={`fill ${tone}`} style={{ width: `${stats.pct}%` }} />
      </div>
    </div>
  )
}
