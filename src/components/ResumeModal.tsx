import { Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import type { PortfolioState } from '../types/portfolio';

interface ResumeModalProps {
  open: boolean;
  portfolio: PortfolioState;
  onClose: () => void;
}

export function ResumeModal({ open, portfolio, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const { profile, experience, projects, skillGroups, certifications } = portfolio;
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/75 backdrop-blur-[2px] p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800 no-print">
          <div>
            <h2 id="resume-modal-title" className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Printable Resume / CV
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Synced live with your Portfolio Editor — prints cleanly as A4 or Letter PDF.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              Print / Save as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="inline-flex items-center justify-center w-9 h-9 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-8 flex justify-center">
          <article
            id="printable-resume-sheet"
            className="w-full max-w-[820px] bg-white text-slate-900 border border-slate-200 shadow-sm rounded-lg p-8 sm:p-10 space-y-6"
          >
            <header className="border-b border-slate-900 pb-4">
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {profile.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-[#1D4ED8]">{profile.role}</p>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                {profile.location} · {profile.email} · github.com/{profile.githubUsername} ·{' '}
                {profile.linkedinUrl.replace(/^https?:\/\//, '')}
              </p>
            </header>

            <section>
              <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Profile
              </h2>
              <p className="text-[13px] leading-relaxed text-slate-700">{profile.summary}</p>
            </section>

            <section>
              <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Experience &amp; Education
              </h2>
              <div className="space-y-4">
                {experience.map((item) => (
                  <div key={item.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-slate-900">
                        {item.title} — <span className="font-normal text-slate-700">{item.organization}</span>
                      </h3>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {item.period} · {item.location}
                      </span>
                    </div>
                    <ul className="mt-1.5 space-y-1 text-[12.5px] leading-relaxed text-slate-700 list-disc pl-5">
                      {item.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Selected Security Projects
              </h2>
              <div className="space-y-3">
                {featuredProjects.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-[13.5px] font-semibold text-slate-900">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[11.5px] text-slate-500">
                        {project.techStack.join(' · ')}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-slate-700">
                      {project.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
              <div>
                <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Technical Skills
                </h2>
                <div className="space-y-1.5 text-[12.5px] text-slate-700">
                  {skillGroups.map((group) => (
                    <p key={group.id}>
                      <span className="font-semibold text-slate-900">{group.label}:</span>{' '}
                      {group.items.join(', ')}
                    </p>
                  ))}
                  <p>
                    <span className="font-semibold text-slate-900">Languages:</span> {profile.languages}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Certifications &amp; Training
                </h2>
                <ul className="space-y-1.5 text-[12.5px] text-slate-700">
                  {certifications.map((cert) => (
                    <li key={cert.id}>
                      <span className="font-semibold text-slate-900">{cert.title}</span> — {cert.issuer} ({cert.year})
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
