// Every number shown in the app is calculated here from the ticked tasks.
import { DAYS, PHASES, TRACKS, DAY_BONUS_XP, ROUTINE_TEXT } from '../data/plan.js'
import { addDays, parseISO } from './dates.js'
import { SUBPOINTS } from '../data/subpoints.js'

export const taskId = (day, key) => `d${String(day).padStart(2, '0')}-${key}`

// A day only has the tasks the plan gives it (20–22 Dec have no course or edge task).
export const tasksForDay = (d) =>
  TRACKS.map((t) => ({ ...t, id: taskId(d.day, t.key), day: d.day, text: d[t.key] ?? ROUTINE_TEXT[t.key] }))
    .filter((t) => t.text)
    .map((t) => ({ ...t, parts: (SUBPOINTS[d.day]?.[t.key] ?? []).map((text, i) => ({ id: `${t.id}.${i}`, text })) }))

export const ALL_TASKS = DAYS.flatMap(tasksForDay)

export const isDone = (state, id) => state.tasks[id]?.done === true

// A task ticked as a whole counts all of its sub-points as done.
export const isPartDone = (state, task, part) => isDone(state, task.id) || isDone(state, part.id)

const fraction = (state, t) => {
  if (isDone(state, t.id)) return 1
  return t.parts.length ? t.parts.filter((p) => isDone(state, p.id)).length / t.parts.length : 0
}

export function tally(state, tasks) {
  const done = tasks.filter((t) => isDone(state, t.id)).length
  const total = tasks.length
  // Round down, so 100% only appears when every task is ticked.
  return { done, total, pct: total ? Math.floor((tasks.reduce((n, t) => n + fraction(state, t), 0) / total) * 100 + 1e-9) : 0, complete: total > 0 && done === total }
}

export const dayStats = (state, d) => {
  const tasks = tasksForDay(d)
  const t = tally(state, tasks)
  const xp =
    tasks.reduce((sum, task) => sum + (isDone(state, task.id) ? task.xp : 0), 0) +
    (t.complete ? DAY_BONUS_XP : 0)
  return { ...t, xp }
}

// Dates default to the plan; any she changes are kept in state.dates.
export const days = (state) => DAYS.map((d) => ({ ...d, date: state.dates[d.day] || d.date }))
export const phases = (state) => {
  const all = days(state)
  return PHASES.map((p) => {
    const dates = all.filter((d) => d.phaseId === p.id).map((d) => d.date).sort()
    return { ...p, start: dates[0], end: dates[dates.length - 1] }
  })
}

// Returns the new overrides after moving one day, optionally carrying all later days with it.
export function moveDay(state, dayNumber, date, shiftLater) {
  const all = days(state)
  const old = all[dayNumber - 1].date
  const delta = Math.round((parseISO(date) - parseISO(old)) / 86400000)
  const dates = { ...state.dates }
  for (const d of all) {
    if (d.day !== dayNumber && !(shiftLater && d.day > dayNumber)) continue
    const next = d.day === dayNumber ? date : addDays(d.date, delta)
    if (next === DAYS[d.day - 1].date) delete dates[d.day]
    else dates[d.day] = next
  }
  return dates
}

// XP is derived, never stored, so it cannot be awarded twice and drops when unticked.
export const totalXP = (state) => DAYS.reduce((sum, d) => sum + dayStats(state, d).xp, 0)
export const MAX_XP = DAYS.reduce(
  (sum, d) => sum + tasksForDay(d).reduce((s, t) => s + t.xp, 0) + DAY_BONUS_XP, 0)

export const trackStats = (state, key) => tally(state, ALL_TASKS.filter((t) => t.key === key))
export const overallStats = (state) => tally(state, ALL_TASKS)

export const phaseDays = (phaseId) => DAYS.filter((d) => d.phaseId === phaseId)
export const phaseStats = (state, phaseId) => tally(state, phaseDays(phaseId).flatMap(tasksForDay))

export function phaseStatus(state, phase, today) {
  if (phaseStats(state, phase.id).complete) return 'completed'
  return today < phase.start ? 'locked' : 'active'
}

// Today's day; on a rest day the next one coming; after the end, the latest.
export function currentDay(state, today) {
  const byDate = days(state).sort((a, b) => a.date.localeCompare(b.date) || a.day - b.day)
  return byDate.find((d) => d.date >= today) ?? byDate[byDate.length - 1]
}

export const nextMilestone = (state) => phases(state).find((p) => !phaseStats(state, p.id).complete) ?? null

export function dayStatus(state, d, today) {
  const s = dayStats(state, d)
  if (s.complete) return 'Completed'
  if (d.date === today) return 'Today'
  if (s.done > 0) return 'In progress'
  return d.date < today ? 'Pending' : 'Upcoming'
}

// A streak day is a real calendar date on which at least one task was ticked.
// Catching up a missed day counts for the date you do it, not retroactively.
export function streak(state, today) {
  const active = new Set(
    Object.values(state.tasks).filter((t) => t.done && t.completedOn).map((t) => t.completedOn))
  let cursor = active.has(today) ? today : addDays(today, -1)
  let count = 0
  while (active.has(cursor)) {
    count += 1
    cursor = addDays(cursor, -1)
  }
  return count
}
