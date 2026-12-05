// Profile content for the header at the top of the page.
// Change the text here. ProfileHeader.tsx only decides how it looks.
import { projects } from './projects'

export const profile: Profile = {
  name: 'Jean Zyril Reyes',
  headline: 'BSIT student · STI College',
  bio: 'Looking for an OJT as IT intern. Learning React, TypeScript and CSS by building this portfolio.',
  // No photo yet: the header shows initials until you add an image to public/.
  photoUrl: undefined,
  stats: [
    { label: 'projects', value: projects.length },
    { label: 'skills', value: 5 },
    { label: 'year', value: '4th' },
  ],
}


export type Profile = {
  name: string,
  headline: string,
  bio: string,
  photoUrl?: string,
  stats: {label: string, value:string | number}[],
}