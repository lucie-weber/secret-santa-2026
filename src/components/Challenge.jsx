import { useState } from 'react'
import { content } from '../content'
import { useTimeout } from '../hooks/useTimeout'
import { AnswerForm } from './AnswerForm'
import { Feedback } from './Feedback'

// The layout shared by text puzzles and code hunts: the challenge (children) in the
// top box, the answer box below it.
//
// After an answer, the top box shows a GIF for content.gifs.showSeconds:
//   wrong → fail GIF, then back to the same challenge
//   right → success GIF, then onSolved() (straight away if there is no success GIF)
export function Challenge({
  children,
  answerLabel,
  buttonText,
  isCorrect,
  onSolved,
  successGif,
  successText,
  wrongText,
}) {
  const [feedback, setFeedback] = useState(null) // null | 'right' | 'wrong'
  const schedule = useTimeout()

  function handleAnswer(value) {
    const correct = isCorrect(value)
    if (correct && !successGif) {
      onSolved()
      return
    }

    setFeedback(correct ? 'right' : 'wrong')
    schedule(() => (correct ? onSolved() : setFeedback(null)), content.gifs.showSeconds)
  }

  return (
    <>
      <section className="card">
        {feedback === null && children}
        {feedback === 'right' && <Feedback gif={successGif} text={successText} />}
        {feedback === 'wrong' && <Feedback gif={content.gifs.wrongAnswer} text={wrongText} />}
      </section>

      <section className="card card-answer">
        <AnswerForm
          label={answerLabel}
          buttonText={buttonText}
          disabled={feedback !== null}
          onSubmit={handleAnswer}
        />
      </section>
    </>
  )
}
