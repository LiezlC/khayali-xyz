'use client'

import { useState, type FormEvent } from 'react'

const inbox = 'liezlc@khayali.xyz'
const kinds = ['A song', 'A world, applet or interactive piece', 'A song and a world', 'Not sure yet']
const budgets = ['Under US$250', 'US$250 to US$1,000', 'US$1,000 to US$3,000', 'Over US$3,000', 'Tell me what it would cost']

/** Composes a brief as an email, so the site keeps nothing and the sender keeps control. */
export default function CommissionBrief() {
  const [sent, setSent] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const f = new FormData(event.currentTarget)
    const get = (k: string) => String(f.get(k) ?? '').trim()
    const subject = `Commission: ${get('kind')}${get('name') ? ` from ${get('name')}` : ''}`
    const body = [
      `What I'd like: ${get('kind')}`,
      '',
      'The idea:',
      get('idea'),
      '',
      `Who it's for / where it will live: ${get('audience') || '-'}`,
      `Budget: ${get('budget')}`,
      `Needed by: ${get('deadline') || 'No fixed date'}`,
      '',
      get('name') || '',
    ].join('\n')
    window.location.href = `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return <form className="commission-form" onSubmit={submit}>
    <label>What would you like made?
      <select name="kind" defaultValue={kinds[0]}>{kinds.map(k => <option key={k}>{k}</option>)}</select>
    </label>
    <label>The idea, in a few lines
      <textarea name="idea" required rows={5} placeholder="The question, story, character or occasion. What must the piece not flatten?" />
    </label>
    <label>Who is it for, and where will it live?
      <input name="audience" placeholder="A launch page, a classroom, a gift, a conference stage…" />
    </label>
    <div className="commission-form-row">
      <label>Budget
        <select name="budget" defaultValue={budgets[4]}>{budgets.map(b => <option key={b}>{b}</option>)}</select>
      </label>
      <label>Needed by
        <input name="deadline" type="date" />
      </label>
    </div>
    <label>Your name
      <input name="name" autoComplete="name" />
    </label>
    <button type="submit" className="house-button">Write the email →</button>
    {sent && <p className="commission-small" role="status">Your email app should be open with the brief in it. If nothing happened, write to <a href={`mailto:${inbox}`}>{inbox}</a>.</p>}
  </form>
}
