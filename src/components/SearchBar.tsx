import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from './LocLink.tsx';
import { Search, X, ArrowUpRight, Hash } from 'lucide-react';
import { APPS } from '../data/apps.ts';
import { useAppContext } from '../context/AppContext.tsx';
import { localizePath } from '../utils/lang.ts';
import { matchesAppQuery } from '../utils/search.ts';
import { AppIcon } from './AppIcon.tsx';

interface SearchBarProps {
  variant?: 'header' | 'hero';
  onSelectComplete?: () => void;
  initialQuery?: string;
  value?: string;
  onQueryChange?: (nextQuery: string) => void;
  onSubmitQuery?: (query: string) => void;
}

/**
 * Instant client-side search bar with live autocomplete suggestions matching
 * app name, description, features (highlights), version, or Downloader code
 * in the active language context (pt-BR, es, or en).
 */
export function SearchBar({
  variant = 'header',
  onSelectComplete,
  initialQuery = '',
  value,
  onQueryChange,
  onSubmitQuery,
}: SearchBarProps) {
  const { lang, t } = useAppContext();
  const navigate = useNavigate();
  const [internalQuery, setInternalQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = value !== undefined;
  const query = isControlled ? value : internalQuery;

  const updateQuery = (next: string) => {
    if (!isControlled) {
      setInternalQuery(next);
    }
    onQueryChange?.(next);
  };

  const trimmed = query.trim();

  const results = useMemo(() => {
    if (!trimmed) return [];
    return APPS.filter((app) => matchesAppQuery(app, trimmed, lang)).slice(0, 6);
  }, [trimmed, lang]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelectApp = (slug: string) => {
    setIsOpen(false);
    if (!isControlled) {
      setInternalQuery('');
    }
    setActiveIndex(-1);
    onSelectComplete?.();
    navigate(localizePath(`/app/${slug}`, lang));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && results.length > 0 && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setIsOpen(true);
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0 && results[activeIndex]) {
        e.preventDefault();
        handleSelectApp(results[activeIndex].slug);
      } else if (onSubmitQuery) {
        e.preventDefault();
        setIsOpen(false);
        onSubmitQuery(query);
      } else if (results.length > 0) {
        e.preventDefault();
        handleSelectApp(results[0].slug);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const isHero = variant === 'hero';

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div
        className={`relative flex items-center transition-colors ${
          isHero
            ? 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl shadow-sm focus-within:border-emerald-600 dark:focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20'
            : 'bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus-within:bg-white dark:focus-within:bg-slate-900 focus-within:border-emerald-600 dark:focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20'
        }`}
      >
        <Search
          className={`shrink-0 text-slate-400 dark:text-slate-500 ${
            isHero ? 'w-5 h-5 ml-4' : 'w-4 h-4 ml-3'
          }`}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            updateQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={isHero ? t.hero.searchPlaceholder : t.nav.searchShortPlaceholder}
          aria-label={t.nav.searchPlaceholder}
          aria-autocomplete="list"
          aria-expanded={isOpen && trimmed.length > 0}
          className={`w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none ${
            isHero ? 'py-3.5 px-3 text-base' : 'py-2 px-2.5 text-sm'
          }`}
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              updateQuery('');
              setActiveIndex(-1);
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {isHero && (
          <button
            type="button"
            onClick={() => {
              if (onSubmitQuery) {
                setIsOpen(false);
                onSubmitQuery(query);
              } else if (results.length > 0) {
                handleSelectApp(results[0].slug);
              } else {
                inputRef.current?.focus();
              }
            }}
            className="m-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.hero.searchButton}
          </button>
        )}
      </div>

      {/* Live Autocomplete Results Dropdown */}
      {isOpen && trimmed.length > 0 && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-50 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden"
        >
          {results.length > 0 ? (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {results.map((app, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={app.slug} role="option" aria-selected={isActive}>
                    <Link
                      to={`/app/${app.slug}`}
                      onClick={() => {
                        setIsOpen(false);
                        if (!isControlled) {
                          setInternalQuery('');
                        }
                        setActiveIndex(-1);
                        onSelectComplete?.();
                      }}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                        isActive
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/40'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <AppIcon app={app} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                            {app.name}
                          </span>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                            v{app.version}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          <span className="inline-flex items-center gap-1 font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
                            <Hash className="w-3 h-3" />
                            {app.downloaderCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{app.size}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{app.summary[lang]}</span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-5 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t.nav.noResults}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.nav.searchHint}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
