import { normalize } from '../utils/normalize'

// Puzzle 1: picture maths. Each picture stands for a number: work them out from the
// first three lines, then solve the last one.
//
// A text puzzle (type 'text' in src/game/rounds.js) exports two functions:
//   getQuestion()       → the text shown to your buddy
//   checkAnswer(answer) → true when the typed answer solves the puzzle
// and may also export:
//   getEquations()      → lines of pictures and signs, shown under the text

// The pictures are in public/images/. Change a value and every line's result follows.
const BELT = { name: 'Belt', image: '/images/icon1.png', value: 10 }
const NUTELLA = { name: 'Nutella', image: '/images/icon2.png', value: 4 }
const CHICKEN = { name: 'Bucket of chicken', image: '/images/icon3.png', value: 2 }

// The last line is the question; the others show their result.
const EQUATIONS = [
  [BELT, '+', BELT, '+', BELT], // 30
  [BELT, '+', NUTELLA, '+', NUTELLA], // 18
  [NUTELLA, '-', CHICKEN], // 2
  [CHICKEN, '+', BELT, '+', NUTELLA], // ?? = 16
]

function solve(line) {
  let total = line[0].value
  for (let index = 1; index < line.length; index += 2) {
    const sign = line[index]
    const picture = line[index + 1]
    total += sign === '-' ? -picture.value : picture.value
  }
  return total
}

export function getQuestion() {
  return 'Քո սիրած իրերն են չէ՞'
}

export function getEquations() {
  return EQUATIONS.map((line, index) => ({
    parts: line.map((part) =>
      typeof part === 'string'
        ? { sign: part === '-' ? '−' : part }
        : { name: part.name, image: part.image },
    ),
    result: index === EQUATIONS.length - 1 ? '??' : String(solve(line)),
  }))
}

export function checkAnswer(answer) {
  return Number(normalize(answer)) === solve(EQUATIONS.at(-1))
}
