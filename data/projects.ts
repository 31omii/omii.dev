export type Project = {
  slug: string;
  name: string;
  status: string;
  summary: string;
  description: string;
  type: string;
  audience: string;
  features: string[];
  stack: string[];
  live?: string;
  source?: string;
  badge?: boolean;
  period: string;
};

const repo = (name: string) => "https://github.com/31omii/" + name;
export const projects: Project[] = [
  {
    name: "Cloud Agent",
    slug: "cloud-agent",
    period: "python",
    status: "in progress",
    summary:
      "A background coding agent that edits repos, runs tests and opens draft PRs inside isolated Docker sandboxes.",
    description:
      "An asynchronous coding agent runner designed to execute repository tasks in isolated Docker sandboxes, stream live execution events and gate every write to GitHub behind explicit approval.",
    type: "background coding agent",
    audience: "developers delegating repository tasks",
    features: [
      "Clones, edits, tests and opens draft PRs inside ephemeral Docker sandboxes",
      "FastAPI backend with live event streaming and persistent SQLite session state",
      "Explicit approval gates before pushing branches or creating PRs on GitHub",
      "Embedded Python LSP integration for symbol resolution and diagnostics instead of blind grep",
    ],
    stack: ["Python", "FastAPI", "Docker", "SQLite", "Python LSP"],
    source: repo("cloud-agent"),
  },
  {
    name: "myPie — Python Coding Agent",
    slug: "mypie",
    period: "python",
    status: "completed",
    summary:
      "A terminal agent that searches a codebase, reads files and explains how the pieces fit together.",
    description:
      "A from-scratch Python agent loop built to inspect what actually happens between a prompt and a patch — streaming responses, structured tool execution and explicit shell confirmation.",
    type: "terminal assistant",
    audience: "developers finding their way around a repo",
    features: [
      "Streams model output incrementally in the terminal",
      "Navigates repos with six scoped tools for file search, reads and path checks",
      "Closes the tool-call loop by feeding structured execution results back to the model",
      "Gates shell command execution behind interactive user approval",
    ],
    stack: ["Python", "Anthropic", "OpenAI-compatible APIs", "OpenRouter"],
    source: repo("myPie"),
  },
  {
    name: "Thermal Metal Classification",
    slug: "thermal-metals",
    period: "summer 2026",
    status: "research",
    summary:
      "A convolutional neural network that identifies six metals from thermal images as they cool.",
    description:
      "A PyTorch CNN pipeline that classifies six metals from thermal cooling sequences, using experiment-level splits to eliminate frame leakage across train and evaluation sets.",
    type: "thermal image classifier",
    audience: "researchers working on industrial monitoring",
    features: [
      "Processes sequences of thermal camera frames captured during cooling",
      "Classifies iron, aluminium, copper, brass, zinc and lead",
      "Partitions data by cooling experiment to prevent near-duplicate frame leakage",
      "Benchmarks single-frame predictions against sequence-level inference",
    ],
    stack: ["Python", "PyTorch", "CNNs", "Transfer learning"],
    source: repo(
      "Thermal-Metal-Classification-using-Convolutional-Neural-Network",
    ),
  },
  {
    name: "Terrain Classification",
    slug: "terrain-classification",
    period: "robotics",
    status: "completed",
    summary:
      "The vision system for an autonomous six-legged hexapod robot classifying grass, sand, rocks and marsh on the fly.",
    description:
      "The real-time vision classifier for an autonomous six-legged hexapod robot — fine-tuned in PyTorch to distinguish grass, sand, rocks and marsh with Grad-CAM interpretability.",
    type: "terrain vision system",
    audience: "robotics engineers working on autonomous navigation",
    features: [
      "Classifies grass, sand, rocks and marsh in real time for hexapod navigation",
      "Fine-tuned MobileNetV3-Large and ResNet18 backbones in PyTorch",
      "Tuned to keep inference latency low for onboard decision loops",
      "Generates Grad-CAM saliency overlays to verify spatial focus and catch failure modes",
    ],
    stack: ["Python", "PyTorch", "MobileNetV3-Large", "ResNet18", "Grad-CAM"],
    source: repo("terrain-classif"),
  },
];
