import { useState } from 'react'

// Shows a GIF. Renders nothing when `src` is empty or the file can't be loaded,
// so a missing GIF never breaks the page (a warning goes to the browser console).
export function Gif({ src }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src || src === failedSrc) {
    return null
  }

  return (
    <img
      className="gif"
      src={src}
      alt=""
      onError={() => {
        console.warn(`GIF not found: ${src}`)
        setFailedSrc(src)
      }}
    />
  )
}
