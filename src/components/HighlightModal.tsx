import type { PopupHighlight, Section } from '../data/highlights'
import Modal from './Modal'
import '../styles/HighlightModal.css'

type HighlightModalProps = {
  highlight: PopupHighlight
  onClose: () => void
}

// The popup that opens when a highlight circle is clicked.
// Modal draws the shell. This component draws each section inside it.
function HighlightModal({ highlight, onClose }: HighlightModalProps) {
  return (
    <Modal title={highlight.label} onClose={onClose}>
      {highlight.sections.map((section, index) => (
        // Sections have no unique name, so the position in the list is the key.
        // That's fine here because the list never changes while the popup is open.
        <div key={index} className="highlight-modal__section">
          {section.heading && (
            <h3 className="highlight-modal__heading">{section.heading}</h3>
          )}
          <SectionBody section={section} />
        </div>
      ))}
    </Modal>
  )
}

// Draws the inside of one section. The "type" decides which shape to draw.
// Inside each case, TypeScript knows exactly which fields exist.
function SectionBody({ section }: { section: Section }) {
  switch (section.type) {
    case 'text':
      return <p className="highlight-modal__text">{section.text}</p>

    case 'list':
      return (
        <ul className="highlight-modal__list">
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )

    case 'links':
      return (
        <ul className="highlight-modal__links">
          {section.links.map((link) => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )

    case 'timeline':
      return (
        <ol className="highlight-modal__timeline">
          {section.entries.map((entry) => (
            <li key={entry.date + entry.title}>
              <span className="highlight-modal__date">{entry.date}</span>
              <strong>{entry.title}</strong>
              {entry.note && <span>{entry.note}</span>}
            </li>
          ))}
        </ol>
      )
  }
}

export default HighlightModal
