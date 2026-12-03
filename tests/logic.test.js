import test from 'node:test'
import assert from 'node:assert/strict'
import { DAYS, PHASES } from '../src/data/plan.js'
import { DIARY_SECTIONS } from '../src/data/diaryTemplate.js'
import * as P from '../src/lib/progress.js'
import { emptyState, makeBackup, parseBackup, loadState, STORAGE_KEY, CORRUPT_KEY } from '../src/lib/storage.js'
import { toCSV } from '../src/lib/files.js'

const tick = (state, ids, on = '2026-12-03') => {
  for (const id of ids) state.tasks[id] = { done: true, completedOn: on, note: '' }
  return state
}
const dayIds = (n) => P.tasksForDay(DAYS[n - 1]).map((t) => t.id)

test('20 consecutive days, 5 phases, 8 diary sections', () => {
  assert.equal(DAYS.length, 20)
  assert.equal(DAYS[0].date, '2026-12-03')
  assert.equal(DAYS[19].date, '2026-12-22')
  assert.equal(new Set(DAYS.map((d) => d.date)).size, 20)
  assert.deepEqual(PHASES.map((p) => P.phaseDays(p.id).length), [4, 6, 2, 5, 3])
  assert.equal(DIARY_SECTIONS.length, 8)
  assert.equal(P.ALL_TASKS.length, 17 * 5 + 3 * 3)
})

test('XP follows the rules, adds the day bonus once, and drops on untick', () => {
  const s = emptyState()
  tick(s, ['d01-course'])
  assert.equal(P.totalXP(s), 10)
  tick(s, ['d01-course'])
  assert.equal(P.totalXP(s), 10)
  tick(s, dayIds(1))
  assert.equal(P.totalXP(s), 10 + 20 + 15 + 10 + 5 + 10)
  s.tasks['d01-edge'].done = false
  assert.equal(P.totalXP(s), 10 + 20 + 10 + 5)
  assert.equal(P.MAX_XP, 17 * 70 + 3 * 45)
})

test('progress, phase status and achievements come from ticks', () => {
  const s = emptyState()
  assert.equal(P.overallStats(s).pct, 0)
  assert.equal(P.phaseStatus(s, PHASES[1], '2026-12-03'), 'locked')
  assert.equal(P.phaseStatus(s, PHASES[0], '2026-12-03'), 'active')
  tick(s, [1, 2, 3, 4].flatMap(dayIds))
  assert.equal(P.phaseStatus(s, PHASES[0], '2026-12-07'), 'completed')
  assert.equal(P.nextMilestone(s).id, 2)
  assert.equal(P.trackStats(s, 'course').done, 4)
  tick(s, P.ALL_TASKS.map((t) => t.id))
  assert.equal(P.overallStats(s).pct, 100)
  assert.equal(P.totalXP(s), P.MAX_XP)
  assert.equal(P.nextMilestone(s), null)
})

test('streak counts consecutive activity dates', () => {
  const s = emptyState()
  assert.equal(P.streak(s, '2026-12-05'), 0)
  tick(s, ['d01-course'], '2026-12-03')
  tick(s, ['d02-course'], '2026-12-04')
  assert.equal(P.streak(s, '2026-12-04'), 2)
  assert.equal(P.streak(s, '2026-12-05'), 2) // today not started yet
  assert.equal(P.streak(s, '2026-12-06'), 0) // a full day was missed
})

test('backup round trip, bad files rejected, corrupt storage preserved', () => {
  const s = tick(emptyState(), ['d01-course'])
  s.diary['1'] = { mainFocus: 'Schema', remember: ['a', 'b', 'c'] }
  s.debug = [{ id: 'x', date: '2026-12-03', tech: 'SQL', error: 'e', rootCause: '', identified: '', fixed: '', learned: '' }]
  s.revision = [{ id: 'r', concept: 'Keys', added: '2026-12-03', understands: 'No', revised: true, needsRevision: true }]
  s.deliverables = { 'p1-0': true }
  assert.deepEqual(parseBackup(makeBackup(s)), s)
  assert.throws(() => parseBackup('nope'), /JSON/)
  assert.throws(() => parseBackup('{"a":1}'), /not a Pre-KDU/)

  const mem = new Map([[STORAGE_KEY, '{broken']])
  const store = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) }
  assert.match(loadState(store).problem, /could not be read/)
  assert.equal(mem.get(CORRUPT_KEY), '{broken')
})

test('CSV escapes quotes and neutralises formulas', () => {
  assert.equal(toCSV([['a "b"', '=1+1']]), '"a ""b""","\'=1+1"')
})

test('sub-points move the bar but XP waits for the whole task', () => {
  const s = emptyState()
  const task = P.tasksForDay(DAYS[0])[0]
  tick(s, [task.parts[0].id])
  assert.equal(P.totalXP(s), 0)
  assert.ok(P.dayStats(s, DAYS[0]).pct > 0)
  assert.equal(P.dayStats(s, DAYS[0]).done, 0)
})

test('dates can move, carry later days, and be restored', () => {
  const s = emptyState()
  s.dates = P.moveDay(s, 2, '2026-12-05', true)
  assert.equal(P.days(s)[0].date, '2026-12-03')
  assert.equal(P.days(s)[1].date, '2026-12-05')
  assert.equal(P.days(s)[19].date, '2026-12-23')
  assert.equal(P.phases(s)[0].end, '2026-12-07')
  assert.equal(P.currentDay(s, '2026-12-04').day, 2) // rest day shows the next one
  assert.deepEqual(P.moveDay(s, 2, '2026-12-04', true), {})
  s.dates = P.moveDay(emptyState(), 3, '2026-12-30', false)
  assert.deepEqual(s.dates, { 3: '2026-12-30' })
  s.links = { course: 'https://example.com/c' }
  assert.deepEqual(parseBackup(makeBackup(s)), s)
  s.links = { course: 'javascript:alert(1)' }
  assert.deepEqual(parseBackup(makeBackup(s)).links, {})
})
