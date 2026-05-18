export type ProjectCategory = 
  | 'Infrastructure' | 'Creative' | 'Productivity' | 'Experiential' | 'Business' | 'Niche';

export type ProjectStatus = 
  | 'Active' | 'In Development' | 'Paused' | 'Monetized' | 'Archived';

export type HealthStatus = 'green' | 'amber' | 'red';

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  status: ProjectStatus;
  health: HealthStatus;
  mrr?: number;
  users?: number;
  agentCallsToday?: number;
  lastUpdated: string;
  githubUrl?: string;
  launchUrl?: string;
  synergies: string[];
  tags: string[];
  lastAgentInsight?: string;
}
