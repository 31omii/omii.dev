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
    name: "myPie — Python Coding Agent",
    slug: "mypie",
    period: "python",
    status: "open source",
    summary:
      "A terminal agent that searches a codebase, reads files and explains how the pieces fit together.",
    description:
      "I wanted to know what a coding agent actually does between two messages. So I wrote one in Python.",
    type: "terminal assistant",
    audience: "developers finding their way around a repo",
    features: [
      "Streams the answer as it arrives",
      "Searches files, reads code and checks paths with six tools",
      "Feeds the result of each tool call back to the model",
      "Asks before running a shell command",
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
      "Six metals, a thermal camera and a slightly unusual way to work out what’s on the table.",
    type: "thermal image classifier",
    audience: "researchers working on industrial monitoring",
    features: [
      "Reads sequences of thermal camera frames",
      "Distinguishes iron, aluminium, copper, brass, zinc and lead",
      "Keeps each cooling experiment in one data split",
      "Compares predictions across individual frames and sequences",
    ],
    stack: ["Python", "PyTorch", "CNNs", "Transfer learning"],
    source: repo(
      "Thermal-Metal-Classification-using-Convolutional-Neural-Network",
    ),
  },
  {
    name: "F1 Leaderboard Predictor",
    slug: "f1-leaderboard",
    period: "formula 1",
    status: "simulation",
    summary:
      "A race simulator that predicts the finishing order from historical F1 sessions, tyre wear and pit stops.",
    description:
      "Tyres wear out, the fuel load drops and a pit stop can undo an afternoon of good laps.",
    type: "race simulator",
    audience: "people who love the strategy side of f1",
    features: [
      "Loads historical sessions from FastF1",
      "Models lap times using tyre age, compound and weather",
      "Estimates time lost in the pits",
      "Simulates the finishing order for a selected race",
    ],
    stack: ["Python", "FastF1", "XGBoost", "Streamlit"],
    source: repo("F1-Leaderboard"),
  },
  {
    name: "Q-Learning Path Planner",
    slug: "path-planning",
    period: "reinforcement learning",
    status: "interactive",
    summary:
      "An interactive grid where a reinforcement learning agent learns to navigate around obstacles.",
    description:
      "A tiny grid where you pick the start, the finish and every obstacle in between.",
    type: "q-learning visualizer",
    audience: "anyone curious about reinforcement learning",
    features: [
      "Lets you draw obstacles on a grid",
      "Trains an agent with rewards for its moves",
      "Plots the learned route",
      "Resets the map so you can try a different layout",
    ],
    stack: ["Python", "Streamlit", "NumPy", "Matplotlib"],
    source: repo("Path-Planning"),
  },
];
