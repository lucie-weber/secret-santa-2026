import { useState } from 'react'

// A hiding spot in a dashed gold box: a short text, a photo, or both.
// Clicking the photo opens it full size in a new tab.
// An empty text is left out, and so is a photo that can't be loaded
// (a warning goes to the browser console).
export function HidingSpot({ text, photo }) {
  const [failedPhoto, setFailedPhoto] = useState(null)
  const showPhoto = photo && photo !== failedPhoto

  return (
    <div className="location">
      {text && <p className="location-text">{text}</p>}
      {showPhoto && (
        <a className="location-photo-link" href={photo} target="_blank" rel="noreferrer">
          <img
            className="location-photo"
            src={photo}
            alt="The hiding spot (opens full size)"
            onError={() => {
              console.warn(`Location photo not found: ${photo}`)
              setFailedPhoto(photo)
            }}
          />
        </a>
      )}
    </div>
  )
}
