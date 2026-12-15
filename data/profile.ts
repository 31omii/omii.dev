import { projects } from "./projects";
import { sketches, photos } from "./sketches";
export type Story = {
  name: string;
  period: string;
  prefix: string;
  suffix: string;
  href?: string;
  paragraphs: string[];
};
export const profile = {
  name: "Sarthak Jogdand",
  age: "" as string | number,
  description:
    "Sarthak Jogdand, a robotics student in Pune. Computer vision, coding agents, a little Formula 1 and some sketches.",
  intro: "i like figuring out how things",
  trigger: "work",
  roles:
    "robots, language models, and whatever ferrari are doing with their pit stops.",
  current: {
    name: "myPie",
    prefix: "working on",
    suffix: "— a coding agent for my terminal.",
    period: "personal project",
    href: "/projects/mypie",
    paragraphs: [
      "i wanted to see what happens between asking an agent a question and getting an answer back.",
      "so i built the bit in the middle. myPie can look around a repo, read a file, ask for another one and keep going.",
      "if it wants to run a shell command, it has to ask me first.",
    ],
  } as Story,
  experience: [
    {
      name: "CSIR–IMMT",
      prefix: "spent the summer at",
      suffix: "in bhubaneswar, watching metal cool down.",
      period: "may – jul 2026",
      href: "/projects/thermal-metals",
      paragraphs: [
        "i was a research intern at the institute of minerals and materials technology.",
        "we had thermal images of six different metals. the question was whether a model could tell them apart by how they cooled.",
        "the tricky bit was keeping almost identical frames out of the test set.",
      ],
    },
  ] as Story[],
  education: {
    name: "RSCOE",
    prefix: "studying automation & robotics at",
    suffix: "in pune. class of ’27.",
    period: "class of 2027",
    paragraphs: [
      "i’m doing a b.tech in automation and robotics at jspm’s rajarshi shahu college of engineering, with a minor in computer science.",
      "one project brought both together. i worked on the vision system for a six-legged robot.",
      "grass, sand, rocks or marsh. four options, and somehow the ground still finds ways to be confusing.",
    ],
  } as Story | null,
  sketchIntro: "i draw too. here are a few of my",
  sketchOutro: "of naruto, jujutsu kaisen and whatever ends up in the margins.",
  instagramNote: "",
  instagramLabel: "instagram",
  projectsIntro: "other projects include",
  projectsHeading: "some things i wanted to understand, so i built them.",
  projects,
  sketches,
  featured: ["f1-leaderboard", "path-planning"],
  about: [
    "i wanted to see how much a pit stop changes a race. that meant going through lap times, tyre compounds and weather data. a fairly good excuse to watch more f1.",
    "sometimes i open my notes looking for a formula and find gojo instead.",
  ],
  interests: "also into cricket and f1.",
  footer: "p.s. yes, i still think ferrari have a chance.",
  email: "theomiipatil@gmail.com",
  github: "https://github.com/31omii",
  linkedin: "https://www.linkedin.com/in/31sarthak/",
  x: "https://x.com/31omii",
  xLabel: "@31omii",
  instagram: "",
  photos,
};
