import React, { FormEvent, useState } from 'react';
import type { Case, UserRole } from '../App';

interface Props {
  claim: Case | null;
  userRole: UserRole;
  onChange: () => void;
}

const STATUS_OPTIONS = ['Pending Review', 'In Progress', 'Approved', 'Denied'] as const;

export const CaseDetails: React.FC<Props> = ({ claim, userRole, onChange }) => {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!claim) {
    return <p>Select a claim from the list to see details.</p>;
  }

  const canUpdate = userRole === 'SUPERVISOR';

  async function handleStatusChange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canUpdate) return;
    const formData = new FormData(event.currentTarget);
    const status = formData.get('status')?.toString();
    if (!status) return;

    setSubmitting(true);
    setError(null);
    try {
      const token = window.localStorage.getItem('ssa-demo-token');
      const res = await fetch(`/api/cases/${claim.id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({ status })
      });
      if (!res.ok) {
        throw new Error('Unable to update status');
      }
      onChange();
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unexpected error';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h2>Claim details</h2>
      <dl className="description-list">
        <div>
          <dt>Claimant</dt>
          <dd>{claim.claimantName}</dd>
        </div>
        <div>
          <dt>Benefit type</dt>
          <dd>{claim.benefitType}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{claim.status}</dd>
        </div>
        <div>
          <dt>Submitted</dt>
          <dd>{new Date(claim.submittedAt).toLocaleString()}</dd>
        </div>
        <div>
          <dt>AI priority score</dt>
          <dd>
            {claim.priorityScore != null
              ? `${(claim.priorityScore * 100).toFixed(0)} / 100`
              : 'Not yet scored'}
          </dd>
        </div>
        <div>
          <dt>Flags</dt>
          <dd>{claim.flags?.length ? claim.flags.join(', ') : 'None'}</dd>
        </div>
      </dl>

      {canUpdate ? (
        <form onSubmit={handleStatusChange} className="form">
          <fieldset disabled={submitting}>
            <legend>Supervisor actions</legend>
            <label htmlFor="status">Update status</label>
            <select id="status" name="status" defaultValue={claim.status}>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {error && (
              <div className="status-banner error" role="alert">
                {error}
              </div>
            )}
            <button type="submit" className="button-primary">
              {submitting ? 'Saving…' : 'Save status'}
            </button>
          </fieldset>
        </form>
      ) : (
        <p className="muted">Only supervisors can update claim status.</p>
      )}
    </div>
  );
};

