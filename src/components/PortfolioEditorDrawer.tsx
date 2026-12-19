import { Download, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import type { CuratedProject, PortfolioState } from '../types/portfolio';

interface PortfolioEditorDrawerProps {
  open: boolean;
  state: PortfolioState;
  onClose: () => void;
  onChange: (next: PortfolioState) => void;
  onReset: () => void;
  onOpenVercelGuide: () => void;
}

type EditorTab = 'profile' | 'projects' | 'experience' | 'credentials';

const CATEGORIES: CuratedProject['category'][] = [
  'Platform',
  'Machine Learning',
  'Network Security',
  'Cryptography',
  'Awareness',
  'Systems',
];

const INPUT_CLASS =
  'w-full px-3 py-2 text-sm text-slate-900 dark:text-white bg-white dark:bg-[#0B1120] border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]';

export function PortfolioEditorDrawer({
  open,
  state,
  onClose,
  onChange,
  onReset,
  onOpenVercelGuide,
}: PortfolioEditorDrawerProps) {
  const [tab, setTab] = useState<EditorTab>('profile');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2600);
  };

  const updateProfile = <K extends keyof PortfolioState['profile']>(
    key: K,
    value: PortfolioState['profile'][K]
  ) => {
    onChange({
      ...state,
      profile: {
        ...state.profile,
        [key]: value,
      },
    });
  };

  const updateProject = (id: string, patch: Partial<CuratedProject>) => {
    onChange({
      ...state,
      projects: state.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const addProject = () => {
    const newId = `project-${Date.now()}`;
    const newProject: CuratedProject = {
      id: newId,
      repoName: 'new-repository',
      title: 'New Security Project',
      category: 'Platform',
      year: String(new Date().getFullYear()),
      summary: 'Describe the purpose and impact of this project.',
      challenge: 'Outline the security or engineering problem solved.',
      solution: 'Explain the architecture, tools, and methodology used.',
      outcomes: ['Key measurable result or deliverable'],
      techStack: ['Python'],
      repoUrl: `https://github.com/${state.profile.githubUsername}`,
      liveDemoUrl: '',
      featured: false,
    };
    onChange({
      ...state,
      projects: [newProject, ...state.projects],
    });
    setEditingProjectId(newId);
    showNotice('Added new project draft.');
  };

  const deleteProject = (id: string) => {
    onChange({
      ...state,
      projects: state.projects.filter((p) => p.id !== id),
    });
    if (editingProjectId === id) {
      setEditingProjectId(null);
    }
    showNotice('Removed project.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-${state.profile.githubUsername || 'config'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotice('Exported portfolio JSON backup.');
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortfolioState;
        if (parsed.profile && Array.isArray(parsed.projects)) {
          onChange(parsed);
          showNotice('Imported portfolio JSON.');
        } else {
          showNotice('Invalid portfolio JSON format.');
        }
      } catch {
        showNotice('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 dark:bg-black/70 backdrop-blur-[1px] no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Live Portfolio Editor"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-white dark:bg-[#0F172A] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Portfolio Editor</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Updates both the website and your printable Resume / CV automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex items-center justify-center w-9 h-9 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 overflow-x-auto bg-slate-50 dark:bg-[#0B1120]">
          {(['profile', 'projects', 'experience', 'credentials'] as EditorTab[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors whitespace-nowrap cursor-pointer ${
                tab === item
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs border border-slate-200 dark:border-slate-700'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {notice && (
          <div className="px-6 py-2.5 text-xs font-medium text-[#1D4ED8] dark:text-[#93C5FD] bg-blue-50 dark:bg-blue-950/60 border-b border-blue-100 dark:border-blue-900/60">
            {notice}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {tab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={state.profile.name}
                    onChange={(e) => updateProfile('name', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Header Brand</label>
                  <input
                    type="text"
                    value={state.profile.shortBrand}
                    onChange={(e) => updateProfile('shortBrand', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Role Title</label>
                <input
                  type="text"
                  value={state.profile.role}
                  onChange={(e) => updateProfile('role', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={state.profile.headline}
                  onChange={(e) => updateProfile('headline', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Professional Summary</label>
                <textarea
                  rows={4}
                  value={state.profile.summary}
                  onChange={(e) => updateProfile('summary', e.target.value)}
                  className={`${INPUT_CLASS} resize-y`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    GitHub Username (Public Sync)
                  </label>
                  <input
                    type="text"
                    value={state.profile.githubUsername}
                    onChange={(e) => updateProfile('githubUsername', e.target.value)}
                    className={`${INPUT_CLASS} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
                  <input
                    type="text"
                    value={state.profile.location}
                    onChange={(e) => updateProfile('location', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={state.profile.email}
                    onChange={(e) => updateProfile('email', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">LinkedIn URL</label>
                  <input
                    type="url"
                    value={state.profile.linkedinUrl}
                    onChange={(e) => updateProfile('linkedinUrl', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Availability Note</label>
                <input
                  type="text"
                  value={state.profile.availabilityNote}
                  onChange={(e) => updateProfile('availabilityNote', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Editing local portfolio entries only. Your GitHub repos are never altered.
                </p>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Project
                </button>
              </div>

              <div className="space-y-3">
                {state.projects.map((project) => {
                  const isExpanded = editingProjectId === project.id;
                  return (
                    <div key={project.id} className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                      <div className="px-4 py-3 bg-slate-50 dark:bg-[#0B1120] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setEditingProjectId(isExpanded ? null : project.id)}
                          className="text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{project.title}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {project.category} · {project.year} · {project.featured ? 'Featured' : 'Additional'}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProject(project.id)}
                          aria-label={`Delete ${project.title}`}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="p-4 space-y-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A]">
                          <div>
                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Title</label>
                            <input
                              type="text"
                              value={project.title}
                              onChange={(e) => updateProject(project.id, { title: e.target.value })}
                              className={INPUT_CLASS}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
                              <select
                                value={project.category}
                                onChange={(e) =>
                                  updateProject(project.id, {
                                    category: e.target.value as CuratedProject['category'],
                                  })
                                }
                                className={INPUT_CLASS}
                              >
                                {CATEGORIES.map((cat) => (
                                  <option key={cat} value={cat}>
                                    {cat}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Year</label>
                              <input
                                type="text"
                                value={project.year}
                                onChange={(e) => updateProject(project.id, { year: e.target.value })}
                                className={`${INPUT_CLASS} font-mono`}
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Summary</label>
                            <textarea
                              rows={2}
                              value={project.summary}
                              onChange={(e) => updateProject(project.id, { summary: e.target.value })}
                              className={`${INPUT_CLASS} resize-y`}
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Repository URL</label>
                              <input
                                type="url"
                                value={project.repoUrl}
                                onChange={(e) => updateProject(project.id, { repoUrl: e.target.value })}
                                className={INPUT_CLASS}
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Live Demo URL</label>
                              <input
                                type="url"
                                value={project.liveDemoUrl || ''}
                                onChange={(e) =>
                                  updateProject(project.id, { liveDemoUrl: e.target.value || undefined })
                                }
                                placeholder="https://..."
                                className={INPUT_CLASS}
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                              Tech Stack (comma-separated)
                            </label>
                            <input
                              type="text"
                              value={project.techStack.join(', ')}
                              onChange={(e) =>
                                updateProject(project.id, {
                                  techStack: e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean),
                                })
                              }
                              className={INPUT_CLASS}
                            />
                          </div>

                          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={project.featured}
                              onChange={(e) => updateProject(project.id, { featured: e.target.checked })}
                              className="rounded border-slate-300 dark:border-slate-600 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                            />
                            Show in Featured Projects grid
                          </label>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'experience' && (
            <div className="space-y-4">
              {state.experience.map((item) => (
                <div key={item.id} className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Title</label>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          onChange({
                            ...state,
                            experience: state.experience.map((ex) =>
                              ex.id === item.id ? { ...ex, title: e.target.value } : ex
                            ),
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Period</label>
                      <input
                        type="text"
                        value={item.period}
                        onChange={(e) =>
                          onChange({
                            ...state,
                            experience: state.experience.map((ex) =>
                              ex.id === item.id ? { ...ex, period: e.target.value } : ex
                            ),
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Organization</label>
                    <input
                      type="text"
                      value={item.organization}
                      onChange={(e) =>
                        onChange({
                          ...state,
                          experience: state.experience.map((ex) =>
                            ex.id === item.id ? { ...ex, organization: e.target.value } : ex
                          ),
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Summary</label>
                    <textarea
                      rows={2}
                      value={item.summary}
                      onChange={(e) =>
                        onChange({
                          ...state,
                          experience: state.experience.map((ex) =>
                            ex.id === item.id ? { ...ex, summary: e.target.value } : ex
                          ),
                        })
                      }
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'credentials' && (
            <div className="space-y-4">
              {state.certifications.map((cert) => (
                <div key={cert.id} className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Certification Title
                    </label>
                    <input
                      type="text"
                      value={cert.title}
                      onChange={(e) =>
                        onChange({
                          ...state,
                          certifications: state.certifications.map((c) =>
                            c.id === cert.id ? { ...c, title: e.target.value } : c
                          ),
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Issuer</label>
                      <input
                        type="text"
                        value={cert.issuer}
                        onChange={(e) =>
                          onChange({
                            ...state,
                            certifications: state.certifications.map((c) =>
                              c.id === cert.id ? { ...c, issuer: e.target.value } : c
                            ),
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Year</label>
                      <input
                        type="text"
                        value={cert.year}
                        onChange={(e) =>
                          onChange({
                            ...state,
                            certifications: state.certifications.map((c) =>
                              c.id === cert.id ? { ...c, year: e.target.value } : c
                            ),
                          })
                        }
                        className={`${INPUT_CLASS} font-mono`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={onOpenVercelGuide}
              className="ml-auto px-3 py-2 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              Vercel Deploy Guide
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            {confirmReset ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-700 dark:text-slate-300">Reset all edits to GitHub defaults?</span>
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                    setEditingProjectId(null);
                    showNotice('Restored verified bini576 defaults.');
                  }}
                  className="font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset to Defaults
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 text-xs font-medium text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
