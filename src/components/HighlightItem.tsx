import type { Highlight } from '../data/highlights'

type HighlightItemProps = {
  highlight: Highlight
}

// One circle with its label underneath.
function HighlightItem({ highlight }: HighlightItemProps) {
  return (
    <li className="highlight">
      <div className="highlight__circle" aria-hidden="true">
        {highlight.emoji}
      </div>
      <span className="highlight__label">{highlight.label}</span>
    </li>
  )
}

export default HighlightItem
