import * as Sentry from '@sentry/react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const dsn = import.meta.env.VITE_SENTRY_DSN;
if (dsn) Sentry.init({ dsn, environment: import.meta.env.MODE, sendDefaultPii: false, integrations: [], tracesSampleRate: 0 });

// Preview-only validation: load ?sentry_test=1 and confirm one test event in Sentry.
// No test events are intentionally triggered on production deployments.
if (dsn && window.location.hostname.endsWith('.vercel.app') && new URLSearchParams(window.location.search).get('sentry_test') === '1') {
  Sentry.captureException(new Error('POP Market beta Sentry preview test event'));
}
createRoot(document.getElementById('root')!).render(<Sentry.ErrorBoundary fallback={<main style={{padding:'2rem',color:'#FFFAF1',background:'#11070D',minHeight:'100vh'}}><h1>POP Market encountered an error</h1><p>Reload this page. If the problem continues, please report it to <a href="mailto:moitherihanese19@gmail.com">POP Market support</a>.</p></main>}><App /></Sentry.ErrorBoundary>);
