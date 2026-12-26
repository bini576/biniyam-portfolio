import { ArrowUpRight, Lock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { getProjectEnrichment } from '../data/projectDetails';
import type { CuratedProject } from '../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectsSectionProps {
  projects: CuratedProject[];
  onSelectProject: (project: CuratedProject) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') {
      return projects;
    }
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const featured = filtered.filter((p) => p.featured);
  const additional = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] no-print">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-10 space-y-6">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Selected Projects
            </h2>
            <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Practical software and cybersecurity engineering work spanning deployed security platforms, private marketplace architecture, ML intrusion detection, network segmentation, and applied cryptography. Select any project for architecture diagrams, previews, and technical details.
            </p>
          </div>

          <div className="overflow-x-auto pb-1">
            <div
              className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg whitespace-nowrap"
              role="tablist"
              aria-label="Filter projects by discipline"
            >
              {categories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      active
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {featured.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featured.map((project, index) => {
              const isSpotlight = index === 0 && featured.length > 1 && featured.length % 2 === 1;
              const enrichment = getProjectEnrichment(project);
              return (
                <article
                  key={project.id}
                  className={`group border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-[#0B1120] hover:border-slate-300 dark:hover:border-slate-700 transition-colors ${
                    isSpotlight ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12 items-stretch' : 'flex flex-col'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className={`block w-full overflow-hidden bg-slate-50 dark:bg-slate-900 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] ${
                      isSpotlight ? 'md:col-span-6 aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/3]'
                    }`}
                    aria-label={`Open case study for ${project.title}`}
                  >
                    {project.imageUrl ? (
                      <ImageWithFallback
                        src={project.imageUrl}
                        alt={project.imageAlt || project.title}
                        title={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-4">
                        <div className="w-full pointer-events-none">
                          <ArchitectureDiagram type={enrichment.architectureType} title={project.title} />
                        </div>
                      </div>
                    )}
                  </button>

                  <div className={`flex flex-col flex-1 p-6 ${isSpotlight ? 'md:col-span-6 md:p-8 justify-between' : ''}`}>
                    <div className="flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                      {project.isPrivate && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                            <Lock className="w-3 h-3" />
                            Private Source
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="mt-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                    >
                      <h3 className={`font-display font-semibold tracking-tight text-slate-900 dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors ${isSpotlight ? 'text-2xl' : 'text-xl'}`}>
                        {project.title}
                      </h3>
                    </button>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                    {project.summary}
                  </p>

                  <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                    {project.techStack.join(' · ')}
                  </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-sm font-medium text-slate-900 dark:text-white hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Open Case Study
                    </button>

                    <div className="flex items-center gap-4 text-sm font-medium shrink-0">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#1E40AF] dark:hover:text-blue-300 transition-colors whitespace-nowrap"
                        >
                          Live Demo
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.isPrivate ? (
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs font-medium whitespace-nowrap">
                          <Lock className="w-3.5 h-3.5" />
                          Private Repo
                        </span>
                      ) : (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
                        >
                          Code
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        )}

        {additional.length > 0 && (
          <div className={featured.length > 0 ? 'mt-14' : ''}>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-5">
              Additional Engineering Work
            </h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {additional.map((project) => (
                <div
                  key={project.id}
                  className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.techStack.slice(0, 3).join(', ')}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="mt-1 text-left cursor-pointer"
                    >
                      <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors">
                        {project.title}
                      </h4>
                    </button>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-5 text-sm font-medium shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      Case Study
                    </button>
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#1E40AF] dark:hover:text-blue-300 whitespace-nowrap"
                      >
                        Demo
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
                    >
                      Source
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="py-12 text-center border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
            <p className="text-sm text-slate-600 dark:text-slate-400">No projects match this filter.</p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-3 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
