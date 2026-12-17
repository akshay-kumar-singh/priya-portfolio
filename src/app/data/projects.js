/* Each project reads as a small case study: the problem, then what was built.
   links.live and links.source stay hidden until they are filled in. */

export const projects = [
  {
    id: "dsa-forge",
    title: "DSA Forge",
    kicker: "AI interview-prep platform",
    problem:
      "Most practice sites hand you the answer the moment you are stuck. DSA Forge gives hints instead, so the thinking stays with you.",
    description:
      "An interview-prep platform with a 26-week daily plan for DSA, system design, and behavioural rounds, an AI coach that nudges instead of solving, a code editor that runs four languages, and AI mock interviews with a written debrief.",
    highlights: [
      "An AI coach (Gemini or Mistral) that gives hints but never the solution code, with replies streamed word by word into the chat.",
      "AI mock interviews for coding, design, and behavioural rounds, scored from 1.0 to 4.0 with a written debrief.",
      "A Monaco code editor that runs JavaScript in the browser and Python, Java, and C++ through the Judge0 API.",
      "The Excalidraw whiteboard is lazy-loaded with next/dynamic, so it downloads only when it is opened.",
      "Progress saves with a two-step debounce — localStorage after 1 second, MongoDB after 6 seconds — and the API refuses empty saves, so a fresh browser never wipes saved work.",
    ],
    stack: ["Next.js", "TypeScript", "React", "MongoDB", "Mongoose", "Gemini", "Mistral", "Monaco Editor", "Excalidraw", "Judge0", "Tailwind CSS"],
    links: {
      live: "", // TODO: deployed demo link
      source: "", // TODO: GitHub repository link
    },
  },
  {
    id: "github-dashboard",
    title: "GitHub Activity Dashboard",
    kicker: "Webhook-driven analytics · MERN",
    problem: "GitHub shows what you did. It does not show how you are trending.",
    description:
      "A dashboard of commits, pull requests, streaks, top repositories, and activity trends, fed by GitHub webhooks instead of polling the GitHub API.",
    highlights: [
      "An Express webhook endpoint receives push and pull-request events as soon as GitHub sends them.",
      "For each push, it fetches commit details from the GitHub REST API to count lines changed, ignores repeat deliveries within 10 seconds, and stores events in MongoDB.",
      "Chart.js activity trends, top repositories, and current and longest contribution streaks computed from GitHub activity data.",
      "A filterable event feed with debounced search, server-side pagination, and skeleton loaders.",
    ],
    stack: ["React.js", "Chart.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "GitHub Webhooks", "GitHub REST API"],
    links: {
      live: "", // TODO: deployed demo link
      source: "", // TODO: GitHub repository link
    },
  },
];
