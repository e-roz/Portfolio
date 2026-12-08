import { useState } from 'react'
import type { Highlight, PopupHighlight } from '../data/highlights'
import HighlightItem from './HighlightItem'
import HighlightModal from './HighlightModal'
import '../styles/Highlights.css'

type HighlightsProps = {
  highlights: Highlight[]
}

// The whole row: one HighlightItem per highlight in the list.
function Highlights({ highlights }: HighlightsProps) {
  // Which highlight is open in the popup? null means no popup.
  const [selected, setSelected] = useState<PopupHighlight | null>(null)

  return (
    <section className="highlights" aria-label="Highlights">
      <ul className="highlights__list">
        {highlights.map((highlight) => (
            <HighlightItem
              key={highlight.label}
              highlight={highlight}
              onSelect={setSelected}
            />
        ))}
      </ul>

      {selected && (
        <HighlightModal
          highlight={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}

export default Highlights
