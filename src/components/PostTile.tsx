import type { Project } from '../data/projects'

type PostTileProps = {
  project: Project
  // A function the parent gives us. We call it when the tile is clicked.
  onSelect: (project: Project) => void
}

// One square in the posts grid. Shows the project's picture,
// or a colored square with the title when there is no picture yet.
// The whole square is a button, so it works with mouse and keyboard.
function PostTile({ project, onSelect }: PostTileProps) {
  return (
    <li className="post">
      <button
        type="button"
        className="post__button"
        aria-label={`Open ${project.title}`}
        onClick={() => onSelect(project)}
      >
        {project.imageUrl ? (
          <img className="post__image" src={project.imageUrl} alt="" />
        ) : (
          <span className="post__fallback">
            <span className="post__fallback-title">{project.title}</span>
          </span>
        )}
      </button>
    </li>
  )
}

export default PostTile
