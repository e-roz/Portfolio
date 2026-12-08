// Highlight circles shown under the profile header.
// Each circle either opens a popup with content, or links somewhere else.

export const highlights: Highlight[] = [
    {
        label: 'About me',
        emoji: '🙋',
        kind: 'popup',
        sections: [
           { type: 'text', text: "Hi! I'm Jean Zyril Reyes, a BSIT student who loves building web apps. I'm learning React and TypeScript by building this portfolio, and I'm a big fan of coding with AI agents. I'm looking for an OJT where I can learn from a real team. Outside of code, I love going to the gym and I love cats. 🐱" },
        ],
    },
    {
        label: 'Skills',
        emoji: '🛠️',
        kind: 'popup',
        sections: [
            { type: 'list', heading: 'What I can work with', items: ['(to be written by you)'] },
        ],
    },
    {
        label: 'Journey',
        emoji: '🌱',
        kind: 'popup',
        sections: [
            {
                type: 'timeline',
                heading: 'How this portfolio grew',
                entries: [
                    { date: 'Dec 2, 2026', title: 'Started the project', note: 'Set up Vite, React and TypeScript.' },
                    { date: 'Dec 3, 2026', title: 'Profile header and highlights', note: 'First components, with typed data.' },
                    { date: 'Dec 5, 2026', title: 'Projects grid', note: 'Each project became a post tile.' },
                    { date: 'Dec 7, 2026', title: 'Project popup and first deploy', note: 'Learned state and effects, then published on Vercel.' },
                ],
            },
        ],
    },
    {
        label: 'OJT',
        emoji: '🗓️',
        kind: 'popup',
        sections: [
            { type: 'list', heading: 'Availability', items: ['(to be written by you)'] },
        ],
    },
    {
        label: 'Contact',
        emoji: '📬',
        kind: 'popup',
        sections: [
            { type: 'links', heading: 'Find me here', links: [] },
        ],
    },
];

// A highlight is a circle (label + emoji) that is EITHER a link OR a popup.
// The "kind" field tells TypeScript which one it is.
export type Highlight = {
    label: string
    emoji: string
} & (
    | { kind: 'link'; href: string }
    | { kind: 'popup'; sections: Section[] }
)

// Just the popup kind: "take Highlight, keep only the ones whose kind is 'popup'".
// Components that open popups use this, so they can safely read "sections".
export type PopupHighlight = Extract<Highlight, { kind: 'popup' }>

// One block of content inside a popup. The "type" field picks the shape.
export type Section =
    | { type: 'text'; heading?: string; text: string }
    | { type: 'list'; heading?: string; items: string[] }
    | { type: 'links'; heading?: string; links: { label: string; url: string }[] }
    | { type: 'timeline'; heading?: string; entries: TimelineEntry[] }

export type TimelineEntry = {
    date: string
    title: string
    note?: string
}
