import { ArrowDownRight, ArrowUpRight, FileText, Moon, Sun } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/defaultPortfolio';
import type { ProfileData } from '../types/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  profile: ProfileData;
  publicRepoCount: number;
  liveDemoCount: number;
  certificationCount: number;
  totalStars: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenVercelGuide: () => void;
}

export function HeroSection({
  profile,
  publicRepoCount,
  liveDemoCount,
  certificationCount,
  totalStars,
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenVercelGuide,
}: HeroSectionProps) {
  const metrics = [
    { label: 'Public Repositories', value: String(publicRepoCount), note: `github.com/${profile.githubUsername}` },
    { label: 'Live Project Demos', value: String(liveDemoCount), note: 'GitHub Pages & Streamlit' },
    { label: 'Industry Credentials', value: String(certificationCount), note: 'Forage & BDiT programs' },
    { label: 'GitHub Stars', value: String(totalStars), note: 'Across public repositories' },
  ];

  return (
    <section id="top" className="max-w-6xl mx-auto px-6 pt-12 pb-16 lg:pt-20 lg:pb-20 no-print">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between py-1">
          <div>
            <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] mb-4">
              {profile.role} · {profile.location}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.12] max-w-2xl">
              {profile.headline}
            </h1>
            <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-slate-600 dark:text-slate-300 max-w-xl">
              {profile.summary}
            </p>
          </div>

          <div className="mt-9">
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1120]"
              >
                View Selected Work
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-900 dark:text-slate-100 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                Resume / CV
              </button>
              <button
                type="button"
                onClick={onOpenVercelGuide}
                className="inline-flex items-center gap-1 py-2 px-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] underline underline-offset-4 decoration-slate-300 dark:decoration-slate-700 hover:decoration-[#1D4ED8] dark:hover:decoration-[#60A5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Deploy to Vercel
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {profile.educationShort} <span aria-hidden="true">·</span> {profile.languages}
              </p>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A]">
            <ImageWithFallback
              src={HERO_IMAGE_URL}
              alt="Minimalist concrete and cobalt glass architectural studio representing structured security engineering"
              title="Security Engineering"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {metrics.map((item) => (
          <div key={item.label}>
            <p className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-slate-900 dark:text-white tabular-nums">
              {item.value}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">{item.label}</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
