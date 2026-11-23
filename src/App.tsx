import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext.tsx';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AppDetailPage } from './pages/AppDetailPage.tsx';
import { DownloadPage } from './pages/DownloadPage.tsx';
import type { Language } from './types/app.ts';

/**
 * Shared application shell used by both client-side BrowserRouter
 * and build-time / SSR StaticRouter pre-rendering.
 */
export function AppShell({ initialLang = 'pt-BR' }: { initialLang?: Language }) {
  return (
    <AppProvider initialLang={initialLang}>
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/app/:slug" element={<AppDetailPage />} />
            <Route path="/download/:slug" element={<DownloadPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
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
