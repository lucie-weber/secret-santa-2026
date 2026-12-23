// Puzzle 3: the snow maze.
//
// A maze is a grid (a matrix): every character below is one cell.
//   '#' = snow wall (blocked)     '.' = path (free)
//   'S' = start (your buddy's hedgehog)
//   'G' = the friend's house, where the other hedgehog waits
// Draw your own: keep every row the same length and keep the outer walls.

const MAZE = [
  '#############',
  '#S....#.....#',
  '####.##.#####',
  '#....#..#...#',
  '#.####.##.###',
  '#......#....#',
  '###.####.##.#',
  '#...#....#..#',
  '#.###.####.##',
  '#.....#....G#',
  '#############',
]

const STEPS = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
}

export function getQuestion() {
  return "Ինձ ասել են, որ դու սիրում ես ոզնիներն! Այդ դեպքում օգնիր այս ոզնիին նվերը հասցնել իր ընկերոջը!"
}

export function getWinMessage() {
  return 'Ուռա! Դու օգնեցիր ոզնիին նվերը հասցնել իր ընկերոջը! Մաղթում եմ, որ 2027 թվականին էլ միշտ շրջապատված լինես քո նման հոգատար ըկերներով, որ միշտ կօգնեն քեզ!'
}

// Turns the drawing above into { width, height, walls, start, goal }.
// walls[row][col] is true for a wall cell.
export function createMaze() {
  let start = null
  let goal = null
  const walls = MAZE.map((line, row) =>
    [...line].map((cell, col) => {
      if (cell === 'S') start = { row, col }
      if (cell === 'G') goal = { row, col }
      return cell === '#'
    }),
  )
  return { width: MAZE[0].length, height: MAZE.length, walls, start, goal }
}

// Anything outside the grid counts as a wall.
function isWall(maze, { row, col }) {
  return maze.walls[row]?.[col] ?? true
}

// Where the hedgehog ends up after one step in `direction` ('up', 'down', 'left', 'right').
// It stays where it is if a wall is in the way.
export function move(maze, position, direction) {
  const step = STEPS[direction]
  const next = { row: position.row + step.row, col: position.col + step.col }
  return isWall(maze, next) ? position : next
}

export function isAtGoal(maze, position) {
  return position.row === maze.goal.row && position.col === maze.goal.col
}
