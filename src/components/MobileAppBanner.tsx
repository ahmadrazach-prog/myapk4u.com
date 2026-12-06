import { useAppContext } from '../context/AppContext.tsx';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from './LocLink.tsx';
import { Share, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';
import { IOSInstallModal } from './IOSInstallModal.tsx';

const DISMISS_STORAGE_KEY = 'myapk4u_mobile_banner_dismissed_until';
const DISMISS_DAYS = 7;

export function MobileAppBanner() {
  const location = useLocation();
  const { lang } = useAppContext();
  const { isInstallable, isInstalled, isIOS, isAndroid, promptPWAInstall } = usePWAInstall();
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    setMounted(true);

    try {
      const stored = window.localStorage.getItem(DISMISS_STORAGE_KEY);
      const dismissedUntil = stored ? Number(stored) : 0;
      setDismissed(Number.isFinite(dismissedUntil) && dismissedUntil > Date.now());
    } catch {
      setDismissed(false);
    }

    const updateOnline = () => setIsOffline(!navigator.onLine);
    updateOnline();
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    return () => {
      window.removeEventListener('online', updateOnline);
      window.removeEventListener('offline', updateOnline);
    };
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      const expiresAt = Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000;
      window.localStorage.setItem(DISMISS_STORAGE_KEY, String(expiresAt));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  };

  if (!mounted || lang !== 'pt-BR') return null;

  const isDownloadAppPage = location.pathname.replace(/\/+$/, '') === '/baixar-app';
  const showInstallBanner = !isInstalled && !dismissed && !isDownloadAppPage;

  return (
    <>
      {isOffline && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-xl bg-amber-600 text-white px-3.5 py-2 text-xs font-semibold shadow-lg"
        >
          <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Modo offline — exibindo guias e páginas em cache</span>
        </div>
      )}

      {showInstallBanner && (
        <aside
          aria-label="Instalar Web App MyAPK4U"
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 shadow-lg"
        >
          <div className="max-w-3xl mx-auto px-3 py-2 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/icons/icon-192.png"
                alt="MyAPK4U"
                width={38}
                height={38}
                className="w-9 h-9 rounded-lg shrink-0 border border-slate-200 dark:border-slate-700"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  Web App MyAPK4U {isIOS ? 'no iOS' : '(PWA)'}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {isIOS
                    ? 'Atalho via Safari + guias offline'
                    : isAndroid
                      ? 'Instale pelo navegador + guias offline'
                      : 'Web App (PWA) para Android e iOS'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {isIOS ? (
                <button
                  type="button"
                  onClick={() => setIosModalOpen(true)}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Share className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Instalar no iOS</span>
                </button>
              ) : isInstallable ? (
                <>
                  <button
                    type="button"
                    onClick={() => void promptPWAInstall()}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Instalar PWA</span>
                  </button>
                  <Link
                    to="/baixar-app"
                    className="min-h-[40px] inline-flex items-center px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium whitespace-nowrap shrink-0 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Guia
                  </Link>
                </>
              ) : (
                <Link
                  to="/baixar-app"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                >
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Instalar PWA</span>
                </Link>
              )}

              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Dispensar aviso de Web App por 7 dias"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>
      )}

      <IOSInstallModal open={iosModalOpen} onClose={() => setIosModalOpen(false)} />
    </>
  );
}
