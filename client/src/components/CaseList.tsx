import React from 'react';
import type { Case } from '../App';

interface Props {
  cases: Case[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const CaseList: React.FC<Props> = ({ cases, selectedId, onSelect }) => {
  if (!cases.length) {
    return <p>No claims available yet. Sign in and ensure the API is running.</p>;
  }

  return (
    <div>
      <h2 id="claims-heading">Claims</h2>
      <table className="data-table" aria-labelledby="claims-heading">
        <thead>
          <tr>
            <th scope="col">Claimant</th>
            <th scope="col">Benefit type</th>
            <th scope="col">Status</th>
            <th scope="col">Submitted</th>
            <th scope="col">Priority</th>
          </tr>
        </thead>
        <tbody>
          {cases.map((c) => (
            <tr
              key={c.id}
              className={c.id === selectedId ? 'selected' : ''}
              onClick={() => onSelect(c.id)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(c.id);
                }
              }}
            >
              <td>{c.claimantName}</td>
              <td>{c.benefitType}</td>
              <td>{c.status}</td>
              <td>{new Date(c.submittedAt).toLocaleDateString()}</td>
              <td>{c.priorityScore != null ? (c.priorityScore * 100).toFixed(0) + '%' : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

