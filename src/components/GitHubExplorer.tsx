import { ArrowUpRight, GitFork, RefreshCw, Search, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { GitHubRepo, SyncStatus } from '../types/portfolio';

interface GitHubExplorerProps {
  username: string;
  repos: GitHubRepo[];
  hiddenRepoNames: string[];
  status: SyncStatus;
  lastSyncedAt: string | null;
  errorMessage: string | null;
  onRefresh: () => void;
}

type SortOption = 'updated' | 'stars' | 'name';

const LANG_COLORS: Record<string, string> = {
  JavaScript: 'bg-amber-400 dark:bg-amber-400',
  TypeScript: 'bg-[#2563EB] dark:bg-blue-500',
  Go: 'bg-cyan-600 dark:bg-cyan-400',
  Python: 'bg-emerald-600 dark:bg-emerald-400',
  Kotlin: 'bg-violet-600 dark:bg-violet-400',
  Java: 'bg-orange-600 dark:bg-orange-400',
  'C++': 'bg-rose-600 dark:bg-rose-400',
  CSS: 'bg-indigo-500 dark:bg-indigo-400',
  HTML: 'bg-orange-400 dark:bg-orange-300',
  Dockerfile: 'bg-sky-500 dark:bg-sky-400',
  Shell: 'bg-teal-600 dark:bg-teal-400',
  'Jupyter Notebook': 'bg-amber-600 dark:bg-amber-500',
  PLpgSQL: 'bg-blue-700 dark:bg-blue-300',
  PHP: 'bg-purple-500 dark:bg-purple-400',
  Other: 'bg-slate-400 dark:bg-slate-600',
};

const IGNORED_CHART_LANGS = new Set(['Mako', 'Makefile']);

const CLEAN_TITLES: Record<string, string> = {
  'ye-bet-lij': 'Ye bet lij (የ ቤት ልጅ)',
  'Secure-compuse-network-design': 'Secure Campus Network Design',
  'phishing-awaireness-project': 'Phishing Awareness Project',
  'AI-based-intrusion-detection-System': 'AI-Based Intrusion Detection System',
};

function getRepoLanguages(repo: GitHubRepo): string[] {
  if (repo.languages && Object.keys(repo.languages).length > 0) {
    return Object.entries(repo.languages)
      .sort((a, b) => b[1] - a[1])
      .map(([lang]) => lang);
  }
  if (repo.language) {
    return [repo.language];
  }
  return [];
}

export function GitHubExplorer({
  username,
  repos,
  hiddenRepoNames,
  status,
  lastSyncedAt,
  errorMessage,
  onRefresh,
}: GitHubExplorerProps) {
  const [query, setQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('updated');
  const [showUtilityRepos, setShowUtilityRepos] = useState(false);

  const visibleBase = useMemo(() => {
    const hiddenSet = new Set(hiddenRepoNames.map((n) => n.toLowerCase()));
    return repos.filter((repo) => showUtilityRepos || !hiddenSet.has(repo.name.toLowerCase()));
  }, [repos, hiddenRepoNames, showUtilityRepos]);

  const languageBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      const langs = getRepoLanguages(r).filter((l) => !IGNORED_CHART_LANGS.has(l));
      if (langs.length === 0) {
        counts.set('Other', (counts.get('Other') || 0) + 1);
      } else {
        for (const lang of langs) {
          counts.set(lang, (counts.get(lang) || 0) + 1);
        }
      }
    }
    const totalMentions = Array.from(counts.values()).reduce((sum, n) => sum + n, 0) || 1;
    return Array.from(counts.entries())
      .map(([language, count]) => ({
        language,
        count,
        pct: Math.round((count / totalMentions) * 100),
      }))
      .sort((a, b) => b.count - a.count || a.language.localeCompare(b.language));
  }, [repos]);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of visibleBase) {
      const langs = getRepoLanguages(r).filter((l) => !IGNORED_CHART_LANGS.has(l));
      if (langs.length === 0) {
        counts.set('Other', (counts.get('Other') || 0) + 1);
      } else {
        for (const lang of langs) {
          counts.set(lang, (counts.get(lang) || 0) + 1);
        }
      }
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([lang]) => lang);
    return ['All', ...sorted];
  }, [visibleBase]);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleBase
      .filter((repo) => {
        const repoLangs = getRepoLanguages(repo);
        const matchLangs = repoLangs.length > 0 ? repoLangs : ['Other'];
        if (selectedLanguage !== 'All' && !matchLangs.includes(selectedLanguage)) {
          return false;
        }
        if (!q) {
          return true;
        }
        const cleanTitle = CLEAN_TITLES[repo.name] || '';
        return (
          repo.name.toLowerCase().includes(q) ||
          cleanTitle.toLowerCase().includes(q) ||
          (repo.description || '').toLowerCase().includes(q) ||
          matchLangs.some((l) => l.toLowerCase().includes(q)) ||
          (repo.topics || []).some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === 'stars') {
          return b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name);
        }
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      });
  }, [visibleBase, query, selectedLanguage, sortBy]);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) {
      return '—';
    }
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <section id="repositories" className="border-t border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1120] no-print">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Public GitHub Repositories
            </h2>
            <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Synced strictly from public repositories at{' '}
              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] dark:text-[#60A5FA] hover:underline font-medium"
              >
                github.com/{username}
              </a>
              . Private repositories are never accessed or displayed.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {lastSyncedAt && (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums whitespace-nowrap">
                {status === 'live' ? `Synced ${lastSyncedAt}` : 'Snapshot view'}
              </span>
            )}
            <button
              type="button"
              onClick={onRefresh}
              disabled={status === 'loading'}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${status === 'loading' ? 'animate-spin' : ''}`} />
              Refresh GitHub
            </button>
          </div>
        </div>

        {errorMessage && (
          <p className="mb-5 text-xs text-slate-500 dark:text-slate-400">
            Showing verified public repository snapshot (live GitHub refresh is temporarily rate-limited).
          </p>
        )}

        <div className="mb-8 p-5 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Languages Used Across Public Repositories
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Includes every language detected inside multi-language repositories such as AntCrowd (Go, Python, TypeScript, JavaScript, Dockerfile). Click any language to filter.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
              {repos.length} repositories indexed
            </span>
          </div>

          <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-100 dark:bg-slate-800" aria-hidden="true">
            {languageBreakdown.map((item) => (
              <div
                key={item.language}
                style={{ width: `${Math.max(item.pct, 2)}%` }}
                className={`${LANG_COLORS[item.language] || LANG_COLORS.Other} first:rounded-l-full last:rounded-r-full`}
                title={`${item.language}: ${item.count} ${item.count === 1 ? 'repository' : 'repositories'}`}
              />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            {languageBreakdown.map((item) => {
              const active = selectedLanguage === item.language;
              return (
                <button
                  key={item.language}
                  type="button"
                  onClick={() => setSelectedLanguage((prev) => (prev === item.language ? 'All' : item.language))}
                  className={`inline-flex items-center gap-2 rounded-md px-1.5 py-0.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-xs shrink-0 ${LANG_COLORS[item.language] || LANG_COLORS.Other}`}
                    aria-hidden="true"
                  />
                  <span>{item.language}</span>
                  <span className="font-mono text-slate-400 dark:text-slate-500 tabular-nums">{item.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search repositories or languages..."
                aria-label="Search public GitHub repositories"
                className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-white bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent placeholder:text-slate-400"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort repositories"
              className="px-3 py-2 text-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] cursor-pointer"
            >
              <option value="updated">Sort: Recently Updated</option>
              <option value="stars">Sort: Most Starred</option>
              <option value="name">Sort: Name (A–Z)</option>
            </select>

            <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer select-none whitespace-nowrap ml-auto sm:ml-2">
              <input
                type="checkbox"
                checked={showUtilityRepos}
                onChange={(e) => setShowUtilityRepos(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600 text-[#1D4ED8] focus:ring-[#1D4ED8]"
              />
              Show profile &amp; site repos
            </label>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-slate-200/60 dark:bg-slate-800/80 rounded-lg overflow-x-auto"
            role="tablist"
            aria-label="Filter repositories by language"
          >
            {languages.map((lang) => {
              const active = selectedLanguage === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {filteredRepos.length > 0 ? (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredRepos.map((repo) => {
                const displayName = CLEAN_TITLES[repo.name] || repo.name;
                const allLangs = getRepoLanguages(repo);
                const visibleLangs = allLangs.slice(0, 4);
                const extraCount = allLangs.length - visibleLangs.length;
                return (
                  <div
                    key={repo.id}
                    className="p-5 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display text-base font-semibold text-slate-900 dark:text-white hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors truncate"
                        >
                          {displayName}
                        </a>
                        {displayName !== repo.name && (
                          <span className="font-mono text-xs text-slate-400 dark:text-slate-500 truncate">
                            {repo.name}
                          </span>
                        )}
                        <span
                          className="text-xs text-slate-500 dark:text-slate-400"
                          title={allLangs.length > 0 ? `Languages: ${allLangs.join(', ')}` : undefined}
                        >
                          {visibleLangs.length > 0
                            ? `${visibleLangs.join(' · ')}${extraCount > 0 ? ` · +${extraCount}` : ''}`
                            : 'Documentation / Topology'}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                        {repo.description || 'Public repository on GitHub.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums" title="Stars">
                        <Star className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums" title="Forks">
                        <GitFork className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        {repo.forks_count}
                      </span>
                      <span className="font-mono tabular-nums whitespace-nowrap">
                        Updated {formatDate(repo.pushed_at)}
                      </span>

                      <div className="flex items-center gap-3.5 text-sm font-medium">
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#1E40AF] dark:hover:text-blue-300 whitespace-nowrap"
                          >
                            Live
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
                        >
                          GitHub
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 px-6 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">No public repositories match your current search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedLanguage('All');
                }}
                className="mt-3 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
