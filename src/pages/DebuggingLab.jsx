import { useRef, useState } from 'react'
import { useStore } from '../state/store.jsx'
import { formatDate } from '../lib/dates.js'

const TECH = ['Java', 'React', 'SQL', 'Spring Boot', 'Git', 'Other']
const TEXT = [
  ['error', 'Error message'],
  ['rootCause', 'Root cause'],
  ['identified', 'How I identified the problem'],
  ['fixed', 'How I fixed it'],
  ['learned', 'What I learned'],
]

export default function DebuggingLab() {
  const { state, today, saveRecord, deleteRecord } = useStore()
  const blank = { id: '', date: today, tech: 'Java', error: '', rootCause: '', identified: '', fixed: '', learned: '' }
  const [form, setForm] = useState(blank)
  const [filter, setFilter] = useState('All')
  const [message, setMessage] = useState('')
  const formRef = useRef(null)
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setMessage('') }

  const submit = (e) => {
    e.preventDefault()
    if (!form.error.trim()) { setMessage('Enter the error message first.'); return }
    saveRecord('debug', form)
    setMessage(form.id ? 'Record updated.' : 'Record added.')
    setForm(blank)
  }
  const edit = (r) => {
    setForm(r)
    setMessage('')
    formRef.current.scrollIntoView({ behavior: 'smooth' })
  }
  const remove = (r) => {
    if (!window.confirm('Delete this debugging record?')) return
    deleteRecord('debug', r.id)
    if (form.id === r.id) setForm(blank)
  }

  const records = [...state.debug]
    .filter((r) => filter === 'All' || r.tech === filter)
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <header className="page-head">
        <h1>Debugging Lab</h1>
        <p className="muted">Don't just copy an error message. Explain why it occurred and how you would recognise it next time.</p>
      </header>

      <div className="stats">
        <div className="card stat"><span>Errors analysed</span><b>{state.debug.length}</b></div>
        {TECH.map((t) => {
          const n = state.debug.filter((r) => r.tech === t).length
          return n ? <div className="card stat" key={t}><span>{t}</span><b>{n}</b></div> : null
        })}
      </div>

      <form className="card" onSubmit={submit} ref={formRef}>
        <h2>{form.id ? 'Edit record' : 'Log an error'}</h2>
        <div className="row">
          <div className="field">
            <label htmlFor="d-date">Date</label>
            <input id="d-date" type="date" required value={form.date} onChange={set('date')} />
          </div>
          <div className="field">
            <label htmlFor="d-tech">Technology</label>
            <select id="d-tech" value={form.tech} onChange={set('tech')}>{TECH.map((t) => <option key={t}>{t}</option>)}</select>
          </div>
        </div>
        {TEXT.map(([k, label]) => (
          <div className="field" key={k}>
            <label htmlFor={`d-${k}`}>{label}</label>
            <textarea id={`d-${k}`} rows={k === 'error' ? 3 : 2} className={k === 'error' ? 'mono' : ''} value={form[k]} onChange={set(k)} />
          </div>
        ))}
        <div className="actions">
          <button type="submit" className="primary">{form.id ? 'Save changes' : 'Add record'}</button>
          {form.id && <button type="button" onClick={() => { setForm(blank); setMessage('') }}>Cancel</button>}
          <span role="status" className="muted">{message}</span>
        </div>
      </form>

      <div className="toolbar">
        <h2>History</h2>
        <label className="inline">Technology{' '}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>{['All', ...TECH].map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      </div>
      {!records.length && <p className="muted">No debugging records {filter === 'All' ? 'yet' : `for ${filter}`}.</p>}
      {records.map((r) => (
        <article className="card record" key={r.id}>
          <div className="phase-title">
            <p><span className="pill">{r.tech}</span> {r.date && formatDate(r.date)}</p>
            <div className="actions">
              <button type="button" onClick={() => edit(r)}>Edit</button>
              <button type="button" className="danger" onClick={() => remove(r)}>Delete</button>
            </div>
          </div>
          <pre>{r.error}</pre>
          <dl>
            {TEXT.slice(1).map(([k, label]) => (r[k] ? <div key={k}><dt>{label}</dt><dd>{r[k]}</dd></div> : null))}
          </dl>
        </article>
      ))}
    </>
  )
}
