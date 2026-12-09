export type Project = {
  name: string;
  description: string;
  url: string;
  repo?: string;
  preview?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

// One line about what you're working on right now. Shown under the intro.
export const now = "Building Gruncle";

export const projects: Project[] = [
  {
    name: "Gruncle",
    description:
      "A grumpy great-uncle code review agent: one comment per PR, real bugs only, and an itemized invoice.",
    url: "https://gruncle.vercel.app",
    repo: "https://github.com/Timileyin-Agbaje/gruncle",
    preview: {
      src: "/img/projects/gruncle-landing.webp",
      alt: "The Gruncle landing page",
      width: 1080,
      height: 667,
    },
  },
];
