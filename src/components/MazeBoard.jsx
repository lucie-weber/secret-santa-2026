import { content } from '../content'

// Draws the maze grid with the two hedgehogs on top of it.
// `meeting` = the player reached the friend: they step apart a little and hop together.
export function MazeBoard({ maze, position, meeting }) {
  return (
    <div className={meeting ? 'maze meeting' : 'maze'} style={{ '--columns': maze.width }}>
      {maze.walls.map((row, rowIndex) =>
        row.map((isWall, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className={isWall ? 'maze-cell wall' : 'maze-cell'}
          />
        )),
      )}
      <Hedgehog className="friend" src={content.maze.friendImage} alt="The friend hedgehog" at={maze.goal} />
      <Hedgehog className="player" src={content.maze.playerImage} alt="Your hedgehog" at={position} />
    </div>
  )
}

// One hedgehog, placed on the cell `at` ({ row, col }).
function Hedgehog({ className, src, alt, at }) {
  return (
    <div className={`maze-piece ${className}`} style={{ '--row': at.row, '--col': at.col }}>
      <img src={src} alt={alt} />
    </div>
  )
}
