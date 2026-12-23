import { useCallback, useEffect, useRef } from 'react'

// Returns schedule(callback, seconds): like setTimeout, but the pending callback is
// cancelled if the screen goes away first, so nothing fires on a screen that's gone.
export function useTimeout() {
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  return useCallback((callback, seconds) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(callback, seconds * 1000)
  }, [])
}
