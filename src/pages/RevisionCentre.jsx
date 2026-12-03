import { useState } from 'react'
import { useStore } from '../state/store.jsx'
import { formatDate } from '../lib/dates.js'

const UNDERSTANDS = ['Not checked', 'Yes', 'Partially', 'No']
const isWeak = (r) => r.needsRevision || r.understands === 'No' || r.understands === 'Partially'

export default function RevisionCentre() {
  const { state, today, saveRecord, deleteRecord } = useStore()
  const [concept, setConcept] = useState('')
  const weak = state.revision.filter(isWeak)
  const update = (r, patch) => saveRecord('revision', { ...r, ...patch })

  const add = (e) => {
    e.preventDefault()
    if (!concept.trim()) return
    saveRecord('revision', { concept: concept.trim(), added: today, revised: false, understands: 'Not checked', needsRevision: false })
    setConcept('')
  }

  return (
    <>
      <header className="page-head">
        <h1>Revision Centre</h1>
        <p className="muted">Recall the concept without relying entirely on notes, then record how it went.</p>
      </header>

      <form className="card add-row" onSubmit={add}>
        <input type="text" value={concept} onChange={(e) => setConcept(e.target.value)} placeholder="Concept studied, e.g. primary and foreign keys" aria-label="Concept studied" />
        <button type="submit" className="primary">Add concept</button>
      </form>

      <section className="card">
        <h2>Weak topics ({weak.length})</h2>
        <p className="muted">Marked for another revision, or not yet understood independently.</p>
        {weak.length ? <ul className="bullets">{weak.map((r) => <li key={r.id}>{r.concept}</li>)}</ul> : <p>None right now.</p>}
      </section>

      <section className="card">
        <h2>All concepts ({state.revision.length})</h2>
        {!state.revision.length ? <p className="muted">Nothing added yet.</p> : (
          <div className="table-scroll">
            <table className="plain revision">
              <thead><tr><th>Concept</th><th>Added</th><th>Revised</th><th>Understand independently?</th><th>Revise again</th><th /></tr></thead>
              <tbody>
                {state.revision.map((r) => (
                  <tr key={r.id}>
                    <td>{r.concept}</td>
                    <td>{r.added && formatDate(r.added, { day: 'numeric', month: 'short' })}</td>
                    <td><input type="checkbox" checked={r.revised} aria-label={`Revised: ${r.concept}`} onChange={() => update(r, { revised: !r.revised })} /></td>
                    <td>
                      <select value={r.understands || 'Not checked'} aria-label={`Understanding: ${r.concept}`} onChange={(e) => update(r, { understands: e.target.value })}>
                        {UNDERSTANDS.map((u) => <option key={u}>{u}</option>)}
                      </select>
                    </td>
                    <td><input type="checkbox" checked={r.needsRevision} aria-label={`Needs another revision: ${r.concept}`} onChange={() => update(r, { needsRevision: !r.needsRevision })} /></td>
                    <td><button type="button" className="danger" onClick={() => window.confirm(`Delete "${r.concept}"?`) && deleteRecord('revision', r.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}
