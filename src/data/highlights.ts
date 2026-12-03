// Highlight circles shown under the profile header.
// Each one is a category about you (Skills, Education, ...).

export const highlights: Highlight[] = [
    { label: 'Skills', emoji: '💻',},
    { label: 'Certificates', emoji: '📜',},
    { label: 'Projects', emoji: '💼',},
    { label: 'Education', emoji: '🎓',}
];

export type Highlight = {
    label: string,
    emoji: string,
}