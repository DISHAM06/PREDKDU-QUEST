export const STORAGE_KEY = 'prekdu-quest-v1'
export const CORRUPT_KEY = 'prekdu-quest-unreadable-copy'
const APP_ID = 'prekdu-quest'

export const emptyState = () => ({ tasks: {}, diary: {}, debug: [], revision: [], deliverables: {}, dates: {}, links: {} })

export const isWebLink = (v) => typeof v === 'string' && /^https?:\/\/\S+$/i.test(v)

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const str = (v) => (typeof v === 'string' ? v : '')
const strings = (o, keys) => Object.fromEntries(keys.map((k) => [k, str(o[k])]))
const entries = (v) => (isObj(v) ? Object.entries(v).filter(([, x]) => isObj(x)) : [])

export const DEBUG_FIELDS = ['date', 'tech', 'error', 'rootCause', 'identified', 'fixed', 'learned']

// Rebuilds a state object field by field so a damaged backup cannot break a screen.
export function normalise(raw) {
  const s = emptyState()
  if (!isObj(raw)) return s
  for (const [id, t] of entries(raw.tasks)) {
    s.tasks[id] = { done: t.done === true, completedOn: str(t.completedOn), note: str(t.note) }
  }
  for (const [day, entry] of entries(raw.diary)) {
    s.diary[day] = Object.fromEntries(
      Object.entries(entry).flatMap(([k, v]) => {
        if (typeof v === 'string') return [[k, v]]
        if (Array.isArray(v)) return [[k, v.slice(0, 3).map(str)]]
        return []
      }))
  }
  const list = (v) => (Array.isArray(v) ? v.filter(isObj) : [])
  s.debug = list(raw.debug).map((r, i) => ({ id: str(r.id) || `debug-${i}`, ...strings(r, DEBUG_FIELDS) }))
  s.revision = list(raw.revision).map((r, i) => ({
    id: str(r.id) || `rev-${i}`,
    ...strings(r, ['concept', 'added', 'understands']),
    revised: r.revised === true,
    needsRevision: r.needsRevision === true,
  }))
  if (isObj(raw.deliverables)) {
    for (const [k, v] of Object.entries(raw.deliverables)) if (v === true) s.deliverables[k] = true
  }
  if (isObj(raw.dates)) {
    for (const [k, v] of Object.entries(raw.dates)) if (/^\d{4}-\d{2}-\d{2}$/.test(v)) s.dates[k] = v
  }
  if (isObj(raw.links)) {
    for (const [k, v] of Object.entries(raw.links)) if (v === '' || isWebLink(v)) s.links[k] = v
  }
  return s
}

export const makeBackup = (state) =>
  JSON.stringify({ app: APP_ID, version: 1, exportedAt: new Date().toISOString(), data: state }, null, 2)

export function parseBackup(text) {
  let file
  try {
    file = JSON.parse(text)
  } catch {
    throw new Error('This file is not valid JSON.')
  }
  if (!isObj(file) || file.app !== APP_ID || !isObj(file.data)) {
    throw new Error('This is not a Pre-KDU Quest backup file.')
  }
  if (file.version !== 1) throw new Error('This backup was made by a different version of the app.')
  return normalise(file.data)
}

export function loadState(store) {
  let text = null
  try {
    text = store.getItem(STORAGE_KEY)
    if (text === null) return { state: emptyState(), problem: '' }
    const parsed = JSON.parse(text)
    if (!isObj(parsed)) throw new Error('bad shape')
    return { state: normalise(parsed), problem: '' }
  } catch {
    try {
      if (text !== null) store.setItem(CORRUPT_KEY, text)
    } catch { /* storage unavailable */ }
    return {
      state: emptyState(),
      problem: 'Saved progress could not be read. If you have a JSON backup, import it from Backup & Reset.',
    }
  }
}
