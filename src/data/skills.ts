export interface SkillItem {
  name: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  number: string;
  category: string;
  label: string;
  summary: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    number: "01",
    category: "Languages",
    label: "01 — LANGUAGES",
    summary: "Programming and query languages for algorithms, data structures, and application development.",
    skills: [
      {
        name: "Python",
        description: "Primary language for backend services, data analytics, and machine learning workflows",
      },
      {
        name: "Java",
        description: "Object-oriented programming, data structures, and algorithmic problem solving",
      },
      {
        name: "JavaScript",
        description: "Client-side scripting and interactive web development",
      },
      {
        name: "TypeScript",
        description: "Static typing and structured frontend logic",
      },
      {
        name: "SQL",
        description: "Relational data querying, schema operations, and database filtering",
      },
    ],
  },
  {
    id: "web-technologies",
    number: "02",
    category: "Web & Frontend",
    label: "02 — WEB & FRONTEND",
    summary: "Semantic markup, styling standards, and responsive interfaces for modern web applications.",
    skills: [
      {
        name: "HTML5",
        description: "Semantic document structure, accessibility standards, and modern web elements",
      },
      {
        name: "CSS3",
        description: "Responsive layouts, Flexbox, CSS Grid, custom properties, and UI transitions",
      },
      {
        name: "Responsive Design",
        description: "Mobile-first layouts, adaptive viewports, and consistent cross-device rendering",
      },
      {
        name: "REST Client Integration",
        description: "Connecting user interfaces to backend APIs with asynchronous data handling",
      },
    ],
  },
  {
    id: "backend-apis",
    number: "03",
    category: "Backend & APIs",
    label: "03 — BACKEND & APIS",
    summary: "Python server frameworks and structured API endpoints for reliable backend services.",
    skills: [
      {
        name: "Flask",
        description: "Lightweight Python web framework for microservices and backend application logic",
      },
      {
        name: "FastAPI",
        description: "High-performance asynchronous Python framework for building RESTful APIs",
      },
      {
        name: "REST APIs",
        description: "Structured HTTP endpoint design, request routing, validation, and JSON communication",
      },
    ],
  },
  {
    id: "databases",
    number: "04",
    category: "Databases",
    label: "04 — DATABASES",
    summary: "Relational, document, and embedded datastores for structured querying and data persistence.",
    skills: [
      {
        name: "MySQL",
        description: "Relational database management, table schemas, and structured querying",
      },
      {
        name: "PostgreSQL",
        description: "Advanced relational database management and data integrity",
      },
      {
        name: "MongoDB",
        description: "Document-oriented database for flexible JSON collections",
      },
      {
        name: "SQLite",
        description: "Serverless file-based relational database for development and testing",
      },
    ],
  },
  {
    id: "data-analytics-ml",
    number: "05",
    category: "Data Analytics & ML",
    label: "05 — DATA ANALYTICS & ML",
    summary: "Data wrangling, statistical analysis, predictive modeling, and deep learning algorithms.",
    skills: [
      {
        name: "Pandas",
        description: "DataFrame manipulation, tabular transformations, and dataset aggregation",
      },
      {
        name: "NumPy",
        description: "Numerical computing with Python and multi-dimensional array operations",
      },
      {
        name: "Matplotlib",
        description: "Programmatic 2D data visualization and analytical chart generation",
      },
      {
        name: "Seaborn",
        description: "Statistical data visualization and multivariate distribution plotting",
      },
      {
        name: "Scikit-learn",
        description: "Supervised and unsupervised machine learning algorithms and predictive modeling",
      },
      {
        name: "TensorFlow",
        description: "Framework for building and training neural network architectures",
      },
      {
        name: "Machine Learning",
        description: "Predictive modeling, regression, classification, and statistical learning",
      },
      {
        name: "Deep Learning",
        description: "Multi-layer neural network representations and training pipelines",
      },
      {
        name: "EDA",
        description: "Exploratory data analysis for identifying distributions, patterns, and anomalies",
      },
      {
        name: "Data Cleaning",
        description: "Handling missing values, deduplication, schema normalization, and outlier treatment",
      },
      {
        name: "Statistical Analysis",
        description: "Descriptive statistics, hypothesis testing, and quantitative metric analysis",
      },
      {
        name: "Data Visualization",
        description: "Communicating quantitative analytical findings and trends through clear visuals",
      },
    ],
  },
  {
    id: "tools",
    number: "06",
    category: "Tools",
    label: "06 — TOOLS",
    summary: "Development environments, version control systems, and container runtimes.",
    skills: [
      {
        name: "Git",
        description: "Distributed version control, branching, and commit management",
      },
      {
        name: "GitHub",
        description: "Remote code repository hosting, collaboration, and code reviews",
      },
      {
        name: "VS Code",
        description: "Source code editing, debugging workflows, and extension management",
      },
      {
        name: "Docker",
        description: "Container runtime for consistent development and execution environments",
      },
      {
        name: "Jupyter Notebook",
        description: "Interactive computing environment for analytical exploration and experimentation",
      },
    ],
  },
  {
    id: "core-cs",
    number: "07",
    category: "Core CS",
    label: "07 — CORE CS",
    summary: "Foundational computer science theory, systems architecture, and engineering principles.",
    skills: [
      {
        name: "Data Structures & Algorithms",
        description: "Arrays, lists, trees, graphs, sorting, searching, and complexity analysis (300+ problems solved across online platforms)",
      },
      {
        name: "OOP",
        description: "Object-oriented principles: encapsulation, abstraction, inheritance, and polymorphism",
      },
      {
        name: "DBMS",
        description: "Database management system architecture, transactions, and normalization",
      },
      {
        name: "Operating Systems",
        description: "Process management, CPU scheduling, memory management, and file systems",
      },
      {
        name: "Computer Networks",
        description: "OSI and TCP/IP stack, routing protocols, and network architecture (NPTEL Certified)",
      },
    ],
  },
];

export const allVerifiedSkillNames = skillCategories.flatMap((cat) =>
  cat.skills.map((s) => s.name)
);
