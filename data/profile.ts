import { projects } from "./projects";
import { sketches } from "./sketches";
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
  location: "Pune, IN",
  timeZone: "Asia/Kolkata",
  intro: "I like figuring out how things",
  trigger: "work",
  roles:
    "Sometimes it’s a robot. Sometimes it’s a decision on the Ferrari pit wall.",
  current: {
    name: "myPie",
    prefix: "Lately I’ve been working on",
    suffix: ", a coding agent that runs in my terminal.",
    period: "personal project",
    href: "/projects/mypie",
    paragraphs: [
      "I wanted to see what happens between asking an agent a question and getting an answer back.",
      "So I built the bit in the middle. myPie can look around a repo, read a file, ask for another one and keep going.",
      "If it wants to run a shell command, it has to ask me first.",
    ],
  } as Story,
  experience: [
    {
      name: "CSIR–IMMT",
      prefix: "I spent the summer at",
      suffix:
        " in Bhubaneswar, trying to tell metals apart by watching them cool.",
      period: "may – jul 2026",
      href: "/projects/thermal-metals",
      paragraphs: [
        "I was a research intern at the Institute of Minerals and Materials Technology.",
        "We had thermal images of six different metals. The question was whether a model could tell them apart by how they cooled.",
        "The tricky bit was keeping almost identical frames out of the test set.",
      ],
    },
  ] as Story[],
  education: {
    name: "RSCOE",
    prefix: "I’m studying automation and robotics at",
    suffix: " in Pune. I graduate in 2027.",
    period: "class of 2027",
    paragraphs: [
      "I’m doing a B.Tech at JSPM’s Rajarshi Shahu College of Engineering, with a minor in computer science.",
      "One project brought both together. I worked on the vision system for a six-legged robot.",
      "Grass, sand, rocks or marsh. Four options, and somehow the ground still finds ways to be confusing.",
    ],
  } as Story | null,
  instagramNote: "",
  instagramLabel: "instagram",
  projectsHeading: "A few things I’ve built.",
  projects,
  sketches,
  featured: ["f1-leaderboard", "path-planning"],
  about: [
    "A while ago I wanted to know how much a single pit stop could change a race. I ended up going through lap times, tyre compounds and weather data.",
    "Mostly, it was a good excuse to watch more Formula 1.",
  ],
  interests:
    "Away from my laptop, I’m usually watching a race or playing cricket.",
  footer: "P.S. I still think Ferrari have a chance.",
  email: "theomiipatil@gmail.com",
  github: "https://github.com/31omii",
  linkedin: "https://www.linkedin.com/in/31sarthak/",
  x: "https://x.com/31omii",
  xLabel: "@31omii",
  instagram: "",
};
