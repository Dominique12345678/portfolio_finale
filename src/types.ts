export interface Project {
  id: string;
  title: string;
  category: 'web' | 'nocode' | 'automation' | 'powerbi';
  description: string;
  image?: string;
  technologies: string[];
  difficulty: string;
  solution: string;
  github?: string;
  demo?: string;
  featured: boolean;
  embedUrl?: string;
  longDescription?: string;
  steps?: string[];
  impacts?: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image?: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  period: string;
  details?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
