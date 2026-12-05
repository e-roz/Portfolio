import type { Project } from '../data/projects'

type PostTileProps = {
  project: Project
}

// One square in the posts grid. Shows the project's picture,
// or a colored square with the title when there is no picture yet.
function PostTile({ project }: PostTileProps) {
  return (
    <li className="post">
      {project.imageUrl ? (
        <img className="post__image" src={project.imageUrl} alt={project.title} />
      ) : (
        <div className="post__fallback">
          <span className="post__fallback-title">{project.title}</span>
        </div>
      )}
    </li>
  )
}

export default PostTile
