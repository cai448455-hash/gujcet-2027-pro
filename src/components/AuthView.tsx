import React, { useState } from 'react';
import {
  AlertCircle,
  GraduationCap,
  LogIn,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { UserAccount } from '../types/exam';
import {
  continueAsGuest,
  createAccount,
  loadAllAccounts,
  signInAccount,
} from '../utils/auth';
import { hasLegacyGuestProgress } from '../utils/storage';

interface AuthViewProps {
  onAuthenticated: (account: UserAccount) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onAuthenticated }) => {
  const existingAccounts = loadAllAccounts();
  const hasGuestData = hasLegacyGuestProgress();

  const [mode, setMode] = useState<'signin' | 'signup'>(
    existingAccounts.length > 0 ? 'signin' : 'signup'
  );
  const [name, setName] = useState('');
  const [username, setUsername] = useState(
    existingAccounts[0]?.username ?? ''
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [importGuest, setImportGuest] = useState(hasGuestData && existingAccounts.length === 0);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'signup') {
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      const res = createAccount({
        name,
        username,
        password,
        importGuestProgress: importGuest,
      });
      if (!res.ok || !res.account) {
        setError(res.error ?? 'Could not create account.');
        return;
      }
      onAuthenticated(res.account);
    } else {
      const res = signInAccount(username, password);
      if (!res.ok || !res.account) {
        setError(res.error ?? 'Sign in failed.');
        return;
      }
      onAuthenticated(res.account);
    }
  };

  return (
    <div className="auth-shell">
      <div className="card auth-card">
        <div className="auth-brand">
          <div className="brand-logo">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1>GUJCET 2027 Pro</h1>
            <p className="muted-text">
              Sign in or create an account so each student keeps separate progress, Correction Notebook & Test History.
            </p>
          </div>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={`pill-btn ${mode === 'signin' ? 'active' : ''}`}
            onClick={() => {
              setMode('signin');
              setError(null);
            }}
          >
            <LogIn size={14} />
            Sign In
          </button>
          <button
            type="button"
            className={`pill-btn ${mode === 'signup' ? 'active' : ''}`}
            onClick={() => {
              setMode('signup');
              setError(null);
            }}
          >
            <UserPlus size={14} />
            Create Account
          </button>
        </div>

        {mode === 'signin' && existingAccounts.length > 0 && (
          <div className="saved-accounts-box">
            <small className="muted-text">Saved Accounts on This Device:</small>
            <div className="btn-row" style={{ marginTop: '6px' }}>
              {existingAccounts.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  className={`pill-btn ${username === acc.username ? 'active' : ''}`}
                  onClick={() => {
                    setUsername(acc.username);
                    setError(null);
                  }}
                >
                  <UserCheck size={13} />
                  {acc.name} (@{acc.username})
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'signup' && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                className="input"
                placeholder="e.g., Aarav Patel"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Username or Email</label>
            <input
              type="text"
              className="input"
              placeholder="e.g., aarav2027 or aarav@gmail.com"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="input"
              placeholder={mode === 'signup' ? 'At least 4 characters' : 'Enter password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {mode === 'signup' && (
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                className="input"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          )}

          {mode === 'signup' && hasGuestData && (
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={importGuest}
                onChange={(e) => setImportGuest(e.target.checked)}
              />
              <span>Move existing guest progress on this device into this account</span>
            </label>
          )}

          {error && (
            <div className="feedback-err" style={{ fontSize: '13px', alignItems: 'center' }}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-full">
            {mode === 'signup' ? (
              <>
                <UserPlus size={16} /> Create Account & Start
              </>
            ) : (
              <>
                <LogIn size={16} /> Sign In to Account
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          <div className="muted-text" style={{ fontSize: '12px', display: 'flex', gap: '6px', alignItems: 'center' }}>
            <ShieldCheck size={14} />
            <span>Each account keeps strictly isolated progress & sync files.</span>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onAuthenticated(continueAsGuest())}
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
};
