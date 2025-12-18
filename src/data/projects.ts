export interface Project {
    id: number;
    title: string;
    category: string;
    description: string;
    imageUrl: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Neon Nights",
        category: "Commercial",
        description: "A high-energy commercial for a leading sports brand, focusing on urban nightlife and movement.",
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070",
    },
    {
        id: 2,
        title: "Ethereal Echoes",
        category: "Music Video",
        description: "Visual identity for the new single 'Echoes'. Shot on 16mm film to capture the raw emotion.",
        imageUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=2070",
    },
    {
        id: 3,
        title: "Urban Isolation",
        category: "Short Film",
        description: "An award-winning short film exploring themes of loneliness in a crowded city.",
        imageUrl: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&q=80&w=2000",
    },
    {
        id: 4,
        title: "Boundless",
        category: "Documentary",
        description: "Following the journey of extreme athletes across the Alps.",
        imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=2074",
    },
];
