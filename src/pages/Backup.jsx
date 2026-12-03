import { useState } from 'react'
import { useStore } from '../state/store.jsx'
import { makeBackup, parseBackup } from '../lib/storage.js'
import { totalXP, overallStats } from '../lib/progress.js'
import { download } from '../lib/files.js'

export default function Backup() {
  const { state, today, replaceAll, reset } = useStore()
  const [message, setMessage] = useState('')

  const exportJSON = () => {
    download(`prekdu-quest-backup-${today}.json`, makeBackup(state), 'application/json')
    setMessage('Backup downloaded.')
  }

  const importJSON = async (e) => {
    const input = e.target
    const file = input.files[0]
    if (!file) return
    try {
      const next = parseBackup(await file.text())
      const summary = `${overallStats(next).done} completed tasks, ${totalXP(next)} XP`
      if (window.confirm(`Replace your current progress with this backup (${summary})?`)) {
        replaceAll(next)
        setMessage(`Backup restored: ${summary}.`)
      } else {
        setMessage('Import cancelled. Nothing changed.')
      }
    } catch (err) {
      setMessage(`Import failed: ${err.message} Nothing changed.`)
    }
    input.value = ''
  }

  const resetAll = () => {
    if (!window.confirm('Reset ALL progress, notes, diary entries, debugging and revision records? Your quick links and chosen dates are kept. This cannot be undone. Export a backup first if unsure.')) return
    reset()
    setMessage('All progress has been reset.')
  }

  return (
    <>
      <header className="page-head">
        <h1>Backup &amp; Reset</h1>
        <p className="muted">Progress lives only in this browser. Export a backup regularly, for example at the end of each phase.</p>
      </header>
      <p role="status" className="success">{message}</p>
      <section className="card">
        <h2>Export</h2>
        <p>Download everything as a JSON file.</p>
        <button type="button" className="primary" onClick={exportJSON}>Export progress</button>
      </section>
      <section className="card">
        <h2>Import</h2>
        <p>Restore from a JSON backup. You will be asked to confirm.</p>
        <input type="file" accept="application/json,.json" onChange={importJSON} aria-label="Choose backup file" />
      </section>
      <section className="card">
        <h2>Reset</h2>
        <p>Clear all progress and start again.</p>
        <button type="button" className="danger" onClick={resetAll}>Reset all progress</button>
      </section>
    </>
  )
}
