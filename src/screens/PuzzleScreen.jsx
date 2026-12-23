import { Challenge } from '../components/Challenge'

// Shows one puzzle. `puzzle` is a module from src/puzzles (getQuestion + checkAnswer,
// and optionally getEquations for picture maths).
export function PuzzleScreen({ number, total, puzzle, successGif, onSolved }) {
  return (
    <Challenge
      answerLabel="Your answer"
      buttonText="Check answer"
      isCorrect={puzzle.checkAnswer}
      onSolved={onSolved}
      successGif={successGif}
      successText="Correct!"
      wrongText="Not quite. Try again!"
    >
      <p className="step">
        Puzzle {number} of {total}
      </p>
      <h2>Լուծիր այս գլուխկոտրուկը!</h2>
      <p className="text">{puzzle.getQuestion()}</p>
      {puzzle.getEquations && <Equations equations={puzzle.getEquations()} />}
    </Challenge>
  )
}

// Lines like "🖼️ + 🖼️ = 30", one under the other.
function Equations({ equations }) {
  return (
    <div className="equations">
      {equations.map((equation, row) => (
        <div key={row} className="equation">
          {equation.parts.map((part, index) =>
            part.sign ? (
              <span key={index} className="equation-sign">
                {part.sign}
              </span>
            ) : (
              <img key={index} className="equation-picture" src={part.image} alt={part.name} />
            ),
          )}
          <span className="equation-sign">=</span>
          <span className="equation-result">{equation.result}</span>
        </div>
      ))}
    </div>
  )
}
