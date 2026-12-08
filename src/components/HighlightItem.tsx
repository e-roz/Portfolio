import type { Highlight, PopupHighlight } from '../data/highlights'

type HighlightItemProps = {
  highlight: Highlight
  // Called when a popup-type circle is clicked. (Link-type circles don't use it.)
  onSelect: (highlight: PopupHighlight) => void
}

// One circle with its label underneath.
// A link circle is an <a> (goes somewhere). A popup circle is a <button> (does something).
function HighlightItem({ highlight, onSelect }: HighlightItemProps) {
  const circleAndLabel = (
    <>
      <div className="highlight__circle" aria-hidden="true">
        {highlight.emoji}
      </div>
      <span className="highlight__label">{highlight.label}</span>
    </>
  )

  return (
    <li className="highlight">
      {highlight.kind === 'link' ? (
        <a
          className="highlight__trigger"
          href={highlight.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {circleAndLabel}
        </a>
      ) : (
        <button
          type="button"
          className="highlight__trigger"
          onClick={() => onSelect(highlight)}
        >
          {circleAndLabel}
        </button>
      )}
    </li>
  )
}

export default HighlightItem
