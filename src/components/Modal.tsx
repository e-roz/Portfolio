import { useEffect } from 'react'
import type { ReactNode } from 'react'
import '../styles/Modal.css'

type ModalProps = {
  // The popup's heading. Also used as its accessible name.
  title: string
  // Call this to close the popup.
  onClose: () => void
  // Whatever you put between <Modal> and </Modal> shows up inside the card.
  children: ReactNode
}

// The shell shared by every popup: dark backdrop, centered card,
// title, close button, and closing with the Escape key.
// It doesn't know what goes inside. The parent decides that.
function Modal({ title, onClose, children }: ModalProps) {
  // Close the popup when the Escape key is pressed.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    // Cleanup: React runs this when the popup closes, so the listener
    // doesn't stay attached to the page after the popup is gone.
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="modal">
      <div className="modal__content" role="dialog" aria-label={title}>
        <button
          type="button"
          className="modal__close-button"
          aria-label={`Close ${title}`}
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="modal__title">{title}</h2>
        {children}
      </div>
    </div>
  )
}

export default Modal
