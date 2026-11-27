import { BrowserRouter, Route, Routes } from 'react-router-dom';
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

/**
 * Shared application shell used by both client-side BrowserRouter
 * and build-time / SSR StaticRouter pre-rendering.
 */
export function AppShell({ initialLang = 'pt-BR' }: { initialLang?: Language }) {
  return (
    <AppProvider initialLang={initialLang}>
      <AnalyticsTracker />
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <Header />
        <div className="flex-1">
          <Routes>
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
