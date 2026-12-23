import { useEffect, useState } from 'react'

// Tracks where the player is in the game:
//   stage: 'intro' → 'puzzle' → 'code' → 'puzzle' → 'code' → … → 'done'
//   round: which puzzle the player is on (0-based)
//
// Progress is saved in the browser (localStorage), so an accidental refresh
// or closed tab never sends the player back to the start.

const STORAGE_KEY = 'secret-santa-progress'
const STAGES = new Set(['intro', 'puzzle', 'code', 'done'])
const START = { stage: 'intro', round: 0 }

function loadProgress(totalRounds) {
  // Open the page with ?reset in the URL to start over (handy while testing).
  const url = new URL(window.location.href)
  if (url.searchParams.has('reset')) {
    localStorage.removeItem(STORAGE_KEY)
    url.searchParams.delete('reset')
    window.history.replaceState(null, '', url)
    return START
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    const isValid =
      STAGES.has(saved?.stage) &&
      Number.isInteger(saved?.round) &&
      saved.round >= 0 &&
      saved.round < totalRounds
    return isValid ? saved : START
  } catch {
    return START
  }
}

export function useGameProgress(totalRounds) {
  const [progress, setProgress] = useState(() => loadProgress(totalRounds))

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  return {
    ...progress,
    start: () => setProgress({ stage: 'puzzle', round: 0 }),
    puzzleSolved: () => setProgress((current) => ({ ...current, stage: 'code' })),
    codeFound: () =>
      setProgress((current) =>
        current.round + 1 < totalRounds
          ? { stage: 'puzzle', round: current.round + 1 }
          : { stage: 'done', round: current.round },
      ),
  }
}
