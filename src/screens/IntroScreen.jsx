import { useState } from 'react'
import { Gif } from '../components/Gif'

// Step 1: the intro GIF, Santa's message, then a box to confirm and press Next.
export function IntroScreen({ gif, message, confirmLabel, onNext }) {
  const [confirmed, setConfirmed] = useState(false)

  return (
    <>
      <Gif src={gif} />

      <section className="card">
        <h1>Ողջույն, Սարգիս !</h1>
        <p className="text">{message}</p>
      </section>

      <section className="card card-answer">
        <label className="confirm">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(event) => setConfirmed(event.target.checked)}
          />
          {confirmLabel}
        </label>
        <button type="button" disabled={!confirmed} onClick={onNext}>
          Next
        </button>
      </section>
    </>
  )
}
