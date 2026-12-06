import { Link } from '../components/LocLink.tsx';
import { ArrowLeft, Compass, FolderOpen } from 'lucide-react';
import { CATEGORIES } from '../data/apps.ts';
import { SITE_NAME, useSEO } from '../utils/seo.ts';

export function NotFoundPage() {
  useSEO({
    title: `Página Não Encontrada (404) | ${SITE_NAME}`,
    description:
      'A página solicitada não existe ou foi movida. Explore as categorias de aplicativos Android, TV Box e guias de instalação no MyAPK4U.',
    path: '/404',
    noIndex: true,
  });

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sm:p-12 text-center">
        <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
          <Compass className="w-6 h-6" aria-hidden="true" />
        </div>

        <p className="mt-5 font-mono text-xs font-bold tracking-widest uppercase text-emerald-700 dark:text-emerald-400">
          Erro 404
        </p>

        <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Página não encontrada
        </h1>

        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          O endereço acessado não existe ou foi movido para uma nova estrutura de categorias no
          MyAPK4U. Volte para a página inicial ou navegue diretamente por uma das categorias abaixo.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar para o início</span>
          </Link>
          <Link
            to="/contato"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 font-semibold text-sm transition-colors"
          >
            <span>Reportar link quebrado</span>
          </Link>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800 text-left">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
            <FolderOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>Categorias do Catálogo</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/categoria/${category.slug}/`}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 bg-slate-50/70 dark:bg-slate-950/60 transition-colors"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {category.label['pt-BR']}
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  {category.description['pt-BR']}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
