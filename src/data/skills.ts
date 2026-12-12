import type { Skill } from "@/types";

export const skills: Skill[] = [
  // Programming Languages
  { name: "Python", category: "programming-languages", proficiency: 0 },
  { name: "SQL", category: "programming-languages", proficiency: 0 },
  { name: "R (Basics)", category: "programming-languages", proficiency: 0 },

  // Data Analysis
  { name: "Pandas", category: "data-analysis", proficiency: 0 },
  { name: "NumPy", category: "data-analysis", proficiency: 0 },
  { name: "Data Cleaning", category: "data-analysis", proficiency: 0 },
  { name: "Data Wrangling", category: "data-analysis", proficiency: 0 },
  { name: "Exploratory Data Analysis (EDA)", category: "data-analysis", proficiency: 0 },

  // Data Visualization
  { name: "Power BI", category: "data-visualization", proficiency: 0 },
  { name: "Tableau", category: "data-visualization", proficiency: 0 },
  { name: "Matplotlib", category: "data-visualization", proficiency: 0 },
  { name: "Seaborn", category: "data-visualization", proficiency: 0 },
  { name: "Microsoft Excel", category: "data-visualization", proficiency: 0 },
  { name: "Pivot Tables", category: "data-visualization", proficiency: 0 },

  // Databases
  { name: "MySQL", category: "databases", proficiency: 0 },
  { name: "PostgreSQL", category: "databases", proficiency: 0 },
  { name: "SQL Server", category: "databases", proficiency: 0 },

  // Machine Learning
  { name: "Scikit-learn", category: "machine-learning", proficiency: 0 },
  { name: "Regression", category: "machine-learning", proficiency: 0 },
  { name: "Classification", category: "machine-learning", proficiency: 0 },
  { name: "Feature Engineering", category: "machine-learning", proficiency: 0 },
  { name: "Model Evaluation", category: "machine-learning", proficiency: 0 },

  // Tools & Workflow
  { name: "Jupyter Notebook", category: "tools-workflow", proficiency: 0 },
  { name: "Google Colab", category: "tools-workflow", proficiency: 0 },
  { name: "Git", category: "tools-workflow", proficiency: 0 },
  { name: "GitHub", category: "tools-workflow", proficiency: 0 },

  // Data & Business Concepts
  { name: "Data Preprocessing", category: "data-business-concepts", proficiency: 0 },
  { name: "ETL", category: "data-business-concepts", proficiency: 0 },
  { name: "Business Intelligence", category: "data-business-concepts", proficiency: 0 },
  { name: "KPI Analysis", category: "data-business-concepts", proficiency: 0 },
  { name: "Data Storytelling", category: "data-business-concepts", proficiency: 0 },
  { name: "Predictive Analytics", category: "data-business-concepts", proficiency: 0 },

  // Project Technologies
  { name: "TensorFlow / Keras", category: "project-technologies", proficiency: 0 },
  { name: "BiGRU", category: "project-technologies", proficiency: 0 },
  { name: "FastAPI", category: "project-technologies", proficiency: 0 },
  { name: "HTML", category: "project-technologies", proficiency: 0 },
  { name: "CSS", category: "project-technologies", proficiency: 0 },
  { name: "JavaScript", category: "project-technologies", proficiency: 0 },

  // Soft Skills
  { name: "Problem Solving", category: "soft-skills", proficiency: 0 },
  { name: "Critical Thinking", category: "soft-skills", proficiency: 0 },
  { name: "Communication", category: "soft-skills", proficiency: 0 },
  { name: "Teamwork", category: "soft-skills", proficiency: 0 },
  { name: "Adaptability", category: "soft-skills", proficiency: 0 },
];

export const skillCategories = [
  {
    key: "programming-languages",
    label: "PROGRAMMING LANGUAGES",
    description: "Core languages for data analysis, engineering, and application development.",
  },
  {
    key: "data-analysis",
    label: "DATA ANALYSIS",
    description: "Libraries and techniques for data manipulation, exploration, and preparation.",
  },
  {
    key: "data-visualization",
    label: "DATA VISUALIZATION",
    description: "Tools and libraries for creating interactive dashboards and visual storytelling.",
  },
  {
    key: "databases",
    label: "DATABASES",
    description: "Relational database systems and querying for analytical workloads.",
  },
  {
    key: "machine-learning",
    label: "MACHINE LEARNING",
    description: "Frameworks and techniques for building and evaluating predictive models.",
  },
  {
    key: "tools-workflow",
    label: "TOOLS & WORKFLOW",
    description: "Development environments, version control, and analytical workflows.",
  },
  {
    key: "data-business-concepts",
    label: "DATA & BUSINESS CONCEPTS",
    description: "Analytical methodologies and business-facing data practices.",
  },
  {
    key: "project-technologies",
    label: "PROJECT TECHNOLOGIES",
    description: "Technologies used in deployed projects and applications.",
  },
  {
    key: "soft-skills",
    label: "SOFT SKILLS",
    description: "Professional competencies for effective collaboration and problem-solving.",
  },
] as const;