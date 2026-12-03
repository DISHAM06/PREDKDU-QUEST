import { useState } from 'react'
import { DIARY_SECTIONS } from '../data/diaryTemplate.js'
import { useStore } from '../state/store.jsx'

function Field({ field, value, day, set }) {
  const id = `diary-${day.day}-${field.key}`

  if (field.type === 'choice' || field.type === 'rating') {
    const options = field.type === 'rating' ? ['1', '2', '3', '4', '5'] : field.options
    return (
      <fieldset className={`field ${field.type}`}>
        <legend>{field.label}</legend>
        <div className="segmented">
          {options.map((o) => (
            <label key={o} className={value === o ? 'on' : ''}>
              <input type="radio" name={id} checked={value === o} onChange={() => set(o)} />
              {o}
            </label>
          ))}
          {value && <button type="button" className="link" onClick={() => set('')}>Clear</button>}
        </div>
      </fieldset>
    )
  }

  if (field.type === 'three') {
    const items = Array.isArray(value) ? value : ['', '', '']
    return (
      <fieldset className="field">
        <legend>{field.label}</legend>
        {[0, 1, 2].map((i) => (
          <input key={i} type="text" value={items[i] ?? ''} aria-label={`${field.label} ${i + 1}`} placeholder={`${i + 1}.`}
            onChange={(e) => set([0, 1, 2].map((j) => (j === i ? e.target.value : items[j] ?? '')))} />
        ))}
      </fieldset>
    )
  }

  return (
    <div className="field">
      <label htmlFor={id}>{field.label}</label>
      <textarea id={id} rows={2} value={value ?? (field.prefill ? day[field.prefill] : '')}
        onChange={(e) => set(e.target.value)} />
    </div>
  )
}

export default function DiaryForm({ day, phase }) {
  const { state, setDiary, problem } = useStore()
  const entry = state.diary[day.day] ?? {}
  const [confirmed, setConfirmed] = useState('')

  return (
    <form onSubmit={(e) => {
      e.preventDefault()
      setConfirmed(new Date().toLocaleTimeString())
    }}>
      <section className="card diary-head">
        <dl>
          <div><dt>Date</dt><dd>{day.date.split('-').reverse().join('/')}</dd></div>
          <div><dt>Day</dt><dd>{day.day} of 20</dd></div>
          <div><dt>Preparation Phase</dt><dd>{phase.label} — {phase.name}</dd></div>
        </dl>
        <div className="field">
          <label htmlFor="mainFocus">Today's Main Focus</label>
          <input id="mainFocus" type="text" value={entry.mainFocus ?? ''} onChange={(e) => setDiary(day.day, 'mainFocus', e.target.value)} />
        </div>
      </section>

      {DIARY_SECTIONS.map((section, i) => (
        <section className="card" key={section.title}>
          <h2><span className="num">{i + 1}</span> {section.title}</h2>
          {section.note && <p className="callout">{section.note}</p>}
          {section.fields.map((f) => (
            <Field key={f.key} field={f} day={day} value={entry[f.key]} set={(v) => setDiary(day.day, f.key, v)} />
          ))}
        </section>
      ))}

      <div className="savebar">
        <button type="submit" className="primary">Save diary</button>
        <span className="muted" role="status">
          {problem ? 'Check the warning at the top of the page.'
            : confirmed ? `Saved at ${confirmed}` : 'Changes also save automatically as you type.'}
        </span>
      </div>
    </form>
  )
}
