import type { Highlight } from '../data/highlights'
import HighlightItem from './HighlightItem'
import '../styles/Highlights.css'

type HighlightsProps = {
  highlights: Highlight[]
}

// The whole row: one HighlightItem per highlight in the list.
function Highlights({ highlights }: HighlightsProps) {
  return (
    <section className="highlights" aria-label="Highlights">
      <ul className="highlights__list">
        {highlights.map((highlight) => (
            <HighlightItem key={highlight.label} highlight={highlight} />
        ))}
      </ul>
    </section>
  )
}

export default Highlights
