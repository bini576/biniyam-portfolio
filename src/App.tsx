import { useEffect, useMemo, useState } from 'react';
import { CertificateModal } from './components/CertificateModal';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GitHubExplorer } from './components/GitHubExplorer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import type { CertificationItem, CuratedProject } from './types/portfolio';

const THEME_KEY = 'biniyam_portfolio_theme_v1';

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
  const portfolio = DEFAULT_PORTFOLIO;
  const [theme, setTheme] = useState<'light' | 'dark'>(loadInitialTheme);
  const [selectedProject, setSelectedProject] = useState<CuratedProject | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);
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

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#E2E8F0]">
      <Navbar brand={portfolio.profile.shortBrand} />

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
          onSelectCertificate={(certificate) => setSelectedCertificate(certificate)}
        />

        <ContactSection profile={portfolio.profile} />
      </main>

      <Footer
        profile={portfolio.profile}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      <ResumeModal
        open={resumeOpen}
        portfolio={portfolio}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
