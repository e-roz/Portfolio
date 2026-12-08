import { useState } from 'react'
import type { Project } from '../data/projects'
import Modal from './Modal'
import '../styles/PostModal.css'

type PostModalProps = {
  project: Project
  // Call this to close the popup.
  onClose: () => void
}

// The popup that opens when a tile is clicked.
// Modal draws the shell (backdrop, card, close button, Esc key).
// This component only decides what goes inside it.
function PostModal({ project, onClose }: PostModalProps) {
  // Is the "What I learned" note showing? The popup starts with it hidden.
  const [showLearned, setShowLearned] = useState(false)

  return (
    <Modal title={project.title} onClose={onClose}>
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
    </Modal>
  )
}

export default PostModal
