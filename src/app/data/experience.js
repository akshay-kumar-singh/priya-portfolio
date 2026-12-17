export const experiences = [
  {
    id: "inversa",
    current: true,
    position: "Software Engineer",
    company: "Inversa Technosoft",
    context: "IT services · Client platforms in fintech, e-commerce, and e-learning",
    duration: "Apr 2026 – Present",
    type: "Full-time",
    highlights: [
      "Build and ship production React.js and Next.js frontends for client platforms in fintech, e-commerce, and e-learning.",
      "Improved initial load time by 40% via route-level code splitting, lazy-loaded images, and paginated listing pages.",
      "Cut duplicate API requests by 35% by moving server state to TanStack React Query with shared query keys and caching.",
      "Reduced search API calls by 60% with a reusable debounce hook on search boxes and filters across listing pages.",
      "Built server-rendered product pages in Next.js for an e-commerce store and bill-payment screens for a fintech platform.",
      "Built responsive, mobile-first layouts in Tailwind CSS — listing grids, detail pages, and forms — for phone, tablet, and desktop.",
    ],
    stack: ["React.js", "Next.js", "JavaScript (ES6+)", "Tailwind CSS", "TanStack React Query", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    id: "paywize",
    position: "Software Engineer Intern",
    company: "Paywize",
    context: "Fintech · Payments platform",
    duration: "Oct 2025 – Jan 2026",
    type: "Internship",
    highlights: [
      "Built production React frontends for the Collections, Connected Banking, and Payouts modules of a fintech payments platform, with role-based admin and merchant portals.",
      "Improved report page load time by 30% by lazy-loading report routes and memoizing large tables with useMemo and React.memo.",
      "Built a shared React component library — data tables, filters, date pickers, drawers, modals, action menus, and status badges — reused across modules for a consistent UI.",
      "Built audit-log and activity-log screens with debounced search, filters, and server-side pagination for large logs.",
      "Built the reporting UI — filterable dashboards with Chart.js visualizations and PDF/Excel export for bank, ledger, and GST statements.",
    ],
    stack: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Redux", "TanStack React Query", "Chart.js", "REST APIs"],
  },
];

/* The results behind the numbers above, written so each one is easy to explain. */
export const impact = [
  {
    value: "40%",
    label: "Faster initial load",
    where: "Inversa Technosoft",
    how: "Split the bundle by route so each page loads only its own code, lazy-loaded images, and paginated long listing pages.",
  },
  {
    value: "35%",
    label: "Fewer duplicate API requests",
    where: "Inversa Technosoft",
    how: "Moved server state to TanStack React Query with shared query keys and caching, so screens reuse data instead of fetching it again.",
  },
  {
    value: "60%",
    label: "Fewer search API calls",
    where: "Inversa Technosoft",
    how: "A reusable debounce hook waits until the user stops typing before it searches — used on every search box and filter.",
  },
  {
    value: "30%",
    label: "Faster report pages",
    where: "Paywize",
    how: "Lazy-loaded the report routes and memoized large tables with useMemo and React.memo, so they do not re-render on every change.",
  },
];
