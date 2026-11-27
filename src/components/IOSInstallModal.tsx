import { useEffect } from 'react';
import { CheckCircle2, Compass, PlusSquare, Share, ShieldCheck, X } from 'lucide-react';
import { IOS_SAFARI_STEPS } from '../data/mobileApp.ts';

interface IOSInstallModalProps {
  open: boolean;
  onClose: () => void;
}

export function IOSInstallModal({ open, onClose }: IOSInstallModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const stepIcons = [Compass, Share, PlusSquare];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ios-install-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile drag affordance */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 pt-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/icons/apple-touch-icon-180.png"
              alt="Ícone do aplicativo MyAPK4U"
              width={44}
              height={44}
              className="w-11 h-11 rounded-xl shrink-0 border border-slate-200 dark:border-slate-700"
            />
            <div className="min-w-0">
              <h2
                id="ios-install-modal-title"
                className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug"
              >
                Instalar MyAPK4U no iPhone / iPad
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Instalação direta via Safari em 3 passos — sem App Store
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar guia de instalação iOS"
            className="min-w-[44px] min-h-[44px] -mr-2 -mt-1 inline-flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="px-6 py-5 overflow-y-auto space-y-5">
          {/* Visual Safari Toolbar Preview */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
              Onde encontrar o botão Compartilhar no Safari
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between text-slate-400 dark:text-slate-500">
              <span className="text-sm font-mono text-slate-500 dark:text-slate-400">myapk4u.com</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold shadow-sm">
                  <Share className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Compartilhar</span>
                </span>
              </div>
            </div>
          </div>

          {/* 3 Numbered Steps */}
          <ol className="space-y-4">
            {IOS_SAFARI_STEPS.map((item, idx) => {
              const Icon = stepIcons[idx] || CheckCircle2;
              return (
                <li key={item.step} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                      {item.step}. {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-1">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Trust & Safety Clarification */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 p-4 flex items-start gap-3">
            <ShieldCheck
              className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <strong className="font-semibold text-slate-900 dark:text-slate-200">
                100% nativo e seguro no iOS:
              </strong>{' '}
              o MyAPK4U é instalado diretamente pelo Safari como Web App independente em tela cheia, sem exigir perfis de configuração (<code className="font-mono">.mobileconfig</code>), certificados de terceiros ou jailbreak.
            </p>
          </div>
        </div>

        {/* Footer Action */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Entendi, vou adicionar pelo Safari
          </button>
        </div>
      </div>
    </div>
  );
}
