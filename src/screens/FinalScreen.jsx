import { Gif } from '../components/Gif'
import { HidingSpot } from '../components/HidingSpot'

// The end: a GIF beside the congratulations and where the main gift is.
// (Side by side, so the gift photo fits on the screen without scrolling.)
export function FinalScreen({ gif, message, giftLocation, giftPhoto }) {
  return (
    <div className="final">
      <Gif src={gif} />

      <section className="card">
        <h1>Congratulations!</h1>
        <p className="text">{message}</p>
        <p>Your gift is waiting here:</p>
        <HidingSpot text={giftLocation && `🎁 ${giftLocation}`} photo={giftPhoto} />
      </section>
    </div>
  )
}
