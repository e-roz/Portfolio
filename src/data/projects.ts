export const projects: Project[] = [
    {
        title: 'Portfolio Website',
        technologies: ['React', 'TypeScript', 'CSS', 'Git', 'Vercel', 'GitHub'],
        description: 'A personal portfolio website to showcase my projects and skills.',        
        repoUrl: 'https://github.com/e-roz/Portfolio',
        liveUrl: 'https://portfolio-dun-omega-80.vercel.app/',
        learned: 'I learned how React splits a page into components that pass data to each other through props, how TypeScript types catch mistakes before the page runs, and how CSS grid builds a layout. I also practiced the Git branch-and-merge workflow, one milestone at a time.',
    }
]

export type Project = {
    title: string
    technologies: string[]
    description: string
    imageUrl?: string 
    repoUrl?: string
    liveUrl?: string
    learned?: string
    }