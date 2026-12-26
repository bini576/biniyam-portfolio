import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Lock,
  Monitor,
  RefreshCw,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { getProjectEnrichment } from '../data/projectDetails';
import type { CuratedProject } from '../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectModalProps {
  project: CuratedProject | null;
  onClose: () => void;
}

type ModalTab = 'overview' | 'preview' | 'run';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [iframeKey, setIframeKey] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    setActiveTab('overview');
    setCopiedId(null);
    setIframeLoaded(false);
    setPreviewViewport('desktop');
  }, [project?.id]);

  useEffect(() => {
    if (!project) {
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
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const enrichment = getProjectEnrichment(project);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const tabs: { id: ModalTab; label: string }[] = [
    { id: 'overview', label: 'Overview & Architecture' },
    { id: 'preview', label: 'Live Preview' },
    { id: 'run', label: 'Run Locally' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/75 backdrop-blur-[2px] p-3 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between gap-4 px-6 py-4">
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
              <span>{project.category}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span className="font-mono">{project.repoName}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center justify-center w-9 h-9 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-6 pb-3 flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Case study sections">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-7 flex-1">
          {activeTab === 'overview' && (
            <>
              {project.imageUrl && (
                <div className="aspect-[21/9] w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <ImageWithFallback
                    src={project.imageUrl}
                    alt={project.imageAlt || project.title}
                    title={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div>
                <h2
                  id="case-study-title"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Stack: {project.techStack.join(' · ')}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-200 dark:border-slate-800">
                {enrichment.scopeMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-sm font-medium text-slate-900 dark:text-white tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Problem &amp; Context
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Engineering Approach
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.solution}
                  </p>
                </div>
              </div>

              {project.contributionNote && (
                <div className="rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4">
                  <h3 className="font-display text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">
                    {project.isPrivate ? 'Privacy & Repository Status' : 'Contribution & Scope Note'}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.contributionNote}
                  </p>
                </div>
              )}

              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  System Architecture
                </h3>
                <ArchitectureDiagram type={enrichment.architectureType} title={project.title} />
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Methodology &amp; Implementation Steps
                </h3>
                <ol className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  {enrichment.methodology.map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-slate-400 dark:text-slate-500 mt-0.5 tabular-nums shrink-0">
                        0{index + 1}.
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {enrichment.deploymentNotes && (
                <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-5">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      {enrichment.deploymentNotes.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {enrichment.deploymentNotes.summary}
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                          <th className="py-2.5 px-3.5 font-medium">Layer</th>
                          <th className="py-2.5 px-3.5 font-medium">Service</th>
                          <th className="py-2.5 px-3.5 font-medium">Configuration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                        {enrichment.deploymentNotes.tiers.map((tier) => (
                          <tr key={tier.layer}>
                            <td className="py-2.5 px-3.5 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                              {tier.layer}
                            </td>
                            <td className="py-2.5 px-3.5 font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA] whitespace-nowrap">
                              {tier.provider}
                            </td>
                            <td className="py-2.5 px-3.5 leading-relaxed">
                              {tier.detail}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <h4 className="font-display text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                        Production Hardening
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        {enrichment.deploymentNotes.hardening.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-mono text-[#1D4ED8] dark:text-[#60A5FA] shrink-0">—</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4">
                      <h4 className="font-display text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">
                        Free-Tier Trade-Off
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {enrichment.deploymentNotes.tradeOff}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {project.outcomes.length > 0 && (
                <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    Key Deliverables
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {project.outcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA] mt-0.5 tabular-nums shrink-0">
                          —
                        </span>
                        <span className="leading-relaxed">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {activeTab === 'preview' && (
            <div className="space-y-4">
              {project.liveDemoUrl && enrichment.embeddable ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate max-w-md">
                      {project.liveDemoUrl}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md">
                        <button
                          type="button"
                          onClick={() => setPreviewViewport('desktop')}
                          aria-label="Desktop preview width"
                          className={`p-1.5 rounded cursor-pointer ${
                            previewViewport === 'desktop'
                              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          <Monitor className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewViewport('mobile')}
                          aria-label="Mobile preview width"
                          className={`p-1.5 rounded cursor-pointer ${
                            previewViewport === 'mobile'
                              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setIframeLoaded(false);
                          setIframeKey((k) => k + 1);
                        }}
                        aria-label="Reload preview"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Reload
                      </button>
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md"
                      >
                        Full Tab
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="w-full flex justify-center bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-3 overflow-hidden">
                    <div
                      className={`relative bg-white rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 transition-all duration-200 ${
                        previewViewport === 'mobile' ? 'w-[375px] max-w-full' : 'w-full'
                      } h-[460px]`}
                    >
                      {!iframeLoaded && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 text-slate-500 text-sm">
                          Loading interactive demo preview...
                        </div>
                      )}
                      <iframe
                        key={iframeKey}
                        src={project.liveDemoUrl}
                        title={`Live interactive demo of ${project.title}`}
                        sandbox="allow-scripts allow-same-origin allow-forms"
                        referrerPolicy="no-referrer"
                        onLoad={() => setIframeLoaded(true)}
                        className="w-full h-full border-0"
                      />
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Preview is rendered directly from your public GitHub Pages deployment. If your browser blocks embedded content, use the Full Tab button above.
                  </p>
                </>
              ) : (
                <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-center space-y-4">
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Open Live Application Externally
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    {enrichment.embedNote ||
                      'This demo host restricts embedded previews. Open it directly in a new tab for the complete interactive experience.'}
                  </p>
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                    >
                      Launch Live Demo
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'run' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Prerequisites
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {enrichment.prerequisites.join(' · ')}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Verified Quick-Start Commands
                </h3>
                {enrichment.cliCommands.map((item, idx) => {
                  const id = `cmd-${idx}`;
                  return (
                    <div
                      key={id}
                      className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-900"
                    >
                      <div className="px-4 py-2.5 flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                          <Terminal className="w-3.5 h-3.5 text-slate-400" />
                          {item.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(id, item.command)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md cursor-pointer"
                        >
                          {copiedId === id ? (
                            <Check className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          {copiedId === id ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="p-4 text-xs sm:text-[13px] font-mono text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
                        {item.command}
                      </pre>
                      {item.note && (
                        <p className="px-4 pb-3 text-xs text-slate-500 dark:text-slate-400">{item.note}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
              >
                Open Live Demo
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project.isPrivate ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg whitespace-nowrap">
                  <Lock className="w-4 h-4" />
                  Private Repository
                </span>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
                >
                  Request Walkthrough
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
              >
                View Repository on GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
