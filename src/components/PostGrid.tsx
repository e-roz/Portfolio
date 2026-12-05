import type { Project } from '../data/projects'
import PostTile from './PostTile'
import './PostGrid.css'

type PostGridProps ={
    projects: Project[]
}

function PostGrid({ projects }: PostGridProps) {
    return (
        <section className="post-grid" aria-label="Projects">
            <ul className="post-grid__list">
                {projects.map((project) => (
                    <PostTile key={project.title} project={project} />
                ))}
            </ul>
        </section>
    )
}

export default PostGrid
