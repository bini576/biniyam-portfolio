import { useEffect, useMemo, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GitHubExplorer } from './components/GitHubExplorer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioEditorDrawer } from './components/PortfolioEditorDrawer';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { VercelDeployDrawer } from './components/VercelDeployDrawer';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import type { CuratedProject, PortfolioState } from './types/portfolio';

const STORAGE_KEY = 'biniyam_portfolio_state_v1';
const THEME_KEY = 'biniyam_portfolio_theme_v1';

function loadInitialState(): PortfolioState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PORTFOLIO;
    }
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    if (!parsed.profile || !Array.isArray(parsed.projects)) {
      return DEFAULT_PORTFOLIO;
    }
    return {
      profile: { ...DEFAULT_PORTFOLIO.profile, ...parsed.profile },
      projects: parsed.projects,
      experience: Array.isArray(parsed.experience) ? parsed.experience : DEFAULT_PORTFOLIO.experience,
      certifications: Array.isArray(parsed.certifications)
        ? parsed.certifications
        : DEFAULT_PORTFOLIO.certifications,
      skillGroups: Array.isArray(parsed.skillGroups) ? parsed.skillGroups : DEFAULT_PORTFOLIO.skillGroups,
      hiddenRepoNames: Array.isArray(parsed.hiddenRepoNames)
        ? parsed.hiddenRepoNames
        : DEFAULT_PORTFOLIO.hiddenRepoNames,
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

function loadInitialTheme(): 'light' | 'dark' {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioState>(loadInitialState);
  const [theme, setTheme] = useState<'light' | 'dark'>(loadInitialTheme);
  const [selectedProject, setSelectedProject] = useState<CuratedProject | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [vercelOpen, setVercelOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const { repos, userSummary, status, lastSyncedAt, errorMessage, refresh } = useGitHubRepos(
    portfolio.profile.githubUsername
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
    } catch {
      // Ignore storage quota errors
    }
  }, [portfolio]);

  const totalStars = useMemo(
    () => repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
    [repos]
  );

  const liveDemoCount = useMemo(() => {
    const urls = new Set<string>();
    for (const p of portfolio.projects) {
      if (p.liveDemoUrl) {
        urls.add(p.liveDemoUrl);
      }
    }
    return urls.size;
  }, [portfolio.projects]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleReset = () => {
    setPortfolio(DEFAULT_PORTFOLIO);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#E2E8F0]">
      <Navbar brand={portfolio.profile.shortBrand} onOpenEditor={() => setEditorOpen(true)} />

      <main className="flex-1">
        <HeroSection
          profile={portfolio.profile}
          publicRepoCount={userSummary.public_repos || repos.length}
          liveDemoCount={liveDemoCount}
          certificationCount={portfolio.certifications.length}
          totalStars={totalStars}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenResume={() => setResumeOpen(true)}
          onOpenVercelGuide={() => setVercelOpen(true)}
        />

        <ProjectsSection
          projects={portfolio.projects}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <GitHubExplorer
          username={portfolio.profile.githubUsername}
          repos={repos}
          hiddenRepoNames={portfolio.hiddenRepoNames}
          status={status}
          lastSyncedAt={lastSyncedAt}
          errorMessage={errorMessage}
          onRefresh={refresh}
        />

        <ExperienceSection
          experience={portfolio.experience}
          certifications={portfolio.certifications}
          skillGroups={portfolio.skillGroups}
          focusAreas={portfolio.profile.focusAreas}
        />

        <ContactSection profile={portfolio.profile} />
      </main>

      <Footer
        profile={portfolio.profile}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onOpenEditor={() => setEditorOpen(true)}
        onOpenVercelGuide={() => setVercelOpen(true)}
      />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <ResumeModal
        open={resumeOpen}
        portfolio={portfolio}
        onClose={() => setResumeOpen(false)}
      />

      <PortfolioEditorDrawer
        open={editorOpen}
        state={portfolio}
        onClose={() => setEditorOpen(false)}
        onChange={setPortfolio}
        onReset={handleReset}
        onOpenVercelGuide={() => {
          setEditorOpen(false);
          setVercelOpen(true);
        }}
      />

      <VercelDeployDrawer
        open={vercelOpen}
        githubUsername={portfolio.profile.githubUsername}
        onClose={() => setVercelOpen(false)}
      />
    </div>
  );
}
