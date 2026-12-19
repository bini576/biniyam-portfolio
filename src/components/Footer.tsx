import type { ProfileData } from '../types/portfolio';

interface FooterProps {
  profile: ProfileData;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenEditor: () => void;
  onOpenVercelGuide: () => void;
}

export function Footer({
  profile,
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenEditor,
  onOpenVercelGuide,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] no-print">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <p>
          <span className="font-mono tabular-nums">© {year}</span> {profile.name}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={`https://github.com/${profile.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            Resume / CV
          </button>
          <button
            type="button"
            onClick={onOpenEditor}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            Edit Portfolio
          </button>
          <button
            type="button"
            onClick={onOpenVercelGuide}
            className="hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
          >
            Vercel Guide
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </div>
    </footer>
  );
}
