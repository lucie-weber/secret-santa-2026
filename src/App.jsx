import { content } from './content'
import { rounds } from './game/rounds'
import { useGameProgress } from './game/useGameProgress'
import { CardsScreen } from './screens/CardsScreen'
import { CodeScreen } from './screens/CodeScreen'
import { FinalScreen } from './screens/FinalScreen'
import { IntroScreen } from './screens/IntroScreen'
import { MazeScreen } from './screens/MazeScreen'
import { PuzzleScreen } from './screens/PuzzleScreen'

// Shows the screen for the current step of the game:
// intro → (puzzle → find code) for each round → final
export default function App() {
  const game = useGameProgress(rounds.length)
  const round = rounds[game.round]
  const number = game.round + 1
  const total = rounds.length

  return (
    <main className="app">
      <p className="credit">{content.credit}</p>

      {game.stage === 'intro' && (
        <IntroScreen
          gif={content.gifs.intro}
          message={content.santaMessage}
          confirmLabel={content.confirmLabel}
          onNext={game.start}
        />
      )}

      {game.stage === 'puzzle' && round.type === 'maze' && (
        <MazeScreen
          key={`maze-${game.round}`}
          number={number}
          total={total}
          puzzle={round.puzzle}
          successGif={round.successGif}
          onSolved={game.puzzleSolved}
        />
      )}

      {game.stage === 'puzzle' && round.type === 'cards' && (
        <CardsScreen
          key={`cards-${game.round}`}
          number={number}
          total={total}
          puzzle={round.puzzle}
          successGif={round.successGif}
          onSolved={game.puzzleSolved}
        />
      )}

      {game.stage === 'puzzle' && round.type === 'text' && (
        <PuzzleScreen
          key={`puzzle-${game.round}`}
          number={number}
          total={total}
          puzzle={round.puzzle}
          successGif={round.successGif}
          onSolved={game.puzzleSolved}
        />
      )}

      {game.stage === 'code' && (
        <CodeScreen
          key={`code-${game.round}`}
          number={number}
          total={total}
          location={round.codeLocation}
          photo={round.codePhoto}
          code={round.code}
          onFound={game.codeFound}
        />
      )}

      {game.stage === 'done' && (
        <FinalScreen
          gif={content.gifs.final}
          message={content.finalMessage}
          giftLocation={content.giftLocation}
          giftPhoto={content.giftPhoto}
        />
      )}
    </main>
  )
}
