import { Challenge } from '../components/Challenge'
import { HidingSpot } from '../components/HidingSpot'
import { normalize } from '../utils/normalize'

// After a puzzle is solved: shows where the code paper is hidden and waits for the code.
// A right code goes straight to the next puzzle; a wrong one shows the fail GIF.
export function CodeScreen({ number, total, location, photo, code, onFound }) {
  return (
    <Challenge
      answerLabel="Code on the paper"
      buttonText="Submit code"
      isCorrect={(value) => normalize(value) === normalize(code)}
      onSolved={onFound}
      wrongText="That's not the code. Keep looking!"
    >
      <p className="step">
        Puzzle {number} of {total} solved! 🎉
      </p>
      <h2>📍 Find the code</h2>
      <p>A paper with a secret code is hidden here:</p>
      <HidingSpot text={location} photo={photo} />
    </Challenge>
  )
}
