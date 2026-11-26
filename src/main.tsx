import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { applyDocumentPreferences, loadLanguage, loadTheme } from './utils/storage';

// Apply persisted Arabic/English direction & reading theme before first paint
applyDocumentPreferences(loadLanguage(), loadTheme());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Safely register offline Service Worker on HTTPS or localhost only
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  const isSecureContext =
    window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  if (isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Silent graceful fallback if SW registration is blocked in preview iframe
      });
    });
  }
}
