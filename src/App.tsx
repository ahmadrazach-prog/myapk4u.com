import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext.tsx';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { AnalyticsTracker } from './components/AnalyticsTracker.tsx';
import { MobileAppBanner } from './components/MobileAppBanner.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { CategoryPage } from './pages/CategoryPage.tsx';
import { AppDetailPage } from './pages/AppDetailPage.tsx';
import { DownloadPage } from './pages/DownloadPage.tsx';
import { GuidesHubPage } from './pages/GuidesHubPage.tsx';
import { GuideDetailPage } from './pages/GuideDetailPage.tsx';
import { MobileAppPage } from './pages/MobileAppPage.tsx';
import { TrustPage } from './pages/TrustPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import type { Language } from './types/app.ts';
import { isTranslatedRoute, langFromPath, stripLangPrefix } from './utils/lang.ts';

function RoutedContent() {
  const location = useLocation();
  const lang = langFromPath(location.pathname);
  const basePath = stripLangPrefix(location.pathname);
  // /es/<page> only exists for pages that really have a Spanish version.
  if (lang === 'es' && !isTranslatedRoute(basePath, 'es')) return <NotFoundPage />;
  return (
    <Routes location={{ pathname: basePath, search: location.search, hash: location.hash }}>
      <Route path="/" element={<HomePage />} />
      <Route path="/categoria/:slug" element={<CategoryPage />} />
      <Route path="/categoria/:slug/" element={<CategoryPage />} />
      <Route path="/guias" element={<GuidesHubPage />} />
      <Route path="/guias/" element={<GuidesHubPage />} />
      <Route path="/guias/:slug" element={<GuideDetailPage />} />
      <Route path="/baixar-app" element={<MobileAppPage />} />
      <Route path="/app/:slug" element={<AppDetailPage />} />
      <Route path="/download/:slug" element={<DownloadPage />} />
      <Route path="/sobre" element={<TrustPage slug="sobre" />} />
      <Route path="/contato" element={<TrustPage slug="contato" />} />
      <Route path="/privacidade" element={<TrustPage slug="privacidade" />} />
      <Route path="/termos" element={<TrustPage slug="termos" />} />
      <Route path="/dmca" element={<TrustPage slug="dmca" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

/** Shared shell for the client BrowserRouter and the build-time StaticRouter. Language comes from the URL. */
export function AppShell(_props: { initialLang?: Language } = {}) {
  return (
    <AppProvider>
      <AnalyticsTracker />
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <Header />
        <div className="flex-1">
          <RoutedContent />
        </div>
        <Footer />
        <MobileAppBanner />
      </div>
    </AppProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
