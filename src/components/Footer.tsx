import { Link } from './LocLink.tsx';
import { Smartphone } from 'lucide-react';
import { APPS, CATEGORIES } from '../data/apps.ts';
import { TRUST_PAGE_LIST } from '../data/trustPages.ts';
import { getChrome } from '../data/chrome.ts';
import { useAppContext } from '../context/AppContext.tsx';

export function Footer() {
  const { lang, t } = useAppContext();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800/90 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              <span className="w-8 h-8 rounded-lg bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 flex items-center justify-center">
                <Smartphone className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="font-display">
                My<span className="text-emerald-600 dark:text-emerald-400">APK4U</span>
              </span>
            </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              {t.footer.about}
            </p>
            {lang === 'pt-BR' && (
            <div>
              <Link
                to="/baixar-app"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap shadow-xs transition-colors"
              >
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Baixar App (Android e iOS)</span>
              </Link>
            </div>
            )}
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categoria/${cat.slug}/`}
                    className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {cat.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular APKs */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              {t.footer.popularTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {APPS.slice(0, 5).map((app) => (
                <li key={app.slug}>
                  <Link
                    to={`/app/${app.slug}`}
                    className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {app.name} <span className="font-mono text-xs text-slate-400">v{app.version}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Guides */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              {t.footer.resourcesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {lang === 'pt-BR' && (
<li>
                <Link
                  to="/baixar-app"
                  className="text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors font-semibold"
                >
                  Baixar App
                </Link>
              </li>
)}
              {lang === 'pt-BR' && (
<li>
                <Link
                  to="/guias/"
                  className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium"
                >
                  Guias e Tutoriais
                </Link>
              </li>
)}
              <li>
                <a
                  href="/#codigos-downloader"
                  className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {t.footer.downloaderGuideLink}
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {t.footer.sitemapLink}
                </a>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {t.footer.robotsLink}
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  llms.txt
                </a>
              </li>
            </ul>
          </div>

          {/* Institutional & Legal Trust Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              {t.footer.legalTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TRUST_PAGE_LIST.map((trustPage) => (
                <li key={trustPage.slug}>
                  <Link
                    to={trustPage.path}
                    className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {getChrome(lang).legal[trustPage.slug] || trustPage.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p className="max-w-2xl leading-relaxed">{t.footer.disclaimer}</p>
          <p className="whitespace-nowrap shrink-0">
            © {currentYear} MyAPK4U (myapk4u.com). {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
