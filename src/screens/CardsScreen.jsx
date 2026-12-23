import { useState } from 'react'
import { Feedback } from '../components/Feedback'
import { content } from '../content'
import { useTimeout } from '../hooks/useTimeout'

const PAUSE_SECONDS = 0.6 // the last picked card lights up for a moment before the check

// A cards puzzle, laid straight on the green page (no box): click the right cards.
// `puzzle` is a cards module from src/puzzles (getHand, getPickCount, checkAnswer, ...).
//
// Picking the last card checks the answer, and the cards make way for a GIF:
//   wrong → fail GIF, then the same hand again with nothing picked
//   right → success GIF, then onSolved() (straight away if there is no success GIF)
export function CardsScreen({ number, total, puzzle, successGif, onSolved }) {
  const [hand] = useState(() => puzzle.getHand())
  const [picked, setPicked] = useState([])
  const [feedback, setFeedback] = useState(null) // null | 'right' | 'wrong'
  const schedule = useTimeout()
  const pickCount = puzzle.getPickCount()

  function togglePick(id) {
    if (picked.includes(id)) {
      setPicked(picked.filter((pickedId) => pickedId !== id))
      return
    }

    const next = [...picked, id]
    setPicked(next)
    if (next.length === pickCount) {
      schedule(() => showResult(puzzle.checkAnswer(next)), PAUSE_SECONDS)
    }
  }

  function showResult(correct) {
    if (correct && !successGif) {
      onSolved()
      return
    }

    setFeedback(correct ? 'right' : 'wrong')
    schedule(() => {
      if (correct) {
        onSolved()
        return
      }
      setFeedback(null)
      setPicked([])
    }, content.gifs.showSeconds)
  }

  return (
    <section className="card-table">
      {feedback === 'right' && <Feedback gif={successGif} text="Correct! 🎉" />}
      {feedback === 'wrong' && <Feedback gif={content.gifs.wrongAnswer} text="Not quite. Try again!" />}

      {feedback === null && (
        <>
          <p className="step">
            Puzzle {number} of {total}
          </p>
          <h2 className="table-title">{puzzle.getTitle()}</h2>
          <p className="table-question text">
            <RedSuits text={puzzle.getQuestion()} />
          </p>
          <p className="table-hint">{puzzle.getHint()}</p>

          <div className="hand">
            {hand.map((card, index) => {
              // Fan the cards out: tilt grows towards the edges, and the edges sit lower.
              const offset = index - (hand.length - 1) / 2
              return (
                <button
                  key={card.id}
                  type="button"
                  className="playing-card"
                  aria-pressed={picked.includes(card.id)}
                  disabled={picked.length === pickCount}
                  style={{ '--tilt': `${offset * 4}deg`, '--drop': `${offset * offset * 3}px` }}
                  onClick={() => togglePick(card.id)}
                >
                  <img src={card.image} alt={card.name} draggable={false} />
                </button>
              )
            })}
          </div>
        </>
      )}
    </section>
  )
}

// Shows ♥ and ♦ in red inside a line of text.
function RedSuits({ text }) {
  return text.split(/([♥♦])/).map((part, index) =>
    part === '♥' || part === '♦' ? (
      <span key={index} className="red-suit">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
