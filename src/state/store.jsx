import { createContext, useContext, useEffect, useState } from 'react'
import { STORAGE_KEY, emptyState, loadState, normalise } from '../lib/storage.js'
import { toISO } from '../lib/dates.js'
import { ALL_TASKS, isDone, isPartDone, moveDay } from '../lib/progress.js'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

export function StoreProvider({ children }) {
  const [initial] = useState(() => loadState(window.localStorage))
  const [state, setState] = useState(initial.state)
  const [problem, setProblem] = useState(initial.problem)
  const [today, setToday] = useState(() => toISO(new Date()))

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      setProblem('Your browser blocked saving. Export a backup now so you do not lose this work.')
    }
  }, [state])

  useEffect(() => {
    // Keep two open tabs from overwriting each other.
    const onStorage = (e) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return
      try { setState(normalise(JSON.parse(e.newValue))) } catch { /* ignore */ }
    }
    const timer = setInterval(() => setToday(toISO(new Date())), 30000)
    window.addEventListener('storage', onStorage)
    return () => {
      clearInterval(timer)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const patchTask = (id, patch) =>
    setState((s) => ({
      ...s,
      tasks: { ...s.tasks, [id]: { done: false, completedOn: '', note: '', ...s.tasks[id], ...patch } },
    }))

  const actions = {
    // Ticking a whole task ticks (or unticks) its sub-points with it.
    toggleTask: (id) => {
      const task = ALL_TASKS.find((t) => t.id === id)
      const done = !isDone(state, id)
      const stamp = { done, completedOn: done ? toISO(new Date()) : '' }
      for (const part of task.parts) if (isDone(state, part.id) !== done) patchTask(part.id, stamp)
      patchTask(id, stamp)
    },
    // The task is complete exactly when all of its sub-points are ticked.
    togglePart: (task, partId) => {
      const now = toISO(new Date())
      const next = task.parts.map((p) => {
        const was = isPartDone(state, task, p)
        return { id: p.id, was, done: p.id === partId ? !was : was }
      })
      for (const p of next) {
        if (isDone(state, p.id) !== p.done) {
          patchTask(p.id, { done: p.done, completedOn: p.done ? state.tasks[task.id]?.completedOn || now : '' })
        }
      }
      const all = next.every((p) => p.done)
      if (all !== isDone(state, task.id)) patchTask(task.id, { done: all, completedOn: all ? now : '' })
    },
    setDayDate: (day, date, shiftLater) => setState((s) => ({ ...s, dates: moveDay(s, day, date, shiftLater) })),
    resetDates: () => setState((s) => ({ ...s, dates: {} })),
    setLink: (key, url) => setState((s) => ({ ...s, links: { ...s.links, [key]: url } })),
    setNote: (id, note) => patchTask(id, { note }),
    setDiary: (day, key, value) =>
      setState((s) => ({
        ...s,
        diary: { ...s.diary, [day]: { ...s.diary[day], [key]: value, updatedAt: new Date().toISOString() } },
      })),
    saveRecord: (list, record) =>
      setState((s) => ({
        ...s,
        [list]: record.id && s[list].some((r) => r.id === record.id)
          ? s[list].map((r) => (r.id === record.id ? record : r))
          : [{ ...record, id: newId() }, ...s[list]],
      })),
    deleteRecord: (list, id) => setState((s) => ({ ...s, [list]: s[list].filter((r) => r.id !== id) })),
    toggleDeliverable: (key) =>
      setState((s) => ({ ...s, deliverables: { ...s.deliverables, [key]: !s.deliverables[key] } })),
    replaceAll: (next) => { setProblem(''); setState((s) => ({ ...next, links: { ...s.links, ...next.links } })) },
    reset: () => { setProblem(''); setState((s) => ({ ...emptyState(), dates: s.dates, links: s.links })) },
  }

  return <Ctx.Provider value={{ state, today, problem, ...actions }}>{children}</Ctx.Provider>
}
