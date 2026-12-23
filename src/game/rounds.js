import { content } from '../content'
import * as puzzle1 from '../puzzles/puzzle1'
import * as puzzle2 from '../puzzles/puzzle2'
import * as puzzle3 from '../puzzles/puzzle3'

// The order the puzzles are played in. Add, remove or reorder puzzles here
// (and keep content.codeHunts in the same order).
//   type 'text' → a question with a typed answer (getQuestion + checkAnswer)
//   type 'cards' → click the right cards in a hand (getHand + getPickCount + checkAnswer)
//   type 'maze' → the arrow-key maze (createMaze + move + isAtGoal)
const puzzles = [
  { type: 'text', logic: puzzle1 },
  { type: 'cards', logic: puzzle2 },
  { type: 'maze', logic: puzzle3 },
]

if (puzzles.length !== content.codeHunts.length) {
  throw new Error(
    `There are ${puzzles.length} puzzles but ${content.codeHunts.length} code hunts in content.js. They must match.`,
  )
}

// One round = solve a puzzle, then find the paper with its code.
export const rounds = puzzles.map(({ type, logic }, index) => ({
  type,
  puzzle: logic,
  successGif: content.gifs.puzzleSolved[index],
  codeLocation: content.codeHunts[index].location,
  codePhoto: content.codeHunts[index].photo,
  code: content.codeHunts[index].code,
}))
