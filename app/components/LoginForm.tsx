'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, type Role } from '../context/AuthContext';

interface LoginFormProps {
  role: Role;
  title: string;
  subtitle: string;
  /** Where to send the user after a successful sign-in. */
  redirectTo?: string;
  footnote?: string;
}

export default function LoginForm({ role, title, subtitle, redirectTo, footnote }: LoginFormProps) {
  const { signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }

    setSubmitting(true);
    const result = signIn(email, password, role);
    if (!result.ok) {
      setError(result.error);
      setSubmitting(false);
      return;
    }
    if (redirectTo) router.replace(redirectTo);
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <div className="auth-brand">
          <span className="auth-brand-mark">B</span>
          <span className="auth-brand-name">
            BFS<span className="auth-brand-suffix">CRM</span>
          </span>
        </div>

        <h1 className="auth-title">{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>

        <label className="auth-field">
          <span className="auth-label">Email</span>
          <input
            className="auth-input"
            type="email"
            name="email"
            autoComplete="username"
            placeholder="name@bfs.ae"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="auth-field">
          <span className="auth-label">Password</span>
          <input
            className="auth-input"
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {error && <div className="auth-error" role="alert">{error}</div>}

        <button className="auth-submit" type="submit" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>

        {footnote && <p className="auth-footnote">{footnote}</p>}
      </form>
    </div>
  );
}
