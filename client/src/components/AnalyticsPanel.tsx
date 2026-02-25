import React from 'react';
import type { Case } from '../App';

interface AnalyticsResponse {
  generatedAt: string;
  total: number;
  items: Case[];
}

interface Props {
  analytics: AnalyticsResponse | null;
}

export const AnalyticsPanel: React.FC<Props> = ({ analytics }) => {
  if (!analytics) {
    return (
      <div>
        <h2>AI insights</h2>
        <p className="muted">Sign in to see AI-prioritized claims.</p>
      </div>
    );
  }

  const topThree = analytics.items.slice(0, 3);

  return (
    <div>
      <h2>AI insights</h2>
      <p className="muted">
        This demo uses a rules-based engine to simulate how AI could prioritize cases based on wait
        time, benefit type, and flags like vulnerability or impact. In production you could plug in
        a true ML model here.
      </p>

      <p aria-label="Analytics summary">
        Generated at {new Date(analytics.generatedAt).toLocaleTimeString()} — {analytics.total}{' '}
        total claims.
      </p>

      <ol>
        {topThree.map((c) => (
          <li key={c.id}>
            <strong>{c.claimantName}</strong> ({c.benefitType}) — priority{' '}
            {c.priorityScore != null ? (c.priorityScore * 100).toFixed(0) : 'N/A'}
          </li>
        ))}
      </ol>
    </div>
  );
};

