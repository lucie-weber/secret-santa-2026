import { useId, useState } from 'react'

// A text box and a button. Calls onSubmit(value) when the answer is sent.
// While `disabled` (a GIF is playing) the button is off, so nothing can be sent twice.
export function AnswerForm({ label, buttonText, disabled, onSubmit }) {
  const inputId = useId()
  const [value, setValue] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!disabled) {
      onSubmit(value)
    }
  }

  return (
    <form className="answer-form" onSubmit={handleSubmit}>
      <label htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        autoComplete="off"
        spellCheck={false}
      />
      <button type="submit" disabled={disabled || !value.trim()}>
        {buttonText}
      </button>
    </form>
  )
}
