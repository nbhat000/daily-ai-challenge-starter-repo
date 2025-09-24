export interface Day {
    id: number;
    slug: string;
    title?: string | null;
    description?: string;
    unlocked: boolean;
    difficulty?: "Beginner" | "Intermediate" | "Advanced";
}

export const days: Day[] = [
    {
        id: 1,
        slug: "day-01",
        title: "Habit Coach",
        description: "Build a simple habit tracking app with AI-powered coaching",
        unlocked: true,
        difficulty: "Beginner"
    },
    {
        id: 2,
        slug: "day-02",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Beginner"
    },
    {
        id: 3,
        slug: "day-03",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Beginner"
    },
    {
        id: 4,
        slug: "day-04",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Beginner"
    },
    {
        id: 5,
        slug: "day-05",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Beginner"
    },
    {
        id: 6,
        slug: "day-06",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Intermediate"
    },
    {
        id: 7,
        slug: "day-07",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Intermediate"
    },
    {
        id: 8,
        slug: "day-08",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Intermediate"
    },
    {
        id: 9,
        slug: "day-09",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Intermediate"
    },
    {
        id: 10,
        slug: "day-10",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Intermediate"
    },
    {
        id: 11,
        slug: "day-11",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Intermediate"
    },
    {
        id: 12,
        slug: "day-12",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Intermediate"
    },
    {
        id: 13,
        slug: "day-13",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Intermediate"
    },
    {
        id: 14,
        slug: "day-14",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Intermediate"
    },
    {
        id: 15,
        slug: "day-15",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 16,
        slug: "day-16",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 17,
        slug: "day-17",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 18,
        slug: "day-18",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 19,
        slug: "day-19",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 20,
        slug: "day-20",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 21,
        slug: "day-21",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 22,
        slug: "day-22",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 23,
        slug: "day-23",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 24,
        slug: "day-24",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 25,
        slug: "day-25",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 26,
        slug: "day-26",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 27,
        slug: "day-27",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 28,
        slug: "day-28",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 29,
        slug: "day-29",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    },
    {
        id: 30,
        slug: "day-30",
        title: null,
        description: "Coming soon...",
        unlocked: false,
        difficulty: "Advanced"
    }
];

export const getDayBySlug = (slug: string): Day | undefined => {
    return days.find(day => day.slug === slug);
};

export const getUnlockedDays = (): Day[] => {
    return days.filter(day => day.unlocked);
};

export const getProgress = (): { unlocked: number; total: number } => {
    const unlocked = days.filter(day => day.unlocked).length;
    return { unlocked, total: days.length };
};
