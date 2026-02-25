import React, { FormEvent, useState } from 'react';
import type { User } from '../App';

interface LoginResponse {
  token: string;
  user: User;
}

interface Props {
  onAuthenticated: (payload: LoginResponse) => void;
}

export const LoginPanel: React.FC<Props> = ({ onAuthenticated }) => {
  const [email, setEmail] = useState('jane.worker@ssa.gov');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) {
        throw new Error('Invalid credentials');
      }
      const json = (await res.json()) as LoginResponse;
      onAuthenticated(json);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unable to sign in';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="panel" aria-label="Sign in">
      <h2>Sign in to view claims</h2>
      <p className="muted">
        Use the pre-seeded demo accounts to sign in as a case worker or supervisor.
      </p>

      <form onSubmit={handleSubmit} className="form" aria-describedby="login-help">
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <div role="alert" className="status-banner error">
            {error}
          </div>
        )}

        <button type="submit" className="button-primary" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
        <p id="login-help" className="muted">
          Case worker: <code>jane.worker@ssa.gov</code> / <code>Password123!</code> — Supervisor:{' '}
          <code>sam.supervisor@ssa.gov</code> / <code>Password123!</code>
        </p>
      </form>
    </section>
  );
};

