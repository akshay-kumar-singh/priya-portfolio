/* Everything personal on the site lives in src/app/data — edit the words here, not in the
   components. A link left as "" is hidden on the page until it is filled in. */

export const site = {
  name: "Priya Sah",
  initials: "PS",
  role: "Software Engineer",
  location: "Bengaluru, India",
  email: "ipriyasah17@gmail.com",
  linkedin: "https://www.linkedin.com/in/priya-sah-38b0a33a9/",
  github: "", // TODO: GitHub profile link, e.g. "https://github.com/<username>"
  resume: "/Priya_Sah_Resume.pdf",
  // Placeholder illustration. To use a real photo, put it in public/images/ and change this path.
  photo: "/images/avatar.jpg",
  tagline: "I build fast, friendly web apps with",
  taglineAccent: "React & Next.js",
  description:
    "Priya Sah, Software Engineer in Bengaluru, building fast, responsive web apps with React.js, Next.js, and TypeScript.",
  summary:
    "Software Engineer at Inversa Technosoft, building production web applications for client platforms in fintech, e-commerce, and e-learning, after a software engineering internship at Paywize, a fintech company. I build responsive React.js, Next.js, and TypeScript interfaces — server-rendered pages, reusable components, and cached server state — with a focus on fast page loads and reliable API integration.",
  stats: [
    { value: "1+ yr", label: "Building production web apps" },
    { value: "40%", label: "Faster initial page load" },
    { value: "60%", label: "Fewer search API calls" },
    { value: "3", label: "Industries: fintech, e-commerce, e-learning" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a software engineer in Bengaluru who enjoys the part of the web people actually touch — the screens. I started as a software engineering intern at Paywize, building React dashboards for a payments platform, and now build client web apps at Inversa Technosoft across fintech, e-commerce, and e-learning.",
    "Most of my work is about making interfaces feel quick and dependable: loading only the code a page needs, caching server data so the same request is not sent twice, and building components once so every screen stays consistent.",
    "Outside work I build my own projects to learn things properly — an AI interview-prep platform, and a GitHub activity dashboard fed by webhooks.",
  ],
  facts: [
    { label: "Currently", value: "Software Engineer, Inversa Technosoft" },
    { label: "Experience", value: "1+ year on production web apps" },
    { label: "Education", value: "BCA, VVIT · CGPA 8.12" },
    { label: "Based in", value: "Bengaluru, India" },
  ],
  focus: [
    {
      icon: "bolt",
      title: "Performance",
      text: "Route-level code splitting, lazy-loaded images, and memoized tables, so pages load fast and stay smooth.",
    },
    {
      icon: "data",
      title: "Data fetching",
      text: "TanStack React Query caching, debounced search, and server-side pagination, so screens send fewer requests.",
    },
    {
      icon: "blocks",
      title: "Reusable UI",
      text: "Shared component libraries — tables, filters, modals, and badges — that keep every screen consistent.",
    },
    {
      icon: "devices",
      title: "Responsive design",
      text: "Mobile-first layouts in Tailwind CSS that work cleanly on phone, tablet, and desktop.",
    },
  ],
};

export const skills = [
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "Chart.js", "Framer Motion", "HTML5", "CSS3"],
  },
  { title: "State & Data", items: ["Redux", "TanStack React Query", "Context API"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Webhooks", "GitHub REST API"] },
  { title: "Databases", items: ["MongoDB", "Mongoose"] },
  { title: "AI & Integrations", items: ["LLM APIs (Gemini, Mistral)", "Judge0 API", "Monaco Editor", "Excalidraw"] },
  { title: "Tools", items: ["Git/GitHub", "Postman", "Chrome DevTools", "Vercel", "Render"] },
];

export const education = [
  {
    degree: "BCA — Bachelor of Computer Applications",
    school: "Vidya Vihar Institute of Technology (VVIT)",
    years: "2022 – 2025",
    score: "CGPA 8.12",
  },
  {
    degree: "Class XII (Science)",
    school: "Purnia College, Purnia",
    years: "2020 – 2022",
  },
];
