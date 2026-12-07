import type { Project } from '../data/projects'
import PostModal from './PostModal'
import PostTile from './PostTile'
import '../styles/PostGrid.css'
import { useState } from 'react'

type PostGridProps ={
    projects: Project[]
}

function PostGrid({ projects }: PostGridProps) {
    // Which project is open in the popup? null means no popup.
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    return (
        <section className="post-grid" aria-label="Projects">
            <ul className="post-grid__list">
                {projects.map((project) => (
                    <PostTile
                        key={project.title}
                        project={project}
                        onSelect={setSelectedProject}
                    />
                ))}
            </ul>

            {selectedProject && (
                <PostModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </section>
    )
}

export default PostGrid
