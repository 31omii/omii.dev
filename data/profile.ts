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
    "Sarthak Jogdand — building coding agents, computer vision pipelines and robotic systems. Open to robotics & AI engineering roles.",
  intro: "mostly running on",
  triggers: [
    {
      label: "curiosity",
      text: "how coding agents, neural nets, vision models, LLMs work under the hood?",
    },
    {
      label: "dopamine",
      text: "cricket/football · sketching/reading",
    },
  ],
  current: {
    name: "BARC",
    prefix: "intern at",
    suffix: ", building a robotic wheelchair.",
    period: "mumbai · present",
    paragraphs: [
      "Interning at Bhabha Atomic Research Centre in Mumbai.",
      "Designing and developing proof-of-concept hardware for an indigenous robotic wheelchair system.",
    ],
  } as Story,
  experience: [
    {
      name: "CSIR-IMMT",
      prefix: "prev at",
      suffix: ", classifying metals with CNNs.",
      period: "may - jul 2026",
      href: "/projects/thermal-metals",
      paragraphs: [
        "Research intern at IMMT, Bhubaneswar.",
        "Trained CNNs on thermal cooling sequences for six metals, keeping near-duplicate frames out of the test split.",
      ],
    },
  ] as Story[],
  shorts: [
    {
      name: "myPie",
      prefix: "built",
      suffix: " a command line coding agent",
      period: "completed",
      href: "/projects/mypie",
      paragraphs: [
        "A Python terminal coding agent built from scratch: streaming CLI, six tools, multi-provider support.",
        "Reads and edits repos freely; shell commands still ask first.",
      ],
    },
    
    {
      name: "cloud-agent",
      prefix: "and building",
      suffix: ".",
      period: "in progress",
      href: "/projects/cloud-agent",
      paragraphs: [
        "Background coding agent that edits repos, runs tests and opens draft PRs inside isolated Docker sandboxes.",
        "FastAPI, SQLite, live event streaming, Python LSP and approval gates before touching GitHub.",
      ],
    },
  ] as Story[],
  education: null as Story | null,
  instagramNote: "",
  instagramLabel: "instagram",
  projectsHeading: "Some things I wanted to understand, so I built them.",
  projects,
  sketches,
  footer: "p.s. this should get me a job",
  email: "theomiipatil@gmail.com",
  github: "https://github.com/31omii",
  linkedin: "https://www.linkedin.com/in/31sarthak/",
  x: "https://x.com/31omii",
  instagram: "",
};
