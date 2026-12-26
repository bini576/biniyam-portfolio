export type ArchitectureType =
  | 'antcrowd'
  | 'cargolink'
  | 'ai-ids'
  | 'campus-network'
  | 'cryptography'
  | 'phishing'
  | 'key-logger'
  | 'soldier-system'
  | 'ye-bet-lij'
  | 'generic';

export interface ScopeMetric {
  label: string;
  value: string;
}

export interface CliCommand {
  label: string;
  command: string;
  note?: string;
}

export interface CloudDeploymentTier {
  layer: string;
  provider: string;
  detail: string;
}

export interface DeploymentNotes {
  title: string;
  summary: string;
  tiers: CloudDeploymentTier[];
  hardening: string[];
  tradeOff: string;
}

export interface ProjectEnrichment {
  architectureType: ArchitectureType;
  scopeMetrics: ScopeMetric[];
  methodology: string[];
  prerequisites: string[];
  cliCommands: CliCommand[];
  hygieneNotes: string[];
  readmeTemplate: string;
  embeddable: boolean;
  embedNote?: string;
  deploymentNotes?: DeploymentNotes;
}

export interface ProfileData {
  name: string;
  shortBrand: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  educationShort: string;
  languages: string;
  email: string;
  githubUsername: string;
  linkedinUrl: string;
  instagramUrl?: string;
  telegramUrl?: string;
  facebookUrl?: string;
  whatsappUrl?: string;
  portfolioUrl: string;
  availabilityNote: string;
  focusAreas: string[];
}

export interface CuratedProject {
  id: string;
  repoName: string;
  title: string;
  category:
    | 'Platform'
    | 'Mobile Security'
    | 'Machine Learning'
    | 'Network Security'
    | 'Cryptography'
    | 'Awareness'
    | 'Systems';
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  techStack: string[];
  repoUrl: string;
  liveDemoUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
  featured: boolean;
  isPrivate?: boolean;
  contributionNote?: string;
}

export interface ExperienceItem {
  id: string;
  kind: 'experience' | 'education';
  title: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  focusTags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  issuedDate?: string;
  credentialId?: string;
  summary: string;
  skills: string[];
  imageUrl?: string;
  imageAlt?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  pushed_at: string;
  created_at: string;
  has_pages: boolean;
  topics?: string[];
  private?: boolean;
  languages?: Record<string, number>;
}

export interface PortfolioState {
  profile: ProfileData;
  projects: CuratedProject[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  skillGroups: SkillGroup[];
  hiddenRepoNames: string[];
}

export type SyncStatus = 'idle' | 'loading' | 'live' | 'fallback' | 'error';
