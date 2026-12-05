export const projects: Project[] = [
    {
        title: 'Portfolio Website',
        technologies: ['React', 'TypeScript', 'CSS', 'Git', 'Vercel', 'GitHub'],
        description: 'A personal portfolio website to showcase my projects and skills.',        
        repoUrl: 'https://github.com/e-roz/Portfolio'
    }
]

export type Project = {
    title: string
    technologies: string[]
    description: string
    imageUrl?: string 
    repoUrl?: string
    liveUrl?: string
    }