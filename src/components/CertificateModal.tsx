import { Check, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CertificationItem } from '../types/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    setCopiedId(false);
    if (!certificate) {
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
  }, [certificate, onClose]);

  if (!certificate) {
    return null;
  }

  const handleCopyId = async () => {
    if (!certificate.credentialId) {
      return;
    }
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 dark:bg-black/80 backdrop-blur-[2px] p-4 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
            <span>{certificate.issuer}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span className="font-mono tabular-nums">{certificate.issuedDate || certificate.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex items-center justify-center w-9 h-9 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {certificate.imageUrl && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-2 sm:p-4 overflow-hidden">
              <ImageWithFallback
                src={certificate.imageUrl}
                alt={certificate.imageAlt || certificate.title}
                title={certificate.title}
                className="w-full max-h-[62vh] object-contain mx-auto rounded"
              />
            </div>
          )}

          <div>
            <h2
              id="certificate-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
            >
              {certificate.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {certificate.summary}
            </p>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {certificate.skills.join(' · ')}
            </p>

            {certificate.credentialId && (
              <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3 text-xs">
                <span className="text-slate-500 dark:text-slate-400">Verification ID:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200 break-all">
                  {certificate.credentialId}
                </span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded cursor-pointer"
                >
                  {copiedId ? (
                    <Check className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedId ? 'Copied' : 'Copy'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
