import { Check, Copy, Download, Terminal, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface VercelDeployDrawerProps {
  open: boolean;
  githubUsername: string;
  onClose: () => void;
}

const VERCEL_CONFIG = `{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install --legacy-peer-deps",
  "rewrites": [
    {
      "source": "/((?!api/|assets/|src/assets/).*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    }
  ]
}`;

export function VercelDeployDrawer({ open, githubUsername, onClose }: VercelDeployDrawerProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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

  const repoName = `${githubUsername}.github.io`;
  const backupCommands = `# 1. Clone your existing portfolio repo
git clone https://github.com/${githubUsername}/${repoName}.git
cd ${repoName}

# 2. Save a safe backup branch of your old HTML site
git checkout -b backup-legacy-html
git push -u origin backup-legacy-html

# 3. Return to main and replace with this Vite + React app files
git checkout main
# (Remove old index.html, style.css, script.js and copy in this project)
git add .
git commit -m "Upgrade portfolio to React + Vite with Vercel config"
git push origin main`;

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([VERCEL_CONFIG], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vercel.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const steps = [
    {
      title: `Back up your legacy ${repoName} site`,
      body: 'Create a backup-legacy-html branch before pushing the upgraded React app so your original HTML/CSS/JS version always remains recoverable.',
    },
    {
      title: `Replace only ${repoName}`,
      body: 'Push this project (including vercel.json and src/assets/) exclusively into your portfolio repository. Private repos and all other project repos stay untouched.',
    },
    {
      title: 'Connect only this repo inside Vercel',
      body: `In Vercel Dashboard → Add New Project → GitHub App Permissions, choose "Only select repositories" and select solely ${repoName}.`,
    },
    {
      title: 'Verify build settings & deploy',
      body: 'Vercel reads vercel.json automatically (Vite · npm run build · output dist). Zero environment variables or API keys are required.',
    },
    {
      title: 'Optional: Update GitHub Pages URL & repo homepage',
      body: `After Vercel deploys, paste your live https://...vercel.app link into the About/Website field of ${repoName} and your GitHub profile README.`,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 dark:bg-black/75 backdrop-blur-[2px] p-4 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vercel-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 id="vercel-guide-title" className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Replace {repoName} &amp; Deploy to Vercel
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Safe migration guide — leaves private and other repositories untouched.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Vercel deployment guide"
            className="inline-flex items-center justify-center w-9 h-9 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <ol className="space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex items-start gap-3.5">
                <span className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] mt-1 tabular-nums shrink-0">
                  0{index + 1}.
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                <Terminal className="w-3.5 h-3.5" />
                Backup &amp; Push Commands ({repoName})
              </span>
              <button
                type="button"
                onClick={() => handleCopy('git', backupCommands)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md cursor-pointer"
              >
                {copiedKey === 'git' ? (
                  <Check className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === 'git' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-800 dark:text-slate-200 bg-white dark:bg-[#0B1120] overflow-x-auto leading-relaxed">
              {backupCommands}
            </pre>
          </div>

          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400">vercel.json</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('vercel', VERCEL_CONFIG)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md cursor-pointer"
                >
                  {copiedKey === 'vercel' ? (
                    <Check className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKey === 'vercel' ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 rounded-md cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
              </div>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-800 dark:text-slate-200 bg-white dark:bg-[#0B1120] overflow-x-auto leading-relaxed">
              {VERCEL_CONFIG}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
