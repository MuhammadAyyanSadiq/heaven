import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { AuthProvider } from './contexts/AuthContext.tsx';
import { SarangBuddyProvider } from './contexts/SarangBuddyContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <SarangBuddyProvider>
          <App />
        </SarangBuddyProvider>
      </AuthProvider>
    </ErrorBoundary>
  </StrictMode>
);
