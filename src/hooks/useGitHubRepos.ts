import { useCallback, useEffect, useState } from 'react';
import { FALLBACK_PUBLIC_REPOS, FALLBACK_REPO_LANGUAGES, KNOWN_DEMO_URLS } from '../data/defaultPortfolio';
import type { GitHubRepo, SyncStatus } from '../types/portfolio';

interface GitHubUserSummary {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
}

const DEFAULT_USER_SUMMARY: GitHubUserSummary = {
  public_repos: 13,
  followers: 3,
  following: 4,
  avatar_url: '',
};

const CACHE_KEY_PREFIX = 'biniyam_portfolio_gh_cache_v2_';
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes to stay well within GitHub unauthenticated rate limits

interface CachedPayload {
  timestamp: number;
  repos: GitHubRepo[];
  user: GitHubUserSummary;
}

function hydrateFallbackLanguages(repo: GitHubRepo): GitHubRepo {
  const known = FALLBACK_REPO_LANGUAGES[repo.name];
  if (known) {
    return { ...repo, languages: known };
  }
  if (repo.language) {
    return { ...repo, languages: { [repo.language]: 1 } };
  }
  return { ...repo, languages: {} };
}

export function useGitHubRepos(username: string) {
  const [repos, setRepos] = useState<GitHubRepo[]>(() =>
    FALLBACK_PUBLIC_REPOS.map(hydrateFallbackLanguages)
  );
  const [userSummary, setUserSummary] = useState<GitHubUserSummary>(DEFAULT_USER_SUMMARY);
  const [status, setStatus] = useState<SyncStatus>('idle');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchRepos = useCallback(
    async (forceRefresh = false) => {
      const cleanUser = username.trim();
      if (!cleanUser) {
        return;
      }

      const cacheKey = `${CACHE_KEY_PREFIX}${cleanUser.toLowerCase()}`;
      if (!forceRefresh) {
        try {
          const raw = localStorage.getItem(cacheKey);
          if (raw) {
            const parsed = JSON.parse(raw) as CachedPayload;
            if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
              setRepos(parsed.repos);
              setUserSummary(parsed.user || DEFAULT_USER_SUMMARY);
              setLastSyncedAt(new Date(parsed.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
              setStatus('live');
              setErrorMessage(null);
              return;
            }
          }
        } catch {
          // Ignore malformed cache entries
        }
      }

      setStatus('loading');
      setErrorMessage(null);

      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [reposRes, userRes] = await Promise.all([
          fetch(
            `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?type=public&per_page=100&sort=pushed`,
            { headers }
          ),
          fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`, { headers }),
        ]);

        if (!reposRes.ok) {
          throw new Error(
            reposRes.status === 403
              ? 'GitHub API rate limit reached. Showing verified public snapshot.'
              : `GitHub returned status ${reposRes.status}. Showing verified public snapshot.`
          );
        }

        const repoData = (await reposRes.json()) as GitHubRepo[];
        const publicBase = repoData
          .filter((r) => !r.private)
          .map((r) => ({
            ...r,
            homepage: r.homepage || KNOWN_DEMO_URLS[r.name] || null,
          }));

        const publicOnly = await Promise.all(
          publicBase.map(async (repo) => {
            try {
              const langRes = await fetch(
                `https://api.github.com/repos/${encodeURIComponent(cleanUser)}/${encodeURIComponent(repo.name)}/languages`,
                { headers }
              );
              if (langRes.ok) {
                const langMap = (await langRes.json()) as Record<string, number>;
                return { ...repo, languages: langMap };
              }
            } catch {
              // Fall back to known snapshot or primary language below
            }
            return hydrateFallbackLanguages(repo);
          })
        );

        let nextSummary = DEFAULT_USER_SUMMARY;
        if (userRes.ok) {
          const userData = (await userRes.json()) as Partial<GitHubUserSummary>;
          nextSummary = {
            public_repos: typeof userData.public_repos === 'number' ? userData.public_repos : publicOnly.length,
            followers: typeof userData.followers === 'number' ? userData.followers : 0,
            following: typeof userData.following === 'number' ? userData.following : 0,
            avatar_url: typeof userData.avatar_url === 'string' ? userData.avatar_url : '',
          };
        }

        setRepos(publicOnly);
        setUserSummary(nextSummary);
        setStatus('live');
        const now = Date.now();
        setLastSyncedAt(new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

        try {
          const payload: CachedPayload = { timestamp: now, repos: publicOnly, user: nextSummary };
          localStorage.setItem(cacheKey, JSON.stringify(payload));
        } catch {
          // Ignore storage quota errors
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unable to reach GitHub API. Showing verified public snapshot.';
        setErrorMessage(message);
        setStatus('fallback');
        setRepos((prev) => (prev.length > 0 ? prev : FALLBACK_PUBLIC_REPOS));
      }
    },
    [username]
  );

  useEffect(() => {
    void fetchRepos(false);
  }, [fetchRepos]);

  return {
    repos,
    userSummary,
    status,
    lastSyncedAt,
    errorMessage,
    refresh: () => fetchRepos(true),
  };
}
