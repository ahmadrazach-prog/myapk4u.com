import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Search, Tv } from 'lucide-react';
import { APPS } from '../data/apps.ts';
import { useAppContext } from '../context/AppContext.tsx';
import { AppIcon } from './AppIcon.tsx';

export function DownloaderCodesTable() {
  const { lang, t } = useAppContext();
  const [filter, setFilter] = useState('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const filteredApps = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = !q
      ? APPS
      : APPS.filter(
          (app) =>
            app.name.toLowerCase().includes(q) ||
            app.downloaderCode.includes(q) ||
            app.shortUrl.toLowerCase().includes(q) ||
            app.version.toLowerCase().includes(q)
        );
    // Surface apps with verified official numeric Downloader codes first
    return [...list].sort((a, b) => {
      const aHas = a.downloaderCode.trim() ? 0 : 1;
      const bHas = b.downloaderCode.trim() ? 0 : 1;
      return aHas - bHas;
    });
  }, [filter]);

  const handleCopy = async (value: string, slug: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedSlug(slug);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === slug ? null : prev));
    }, 2200);
  };

  return (
    <section
      id="codigos-downloader"
      aria-labelledby="downloader-heading"
      className="scroll-mt-20 py-14 border-t border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2
              id="downloader-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {t.downloaderSection.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.downloaderSection.subtitle}
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={t.downloaderSection.filterPlaceholder}
              aria-label={t.downloaderSection.filterPlaceholder}
              className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 dark:focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        {/* Table + Editorial Setup Card Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Quick-Copy Table */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <th className="py-3.5 px-4">{t.downloaderSection.colApp}</th>
                    <th className="py-3.5 px-3 hidden sm:table-cell">{t.downloaderSection.colVersion}</th>
                    <th className="py-3.5 px-3">{t.downloaderSection.colCode}</th>
                    <th className="py-3.5 px-3 hidden md:table-cell">Fonte / URL Oficial</th>
                    <th className="py-3.5 px-4 text-right">{t.downloaderSection.colAction}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                  {filteredApps.map((app) => {
                    const isCopied = copiedSlug === app.slug;
                    const hasVerifiedCode = Boolean(app.downloaderCode.trim());
                    const copyValue = hasVerifiedCode
                      ? app.downloaderCode
                      : `https://${app.shortUrl.replace(/^https?:\/\//i, '')}`;
                    return (
                      <tr
                        key={app.slug}
                        className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="py-3.5 px-4">
                          <Link
                            to={`/app/${app.slug}`}
                            className="inline-flex items-center gap-3 group"
                          >
                            <AppIcon app={app} size="sm" />
                            <div className="min-w-0">
                              <div className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                                {app.shortName}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 sm:hidden font-mono tabular-nums">
                                v{app.version}
                              </div>
                            </div>
                          </Link>
                        </td>

                        <td className="py-3.5 px-3 hidden sm:table-cell font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
                          v{app.version}
                        </td>

                        <td className="py-3.5 px-3">
                          {hasVerifiedCode ? (
                            <div>
                              <span className="font-mono text-base font-bold tracking-wider text-emerald-700 dark:text-emerald-400 tabular-nums">
                                {app.downloaderCode}
                              </span>
                              {app.downloaderCodeNote && (
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                                  {app.downloaderCodeNote[lang]}
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                              URL oficial
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-3 hidden md:table-cell font-mono text-xs text-slate-500 dark:text-slate-400 max-w-[220px] truncate">
                          {app.shortUrl}
                        </td>

                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => void handleCopy(copyValue, app.slug)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isCopied
                                ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                                : 'bg-slate-100 hover:bg-emerald-600 text-slate-800 hover:text-white dark:bg-slate-800 dark:hover:bg-emerald-500 dark:text-slate-200 dark:hover:text-slate-950'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.downloaderSection.copied}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>
                                  {hasVerifiedCode ? t.downloaderSection.copyCode : 'Copiar URL'}
                                </span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3-Step TV Box Visual Guide */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
            <div className="relative aspect-video w-full bg-slate-900 overflow-hidden shrink-0">
              {!imgError ? (
                <img
                  src="/images/tvbox-guide.webp"
                  alt="Configuração de Android TV Box e controle remoto para códigos Downloader"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={360}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover block"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-emerald-950 text-emerald-400 p-6">
                  <Tv className="w-10 h-10 mb-2" />
                  <span className="text-sm font-medium text-slate-200">TV Box &amp; Fire Stick</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-xs font-medium text-slate-100">
                Android TV · TV Box · Amazon Fire TV Stick
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t.downloaderSection.guideTitle}
                </h3>
                <ol className="mt-4 space-y-4">
                  {t.downloaderSection.guideSteps.map((step, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums pt-0.5 shrink-0">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
