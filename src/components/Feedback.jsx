import { Gif } from './Gif'

// A GIF with a short line of text under it, shown in place of a puzzle after an answer.
export function Feedback({ gif, text }) {
  return (
    <div className="feedback" role="status">
      <Gif src={gif} />
      <p className="feedback-text">{text}</p>
    </div>
  )
}
