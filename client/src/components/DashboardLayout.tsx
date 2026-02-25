import React from 'react';
import type { User } from '../App';

interface Props {
  user: User | null;
  onLogout: () => void;
  isLoading: boolean;
  error: string | null;
  onRetry?: () => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<Props> = ({
  user,
  onLogout,
  isLoading,
  error,
  onRetry,
  children
}) => {
  return (
    <div className="app-root">
      <header className="app-header">
        <div>
          <h1>SSA Digital Services Dashboard</h1>
          <p className="app-subtitle">
            Demo claims and benefits management app (Node + React + AI-style analytics)
          </p>
        </div>
        <div className="user-area" aria-label="User information">
          {user ? (
            <>
              <div>
                <div className="user-name">{user.name}</div>
                <div className="user-role">{user.role}</div>
              </div>
              <button type="button" className="button-secondary" onClick={onLogout}>
                Sign out
              </button>
            </>
          ) : (
            <span aria-live="polite">Not signed in</span>
          )}
        </div>
      </header>

      <main className="app-main" aria-busy={isLoading}>
        {isLoading && (
          <div className="status-banner" role="status" aria-live="polite">
            Loading latest data…
          </div>
        )}
        {error && (
          <div className="status-banner error" role="alert">
            <span>{error}</span>
            {onRetry && (
              <button type="button" className="button-secondary" onClick={onRetry}>
                Retry
              </button>
            )}
          </div>
        )}
        {children}
      </main>

      <footer className="app-footer">
        <small>
          Demo application for SSA Node/React Full Stack Web Application Developer — focuses on
          REST APIs, React UI, accessibility, and AI-style analytics.
        </small>
      </footer>
    </div>
  );
};

