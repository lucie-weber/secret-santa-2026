import { useEffect, useState } from 'react'
import { Feedback } from '../components/Feedback'
import { MazeBoard } from '../components/MazeBoard'
import { content } from '../content'
import { useTimeout } from '../hooks/useTimeout'

const KEY_TO_DIRECTION = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
}

// A maze puzzle: move the hedgehog with the arrow keys to the friend's house.
// `puzzle` is a maze module from src/puzzles (createMaze, move, isAtGoal, ...).
//
// playing → celebrating (both hedgehogs hop) → won ("You win!" + Continue)
//         → success GIF → onSolved()
export function MazeScreen({ number, total, puzzle, successGif, onSolved }) {
  const [maze] = useState(() => puzzle.createMaze())
  const [position, setPosition] = useState(() => maze.start)
  const [stage, setStage] = useState('playing')
  const schedule = useTimeout()

  useEffect(() => {
    if (stage !== 'playing') {
      return
    }

    function handleKeyDown(event) {
      const direction = KEY_TO_DIRECTION[event.key]
      if (!direction) {
        return
      }
      event.preventDefault() // stop the arrow keys from scrolling the page

      const next = puzzle.move(maze, position, direction)
      setPosition(next)
      if (puzzle.isAtGoal(maze, next)) {
        setStage('celebrating')
        schedule(() => setStage('won'), content.maze.celebrateSeconds)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [stage, position, maze, puzzle, schedule])

  function handleContinue() {
    if (!successGif) {
      onSolved()
      return
    }
    setStage('gif')
    schedule(onSolved, content.gifs.showSeconds)
  }

  return (
    <>
      <section className="card">
        {stage === 'gif' ? (
          <Feedback gif={successGif} text="Correct!" />
        ) : (
          <>
            <p className="step">
              Puzzle {number} of {total}
            </p>
            <p className="text">{puzzle.getQuestion()}</p>
            <MazeBoard maze={maze} position={position} meeting={stage !== 'playing'} />
            {stage === 'won' && (
              <p className="maze-win" role="status">
                You win! {puzzle.getWinMessage()}
              </p>
            )}
          </>
        )}
      </section>

      <section className="card card-answer">
        {stage === 'playing' || stage === 'celebrating' ? (
          <p className="hint">Use the arrow keys ← ↑ ↓ → to move the hedgehog.</p>
        ) : (
          <button type="button" disabled={stage === 'gif'} onClick={handleContinue}>
            Continue
          </button>
        )}
      </section>
    </>
  )
}
