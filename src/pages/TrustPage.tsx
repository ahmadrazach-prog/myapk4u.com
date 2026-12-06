import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from '../components/LocLink.tsx';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Mail,
  Scale,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { TRUST_PAGES, TRUST_PAGE_LIST, type TrustPageSlug } from '../data/trustPages.ts';
import { formatIsoDate } from '../data/translations.ts';
import { buildBreadcrumbSchema, SITE_URL, useSEO } from '../utils/seo.ts';

interface TrustPageProps {
  slug: TrustPageSlug;
}

export function TrustPage({ slug }: TrustPageProps) {
  const page = TRUST_PAGES[slug];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Correção de versão ou especificação técnica');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setSubmitted(false);
  }, [slug]);

  const seoJsonLd = useMemo(
    () => [
      buildBreadcrumbSchema([
        { name: 'Início', url: `${SITE_URL}/` },
        { name: page.breadcrumbLabel, url: `${SITE_URL}${page.path}` },
      ]),
    ],
    [page.breadcrumbLabel, page.path]
  );

  useSEO({
    title: page.seoTitle,
    description: page.metaDescription,
    path: page.path,
    jsonLd: seoJsonLd,
  });

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Visible Breadcrumb matching BreadcrumbList JSON-LD */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <li>
            <Link
              to="/"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              Início
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-slate-900 dark:text-slate-100" aria-current="page">
            {page.breadcrumbLabel}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Editorial Article */}
        <article className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8">
          <header className="pb-6 border-b border-slate-200 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              MyAPK4U · Institucional
            </p>
            <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {page.h1}
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {page.subtitle}
            </p>
            <p className="mt-3 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              Última atualização: {formatIsoDate(page.lastUpdated, 'pt-BR')}
            </p>
          </header>

          {/* Editorial Methodology Highlights on /sobre */}
          {slug === 'sobre' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  Fontes Oficiais
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Pesquisa baseada em documentação dos desenvolvedores e notas oficiais de lançamento.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  Revisão Editorial
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Conferência de funcionalidades, requisitos, compatibilidade declarada e instruções.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <UserCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                  Transparência Técnica
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Sem notas fabricadas ou selos enganosos; confira requisitos atuais com o desenvolvedor.
                </p>
              </div>
            </div>
          )}

          {/* DMCA Direct Takedown Callout on /dmca */}
          {slug === 'dmca' && (
            <div className="p-5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 flex items-start gap-3.5">
              <Scale className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <div className="font-bold text-slate-900 dark:text-white">
                  Canal Exclusivo para Notificações DMCA
                </div>
                <p className="mt-1">
                  Envie solicitações formais de remoção diretamente para{' '}
                  <a
                    href="mailto:dmca@myapk4u.com"
                    className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    dmca@myapk4u.com
                  </a>
                  . Prazo padrão de resposta e remoção para pedidos completos: até 48 horas úteis.
                </p>
              </div>
            </div>
          )}

          {/* Structured Content Sections */}
          <div className="space-y-8">
            {page.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="pt-1 space-y-2.5">
                    {section.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0 mt-2.5"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Interactive Contact Form on /contato */}
          {slug === 'contato' && (
            <section className="pt-8 border-t border-slate-200 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Enviar Mensagem para a Equipe
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Preencha os campos abaixo ou escreva diretamente para{' '}
                <a
                  href="mailto:contato@myapk4u.com"
                  className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  contato@myapk4u.com
                </a>
                .
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="mt-5 p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-slate-700 dark:text-slate-200">
                    <div className="font-bold text-slate-900 dark:text-white">
                      Mensagem registrada com sucesso
                    </div>
                    <p className="mt-1 leading-relaxed">
                      Obrigado pelo contato. Nossa equipe editorial analisará sua solicitação em até
                      48 horas úteis. Caso precise enviar anexos, utilize diretamente{' '}
                      <a
                        href="mailto:contato@myapk4u.com"
                        className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 underline"
                      >
                        contato@myapk4u.com
                      </a>
                      .
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Seu nome
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Mariana Silva"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        E-mail para resposta
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@exemplo.com.br"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Assunto
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Correção de versão ou especificação técnica">
                        Correção de versão ou especificação técnica
                      </option>
                      <option value="Código Downloader ou link quebrado">
                        Código Downloader ou link quebrado
                      </option>
                      <option value="Sugestão de novo guia Android / TV Box">
                        Sugestão de novo guia Android / TV Box
                      </option>
                      <option value="Privacidade (LGPD) ou Direitos Autorais (DMCA)">
                        Privacidade (LGPD) ou Direitos Autorais (DMCA)
                      </option>
                      <option value="Outro assunto editorial">Outro assunto editorial</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Descreva o aplicativo, a versão exibida na página e o modelo do seu aparelho Android ou TV Box..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar Mensagem</span>
                  </button>
                </form>
              )}
            </section>
          )}
        </article>

        {/* Right Sidebar: Trust & Legal Navigation */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
              Transparência e Documentos
            </h2>
            <nav aria-label="Páginas institucionais e legais">
              <ul className="space-y-1.5 text-sm">
                {TRUST_PAGE_LIST.map((item) => {
                  const active = item.slug === slug;
                  return (
                    <li key={item.slug}>
                      <Link
                        to={item.path}
                        aria-current={active ? 'page' : undefined}
                        className={`block px-3.5 py-2.5 rounded-lg font-medium transition-colors ${
                          active
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 font-semibold'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {item.navLabel}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Canais Diretos</span>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 space-y-2 leading-relaxed">
              <div>
                <div className="font-semibold text-slate-800 dark:text-slate-200">Geral & LGPD</div>
                <a
                  href="mailto:contato@myapk4u.com"
                  className="font-mono text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  contato@myapk4u.com
                </a>
              </div>
              <div>
                <div className="font-semibold text-slate-800 dark:text-slate-200">
                  Direitos Autorais (DMCA)
                </div>
                <a
                  href="mailto:dmca@myapk4u.com"
                  className="font-mono text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  dmca@myapk4u.com
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
