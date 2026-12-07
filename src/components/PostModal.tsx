import { useEffect, useState } from 'react'
import type { Project } from '../data/projects'
import '../styles/PostModal.css'

type PostModalProps = {
  project: Project
  // Call this to close the popup. PostGrid will provide it in step 4.
  onClose: () => void
}

// The popup that opens when a tile is clicked.
function PostModal({ project, onClose }: PostModalProps) {
  // Is the "What I learned" note showing? The popup starts with it hidden.
  const [showLearned, setShowLearned] = useState(false)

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
    <div className="post-modal">
      <div
        className="post-modal__content"
        role="dialog"
        aria-label={project.title}
      >
        <button
          type="button"
          className="post-modal__close-button"
          aria-label={`Close ${project.title}`}
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="post-modal__title">{project.title}</h2>
        {project.imageUrl && (
          <img
            className="post-modal__image"
            src={project.imageUrl}
            alt=""
          />
        )}
        <p className="post-modal__description">{project.description}</p>
        <ul className="post-modal__technologies">
          {project.technologies.map((tech) => (
            <li key={tech}>{`#${tech}`}</li>
          ))}
        </ul>

        <div className="post-modal__actions">
          {/* A link when the URL exists, a greyed-out button when it doesn't.
              (An <a> can't be disabled, but a <button> can.) */}
          {project.liveUrl ? (
            <a
              className="post-modal__action"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo
            </a>
          ) : (
            <button type="button" className="post-modal__action" disabled>
              Live demo
            </button>
          )}
          {project.repoUrl ? (
            <a
              className="post-modal__action"
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source code
            </a>
          ) : (
            <button type="button" className="post-modal__action" disabled>
              Source code
            </button>
          )}
          <button
            type="button"
            className="post-modal__action"
            disabled={!project.learned}
            aria-expanded={showLearned}
            onClick={() => setShowLearned(!showLearned)}
          >
            What I learned
          </button>
        </div>

        {showLearned && project.learned && (
          <p className="post-modal__learned">{project.learned}</p>
        )}
      </div>
    </div>
  )
}

export default PostModal
