import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { initCapacitorExternalLinks } from './utils/capacitorBridge.ts';
import './index.css';

const container = document.getElementById('root')!;
const hasPrerenderedContent =
  container.firstElementChild !== null && container.innerHTML.trim() !== '<!--app-html-->';

if (hasPrerenderedContent) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}

// Configure native Capacitor external link handling when inside Android/iOS wrapper
initCapacitorExternalLinks();

// Register lightweight offline Service Worker for app shell and /guias/ tutorials
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
      // Non-blocking: ignore SW registration failures in restricted/private contexts
    });
  });
}
