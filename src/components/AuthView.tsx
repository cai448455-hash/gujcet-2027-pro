import React, { useState } from 'react';
import {
  AlertCircle,
  Cloud,
  FileUp,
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
  importAccountFromTextOrJson,
  loadAllAccounts,
  signInWithCloudFallback,
} from '../utils/auth';
import { loadCloudSyncUrl, saveCloudSyncUrl } from '../utils/cloudSync';
import { hasLegacyGuestProgress } from '../utils/storage';

interface AuthViewProps {
  onAuthenticated: (account: UserAccount) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onAuthenticated }) => {
  const existingAccounts = loadAllAccounts();
  const hasGuestData = hasLegacyGuestProgress();

  const [mode, setMode] = useState<'signin' | 'signup' | 'import' | 'cloud'>(
    existingAccounts.length > 0 ? 'signin' : 'signup'
  );
  const [name, setName] = useState('');
  const [username, setUsername] = useState(
    existingAccounts[0]?.username ?? ''
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [importGuest, setImportGuest] = useState(hasGuestData && existingAccounts.length === 0);
  const [syncInput, setSyncInput] = useState('');
  const [cloudUrl, setCloudUrl] = useState(() => loadCloudSyncUrl());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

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
    } else if (mode === 'signin') {
      setBusy(true);
      const res = await signInWithCloudFallback(username, password);
      setBusy(false);
      if (!res.ok || !res.account) {
        setError(
          res.error === 'Account not found on this device.'
            ? 'Account not found on this device. If you created it on your PC, use "Import from PC" above or set up Cloud Sync.'
            : (res.error ?? 'Sign in failed.')
        );
        return;
      }
      onAuthenticated(res.account);
    }
  };

  const handleImportSubmit = () => {
    setError(null);
    const res = importAccountFromTextOrJson(syncInput);
    if (!res.ok || !res.account) {
      setError(res.error ?? 'Could not import account.');
      return;
    }
    onAuthenticated(res.account);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      setSyncInput(content);
      const res = importAccountFromTextOrJson(content);
      if (!res.ok || !res.account) {
        setError(res.error ?? 'Could not import file.');
        return;
      }
      onAuthenticated(res.account);
    };
    reader.readAsText(file);
  };

  const handleSaveCloudUrl = () => {
    saveCloudSyncUrl(cloudUrl);
    setNotice(
      cloudUrl.trim()
        ? 'Cloud Sync URL saved! You can now sign in with any account synced to this cloud database.'
        : 'Cloud Sync URL cleared.'
    );
    setError(null);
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
              Sign in, create an account, or import your PC account so every student keeps separate synced progress.
            </p>
          </div>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={`pill-btn ${mode === 'signin' ? 'active' : ''}`}
            onClick={() => {
              setMode('signin');
              setUsername(existingAccounts[0]?.username ?? '');
              setError(null);
              setNotice(null);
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
              setUsername('');
              setPassword('');
              setConfirmPassword('');
              setError(null);
              setNotice(null);
            }}
          >
            <UserPlus size={14} />
            Create Account
          </button>
          <button
            type="button"
            className={`pill-btn ${mode === 'import' ? 'active' : ''}`}
            onClick={() => {
              setMode('import');
              setError(null);
              setNotice(null);
            }}
          >
            <FileUp size={14} />
            Import from PC
          </button>
          <button
            type="button"
            className={`pill-btn ${mode === 'cloud' ? 'active' : ''}`}
            onClick={() => {
              setMode('cloud');
              setError(null);
              setNotice(null);
            }}
          >
            <Cloud size={14} />
            Cloud Sync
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

        {(mode === 'signin' || mode === 'signup') && (
          <form onSubmit={handleSubmit} className="auth-form">
            {mode === 'signup' && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  className="input"
                  placeholder="e.g., SURAJ HASANI"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>{mode === 'signin' ? 'Username, Email, or Full Name' : 'Username or Email (no spaces)'}</label>
              <input
                type="text"
                className="input"
                placeholder={mode === 'signin' ? 'e.g., suraj or SURAJ HASANI' : 'e.g., suraj2027'}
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

            <button type="submit" className="btn btn-primary btn-full" disabled={busy}>
              {mode === 'signup' ? (
                <>
                  <UserPlus size={16} /> Create Account & Start
                </>
              ) : (
                <>
                  <LogIn size={16} /> {busy ? 'Checking…' : 'Sign In to Account'}
                </>
              )}
            </button>
          </form>
        )}

        {mode === 'import' && (
          <div className="auth-form">
            <p className="muted-text" style={{ fontSize: '13px' }}>
              Created your account on PC (e.g. <strong>SURAJ HASANI</strong>)? On PC open{' '}
              <strong>Account Profile → Copy Account Sync Code</strong> (or <strong>Export Account File</strong>), send it to your phone, and paste or upload it here!
            </p>
            <label className="btn btn-secondary btn-full">
              <FileUp size={15} />
              Upload Account Sync File (.json)
              <input
                type="file"
                accept=".json,application/json"
                hidden
                onChange={handleImportFile}
              />
            </label>
            <div className="form-group">
              <label>Or Paste Sync Code (GUJCETSYNC1:...)</label>
              <textarea
                className="input textarea mono"
                rows={4}
                placeholder="Paste GUJCETSYNC1:... code here"
                value={syncInput}
                onChange={(e) => setSyncInput(e.target.value)}
              />
            </div>
            {error && (
              <div className="feedback-err" style={{ fontSize: '13px', alignItems: 'center' }}>
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}
            <button
              type="button"
              className="btn btn-primary btn-full"
              disabled={!syncInput.trim()}
              onClick={handleImportSubmit}
            >
              <FileUp size={15} />
              Import Account & Sign In
            </button>
          </div>
        )}

        {mode === 'cloud' && (
          <div className="auth-form">
            <p className="muted-text" style={{ fontSize: '13px' }}>
              Want automatic login across PC & Phone without transferring files? Paste a free Firebase Realtime Database URL on both devices:
            </p>
            <div className="form-group">
              <label>Firebase Realtime Database URL</label>
              <input
                type="url"
                className="input"
                placeholder="https://your-project-default-rtdb.firebaseio.com"
                value={cloudUrl}
                onChange={(e) => setCloudUrl(e.target.value)}
              />
            </div>
            {notice && <div className="status-banner" style={{ fontSize: '13px' }}>{notice}</div>}
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={handleSaveCloudUrl}
            >
              <Cloud size={15} />
              Save Cloud Sync URL
            </button>
          </div>
        )}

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
