import { Maximize2 } from 'lucide-react';
import type { CertificationItem, ExperienceItem, SkillGroup } from '../types/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  skillGroups: SkillGroup[];
  focusAreas: string[];
  onSelectCertificate: (certificate: CertificationItem) => void;
}

export function ExperienceSection({
  experience,
  certifications,
  skillGroups,
  focusAreas,
  onSelectCertificate,
}: ExperienceSectionProps) {
  return (
    <section id="experience" className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] no-print">
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-20">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Experience &amp; Education
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            Hands-on campus infrastructure and security internship experience supported by formal academic training in cybersecurity.
          </p>

          <div className="mt-10 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {experience.map((item) => (
              <div
                key={item.id}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6"
              >
                <div className="md:col-span-4 space-y-1">
                  <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                    {item.kind === 'experience' ? 'Professional Experience' : 'Education'}
                  </p>
                  <p className="font-mono text-sm text-slate-700 dark:text-slate-300 tabular-nums">{item.period}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.location}</p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-400">{item.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.summary}</p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                      {item.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="font-mono text-xs text-slate-400 dark:text-slate-500 mt-0.5 tabular-nums shrink-0">
                            0{idx + 1}.
                          </span>
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.focusTags.length > 0 && (
                    <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
                      {item.focusTags.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Core Capabilities
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Key areas of security engineering, analysis, and software delivery across recent projects and coursework.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              {focusAreas.map((area, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500 mt-0.5 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="leading-relaxed">{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Technical Skills
            </h2>
            <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {skillGroups.map((group) => (
                <div
                  key={group.id}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                >
                  <h3 className="sm:col-span-4 text-sm font-medium text-slate-900 dark:text-white">
                    {group.label}
                  </h3>
                  <p className="sm:col-span-8 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div id="credentials" className="scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Certifications &amp; Simulations
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                Verified certificates from industry job simulations and accredited training programs. Select any credential to inspect the full certificate.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
              {certifications.length} verified certificates
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="group flex flex-col border border-slate-200 dark:border-slate-800 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120] overflow-hidden hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                {cert.imageUrl && (
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    aria-label={`Inspect ${cert.title} certificate`}
                    className="relative block w-full aspect-[4/3] bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-2 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
                  >
                    <ImageWithFallback
                      src={cert.imageUrl}
                      alt={cert.imageAlt || cert.title}
                      title={cert.title}
                      className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                <div className="flex flex-col flex-1 p-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span>{cert.issuer}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="font-mono tabular-nums">{cert.issuedDate || cert.year}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    className="mt-1.5 text-left cursor-pointer"
                  >
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors leading-snug">
                      {cert.title}
                    </h3>
                  </button>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                    {cert.summary}
                  </p>
                  {cert.skills.length > 0 && (
                    <p className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                      {cert.skills.join(' · ')}
                    </p>
                  )}

                  {cert.imageUrl && (
                    <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert)}
                        className="inline-flex items-center gap-1.5 font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        View Certificate
                      </button>
                      {cert.credentialId && (
                        <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 truncate max-w-[140px]" title={cert.credentialId}>
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
