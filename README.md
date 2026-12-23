# Secret Santa

A small puzzle hunt for a Secret Santa buddy:

1. Read Santa's message, confirm, press **Next**.
2. Solve a puzzle → a success GIF plays, then the page shows where a code paper is hidden.
   A wrong answer plays the fail GIF and goes back to the same puzzle.
3. Find the paper and enter its code → the next puzzle opens.
4. After the third code: a dancing-Santa GIF, congratulations and the location of the main gift.

## Run it

```bash
npm install
npm run dev       # dev server on http://localhost:5173
npm run build     # production build into dist/
npm run lint
```

Progress is saved in the browser, so a refresh keeps the player's place.
Open the page with `?reset` (for example `http://localhost:5173/?reset`) to start over.

## Where to edit

| What | File |
| --- | --- |
| Santa's message, hiding spots, codes, final message, gift location | `src/content.js` |
| Photos of the hiding spots | `public/locations/` (names: `photo` in `codeHunts` and `giftPhoto` in `src/content.js`) |
| GIF files | `public/gifs/` (names and how long they show: `gifs` in `src/content.js`) |
| Puzzle 1, picture maths (pictures, their values, the lines) | `src/puzzles/puzzle1.js` (pictures in `public/images/`) |
| Puzzle 2, the Bazar Blot cards (texts, the hand, the right cards) | `src/puzzles/puzzle2.js` |
| Card pictures | `public/cards/` (named `<rank>-<suit>.png`, for example `K-diamonds.png`) |
| Puzzle 3, the snow maze (layout, texts, movement) | `src/puzzles/puzzle3.js` |
| Hedgehog pictures for the maze | `public/images/` (names: `maze` in `src/content.js`) |
| Puzzle order or number of puzzles | `src/game/rounds.js` |

Puzzle files contain plain functions only. There are three kinds, set per puzzle in `src/game/rounds.js`:

- **text**: `getQuestion()` returns the question; `checkAnswer(answer)` returns `true` when the typed answer is right.
  An optional `getEquations()` adds lines of pictures and signs (like "🖼️ + 🖼️ = 30") under the question.
- **cards**: `getHand()` returns the cards, left to right. The player clicks `getPickCount()` of them, and
  `checkAnswer(pickedIds)` returns `true` when they are the right ones. `getTitle()`, `getQuestion()` and
  `getHint()` hold the texts shown above the cards.
- **maze**: the maze is drawn as text (`#` wall, `.` path, `S` start, `G` goal). `createMaze()`, `move()` and
  `isAtGoal()` hold the movement rules; `getQuestion()` and `getWinMessage()` hold the texts.

## Structure

```text
src/
  content.js               all player-facing text, hiding spots and codes
  puzzles/                 one file per puzzle, plain functions only
  game/rounds.js           puzzle order; pairs each puzzle with its code hunt
  game/useGameProgress.js  which step the player is on, saved to localStorage
  components/Challenge.jsx   puzzle/code box + answer box; swaps in the win/fail GIF
  components/AnswerForm.jsx  text box + check button
  components/Gif.jsx         shows a GIF, or nothing if the file is missing
  components/Feedback.jsx    GIF + caption shown in place of a puzzle
  components/MazeBoard.jsx   draws the maze grid and the two hedgehogs
  hooks/useTimeout.js      "do this in N seconds", cancelled if the screen goes away
  screens/                 IntroScreen, PuzzleScreen (text), CardsScreen, MazeScreen, CodeScreen, FinalScreen
  utils/normalize.js       forgiving answer comparison (case and spaces)
  App.jsx                  shows the screen for the current step
```

## Credits

Card pictures: [SVG-cards](https://github.com/htdebeer/SVG-cards) by David Bellot, Huub de Beer and contributors,
LGPL-2.1 (license text in `public/cards/LICENSE.txt`).
