import { useState } from 'react'
import SubPoints from './SubPoints.jsx'
import { useStore } from '../state/store.jsx'
import { isDone } from '../lib/progress.js'

export default function TaskCard({ task, outcome }) {
  const { state, toggleTask, setNote } = useStore()
  const done = isDone(state, task.id)
  const note = state.tasks[task.id]?.note ?? ''
  const [open, setOpen] = useState(false)

  return (
    <article className={`task ${task.key} ${done ? 'done' : ''}`}>
      <label className="task-main">
        <input type="checkbox" checked={done} onChange={() => toggleTask(task.id)} />
        <span>
          <span className="task-kind">
            {task.label} <em>+{task.xp} XP</em>
          </span>
          <span className="task-text">{task.text}</span>
          {outcome && <span className="task-outcome">Expected outcome: {outcome}</span>}
        </span>
      </label>
      <SubPoints task={task} />
      <div className="task-foot">
        <button type="button" className="link" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Hide note' : note ? 'Edit note' : 'Add note'}
        </button>
        {task.key === 'diary' && <a href={`#/diary/${task.day}`}>Open diary →</a>}
        {task.key === 'revision' && <a href="#/revision">Open Revision Centre →</a>}
      </div>
      {open ? (
        <textarea
          autoFocus
          rows={3}
          value={note}
          aria-label={`Note for ${task.label}, day ${task.day}`}
          placeholder="Notes save as you type"
          onChange={(e) => setNote(task.id, e.target.value)}
        />
      ) : (
        note && <p className="note">{note}</p>
      )}
    </article>
  )
}
