export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  problemStatement?: string;
  dataset?: string;
  keyInsights?: string[];
  results?: string;
  technologies: string[];
  category: "analysis" | "visualization" | "machine-learning" | "engineering" | "other";
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  name: string;
  category:
    | "programming-languages"
    | "data-analysis"
    | "data-visualization"
    | "databases"
    | "machine-learning"
    | "tools-workflow"
    | "data-business-concepts"
    | "project-technologies"
    | "soft-skills";
  proficiency: number;
  icon?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string[];
  technologies: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}