import { useStore } from '../state/store.jsx'
import { isPartDone } from '../lib/progress.js'

export default function SubPoints({ task }) {
  const { state, togglePart } = useStore()
  if (!task.parts.length) return null
  return (
    <ul className="subpoints">
      {task.parts.map((p) => {
        const done = isPartDone(state, task, p)
        return (
          <li key={p.id}>
            <label className={done ? 'done' : ''}>
              <input type="checkbox" checked={done} onChange={() => togglePart(task, p.id)} />
              <span>{p.text}</span>
            </label>
          </li>
        )
      })}
    </ul>
  )
}
