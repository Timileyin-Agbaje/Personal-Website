export type Project = {
  name: string;
  description: string;
  url: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    name: "Gruncle",
    description:
      "A grumpy great-uncle code review agent: one comment per PR, real bugs only, and an itemized invoice.",
    url: "https://gruncle.vercel.app",
    repo: "https://github.com/Timileyin-Agbaje/gruncle",
  },
];
