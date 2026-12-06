import { useEffect, useRef, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Link } from './LocLink.tsx';
import { LAUNCHED_LANGS, isTranslatedRoute, localizePath, stripLangPrefix } from '../utils/lang.ts';
import { ChevronDown, Menu, Moon, Search, Smartphone, Sun, X } from 'lucide-react';
import { CATEGORIES } from '../data/apps.ts';
import { useAppContext } from '../context/AppContext.tsx';
import type { Language } from '../types/app.ts';
import { SearchBar } from './SearchBar.tsx';

const LANG_LABELS: Partial<Record<Language, string>> = { 'pt-BR': 'BR', es: 'ES' };

export function Header() {
  const { lang, theme, toggleTheme, t } = useAppContext();
  const location = useLocation();
  const [catOpen, setCatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCatOpen(false);
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setCatOpen(false);
    setMobileMenuOpen(false);
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 flex items-center justify-center shadow-sm">
            <Smartphone className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-display">
            My<span className="text-emerald-600 dark:text-emerald-400">APK4U</span>
          </span>
        </Link>

        {/* Zone 2: Primary Navigation + Compact Instant Search (Desktop) */}
        <div className="hidden md:flex items-center gap-6 flex-1 min-w-0">
          <nav aria-label="Main navigation" className="flex items-center gap-5 shrink-0">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setCatOpen((prev) => !prev)}
                aria-expanded={catOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
              >
                <span>{t.nav.categories}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {catOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-2 z-50"
                >
                  {CATEGORIES.map((category) => (
                    <Link
                      key={category.id}
                      role="menuitem"
                      to={`/categoria/${category.slug}/`}
                      onClick={() => setCatOpen(false)}
                      className="block w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {category.label[lang]}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {category.description[lang]}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {lang === 'pt-BR' && (
<Link
              to="/guias/"
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Guias
            </Link>
)}

            <Link
              to="/#codigos-downloader"
              onClick={() => scrollToSection('codigos-downloader')}
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {t.nav.downloaderCodes}
            </Link>
          </nav>

          <div className="flex-1 max-w-md ml-auto">
            <SearchBar variant="header" />
          </div>
        </div>

        {/* Zone 3: Baixar App CTA + Language Switcher + Theme Toggle + Mobile Triggers */}
        <div className="flex items-center gap-2 shrink-0">
          {lang === 'pt-BR' && (
<Link
            to="/baixar-app"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 shadow-xs transition-colors"
          >
            <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Baixar App</span>
          </Link>
)}

          {/* Language Switcher: plain links to the equivalent URL, only where a translation exists */}
          {(() => {
            const basePath = stripLangPrefix(location.pathname);
            const options = LAUNCHED_LANGS.filter((code) => isTranslatedRoute(basePath, code));
            if (options.length < 2) return null;
            return (
              <nav
                aria-label="Language switcher"
                className="inline-flex items-center bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-0.5"
              >
                {options.map((code) => {
                  const active = lang === code;
                  return (
                    <RouterLink
                      key={code}
                      to={localizePath(`${basePath}${location.search}${location.hash}`, code)}
                      hrefLang={code}
                      lang={code}
                      aria-current={active ? 'true' : undefined}
                      className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {LANG_LABELS[code]}
                    </RouterLink>
                  );
                })}
              </nav>
            );
          })()}

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            title={t.nav.toggleTheme}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-label={t.nav.searchShortPlaceholder}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setMobileSearchOpen(false);
            }}
            aria-label={t.nav.menu}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Drawer */}
      {mobileSearchOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 py-3 shadow-lg">
          <SearchBar variant="header" onSelectComplete={() => setMobileSearchOpen(false)} />
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 py-4 shadow-xl space-y-3">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-2">
            {t.nav.categories}
          </div>
          <div className="grid grid-cols-1 gap-1">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/categoria/${category.slug}/`}
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
              >
                {category.label[lang]}
              </Link>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
            {lang === 'pt-BR' && (
<Link
              to="/guias/"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            >
              Guias Técnicos
            </Link>
)}
            <Link
              to="/#codigos-downloader"
              onClick={() => scrollToSection('codigos-downloader')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
            >
              {t.nav.downloaderCodes}
            </Link>
            {lang === 'pt-BR' && (
<Link
              to="/baixar-app"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Baixar App (Android e iOS)</span>
            </Link>
)}
          </div>
        </div>
      )}
    </header>
  );
}
