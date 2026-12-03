import { useState } from 'react'
import { useStore } from '../state/store.jsx'
import { isWebLink } from '../lib/storage.js'

const ITEMS = [
  { key: 'course', label: 'My KDU Course', fallback: 'https://learn.kickdrumtech.com/course/view.php?id=110' },
  { key: 'chatgpt', label: 'ChatGPT', fallback: 'https://chatgpt.com/' },
]

export default function QuickLinks() {
  const { state, setLink } = useStore()
  const [editing, setEditing] = useState('')
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')

  const start = (key, url) => { setEditing(key); setDraft(url); setError('') }
  const save = (e) => {
    e.preventDefault()
    let url = draft.trim()
    if (url && !/^[a-z][a-z0-9+.-]*:/i.test(url)) url = `https://${url}`
    if (url && !isWebLink(url)) { setError('Paste a web address starting with https://'); return }
    setLink(editing, url)
    setEditing('')
  }

  return (
    <div className="quicklinks">
      <span className="eyebrow">Quick links</span>
      {ITEMS.map((item) => {
        const url = state.links[item.key] || item.fallback
        return (
          <div className="quicklink" key={item.key}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer">{item.label} ↗</a>
            ) : (
              <button type="button" className="link" onClick={() => start(item.key, '')}>+ Add {item.label} link</button>
            )}
            {url && (
              <button type="button" className="link edit" onClick={() => start(item.key, url)} aria-label={`Edit ${item.label} link`}>✎</button>
            )}
          </div>
        )
      })}
      {editing && (
        <form onSubmit={save}>
          <input type="text" autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Paste the link here" aria-label="Link address" />
          <div className="actions">
            <button type="submit">Save link</button>
            <button type="button" onClick={() => setEditing('')}>Cancel</button>
          </div>
          {error && <small className="gold">{error}</small>}
        </form>
      )}
    </div>
  )
}
