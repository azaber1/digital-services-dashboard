import React, { useEffect, useState } from 'react';
import { DashboardLayout } from './components/DashboardLayout';
import { LoginPanel } from './components/LoginPanel';
import { CaseList } from './components/CaseList';
import { CaseDetails } from './components/CaseDetails';
import { AnalyticsPanel } from './components/AnalyticsPanel';

export type UserRole = 'CASE_WORKER' | 'SUPERVISOR';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Case {
  id: string;
  claimantName: string;
  benefitType: string;
  status: string;
  submittedAt: string;
  priorityScore?: number;
  flags?: string[];
}

interface AnalyticsResponse {
  generatedAt: string;
  total: number;
  items: Case[];
}

export const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [cases, setCases] = useState<Case[]>([]);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setCases([]);
      setAnalytics(null);
      return;
    }
    void refreshData();
  }, [token]);

  async function refreshData() {
    setLoading(true);
    setError(null);
    try {
      const [casesRes, analyticsRes] = await Promise.all([
        fetch('/api/cases', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch('/api/analytics/prioritized-cases', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);
      if (!casesRes.ok) {
        throw new Error('Failed to load cases');
      }
      if (!analyticsRes.ok) {
        throw new Error('Failed to load analytics');
      }
      const casesJson = (await casesRes.json()) as Case[];
      const analyticsJson = (await analyticsRes.json()) as AnalyticsResponse;
      setCases(casesJson);
      setAnalytics(analyticsJson);
      if (!selectedCaseId && casesJson.length > 0) {
        setSelectedCaseId(casesJson[0].id);
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unexpected error loading data';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setUser(null);
    setToken(null);
    setCases([]);
    setAnalytics(null);
    setSelectedCaseId(null);
  }

  const selectedCase = cases.find((c) => c.id === selectedCaseId) || null;

  return (
    <DashboardLayout
      user={user}
      onLogout={handleLogout}
      isLoading={loading}
      error={error}
      onRetry={token ? refreshData : undefined}
    >
      {!user || !token ? (
        <LoginPanel
          onAuthenticated={(payload) => {
            setUser(payload.user);
            setToken(payload.token);
          }}
        />
      ) : (
        <div className="dashboard-grid" aria-label="Claims dashboard content">
          <section aria-label="Claims list" className="panel">
            <CaseList
              cases={cases}
              selectedId={selectedCaseId}
              onSelect={setSelectedCaseId}
            />
          </section>
          <section aria-label="Claim details" className="panel">
            <CaseDetails claim={selectedCase} userRole={user.role} onChange={refreshData} />
          </section>
          <section aria-label="AI analytics" className="panel">
            <AnalyticsPanel analytics={analytics} />
          </section>
        </div>
      )}
    </DashboardLayout>
  );
};

