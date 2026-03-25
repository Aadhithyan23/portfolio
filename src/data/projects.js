export const projects = [
  {
    slug: "ppc-automation-analytics-platform",
    title: "PPC Automation & Analytics Platform",
    summary:
      "Rule-based PPC automation platform with dashboards, execution history, targeting, search term management, and order monitoring.",
    tags: ["React", "JavaScript", "Dashboards", "Automation", "REST APIs"],
    links: { github: "", demo: "" },
    problem:
      "Manual PPC optimizations are time-consuming and inconsistent across campaigns.",
    solution:
      "Built core frontend modules for a rule-based automation platform to standardize actions, improve visibility, and speed up campaign operations.",
    highlights: [
      "Rule automation dashboards with large dataset handling",
      "Advanced filtering, pagination, bulk actions, conditional rendering",
      "Excel bulk upload workflows with validation and user feedback",
      "Integrated real-time campaign performance via REST APIs",
      "Recreated ~60% of common Amazon Seller Central operations internally",
    ],
    stack: ["React", "JavaScript (ES6+)", "HTML", "CSS", "REST APIs"],
  },
  {
    slug: "react-dashboard-application",
    title: "React Dashboard Application",
    summary:
      "Reusable dashboard UI with filters, pagination, and REST API integration using functional components and hooks.",
    tags: ["React", "Hooks", "Pagination", "Filters", "REST APIs"],
    links: { github: "", demo: "" },
    problem:
      "Needed a scalable dashboard layout with reusable components for data listing and interactions.",
    solution:
      "Created reusable components and integrated APIs while keeping UI responsive and maintainable.",
    highlights: [
      "Reusable functional components + hooks",
      "Pagination + filters + API integration",
      "Clean component architecture for scaling",
    ],
    stack: ["React", "JavaScript", "REST APIs"],
  },
  {
    slug: "school-management-system-mern",
    title: "School Management System (MERN)",
    summary:
      "Role-based school management system with CRUD modules, authentication, and responsive UI.",
    tags: ["MERN", "React", "Node.js", "MongoDB", "Auth"],
    links: { github: "", demo: "" },
    problem:
      "A system was needed to manage students, teachers, and admin operations with access control.",
    solution:
      "Built role-based modules with CRUD operations, authentication, and responsive UI.",
    highlights: [
      "Role-based modules (students/teachers/admin)",
      "CRUD operations with authentication",
      "Responsive and cross-browser compatible UI",
      "Form validation and REST API integration",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
  },
];
