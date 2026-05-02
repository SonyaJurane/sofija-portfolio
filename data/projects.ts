export interface Project {
  slug: string;
  title: string;
  type: string;
  dateRange: string;
  description: string;
  coverImage?: string;
}

export const projects: Project[] = [
  {
    slug: "strava-vs-adidas",
    title: "Strava vs Adidas Running",
    type: "Thesis Project",
    dateRange: "May–Sep 2024",
    description:
      "A comparative UX analysis of two leading running apps, culminating in actionable design recommendations.",
  },
  {
    slug: "internship-project",
    title: "Internship Project",
    type: "UX Design",
    dateRange: "[DATE PLACEHOLDER]",
    description: "[PLACEHOLDER — brief project description to be added]",
  },
  {
    slug: "ux-challenge",
    title: "UX Design Challenge",
    type: "Won 1st Place",
    dateRange: "[DATE PLACEHOLDER]",
    description: "[PLACEHOLDER — brief project description to be added]",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
