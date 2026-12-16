import React, { useEffect, useState } from 'react';
import {
  Check,
  Cloud,
  Copy,
  Download,
  LogOut,
  ShieldCheck,
  Upload,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { UserAccount } from '../types/exam';
import { importAccountFromTextOrJson, loadAllAccounts } from '../utils/auth';
import {
  buildAccountPayload,
  encodeSyncCode,
  loadCloudSyncUrl,
  saveCloudSyncUrl,
  syncAccountTwoWay,
} from '../utils/cloudSync';

interface AccountModalProps {
  open: boolean;
  account: UserAccount;
  onClose: () => void;
  onSignOut: () => void;
  onImportComplete: () => void;
  onSyncComplete?: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  account,
  onClose,
  onSignOut,
  onImportComplete,
  onSyncComplete,
}) => {
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [cloudUrl, setCloudUrl] = useState(() => loadCloudSyncUrl());
  const [syncingCloud, setSyncingCloud] = useState(false);

  useEffect(() => {
    if (open) {
      setCloudUrl(loadCloudSyncUrl());
    }
  }, [open]);

  const allAccounts = loadAllAccounts();
  const otherAccounts = allAccounts.filter((a) => a.id !== account.id);

  if (!open) return null;

  const handleCopySyncCode = async () => {
    const payload = buildAccountPayload(account);
    const code = encodeSyncCode(payload);
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setSyncNotice(
        `Copied Account Sync Code for ${account.name} (@${account.username})! Send it to your phone (WhatsApp/Notes) and paste it in Sign In → "Import from PC".`
      );
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setSyncNotice('Could not auto-copy. Use "Export Account File" below instead.');
    }
  };

  const handleExportAccount = () => {
    const payload = buildAccountPayload(account);
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gujcet-${account.username}-account-sync-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSyncNotice(
      `Downloaded Account Sync File for @${account.username} (includes login + all progress). Import it on your phone via Sign In → "Import from PC".`
    );
  };

  const handleImportAccount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importAccountFromTextOrJson(String(reader.result ?? ''));
      if (res.ok && res.account) {
        setSyncNotice(`Imported @${res.account.username} cleanly.`);
        onImportComplete();
      } else {
        setSyncNotice(res.error ?? 'Could not import sync file.');
      }
    };
    reader.readAsText(file);
  };

  const handleCloudSyncNow = async () => {
    setSyncingCloud(true);
    setSyncNotice(null);
    saveCloudSyncUrl(cloudUrl);
    const res = await syncAccountTwoWay(account, cloudUrl);
    setSyncingCloud(false);
    if (res.ok && res.appliedFromCloud) {
      onSyncComplete?.();
    }
    setSyncNotice(res.message);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card" style={{ maxWidth: '500px' }}>
        <div className="builder-sec-head" style={{ marginBottom: 0 }}>
          <div className="modal-title">
            <User size={20} />
            <h3>Account Profile & Sync</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="account-profile-box">
          <div className="account-avatar-lg">
            {account.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <strong>{account.name}</strong>
            <div className="muted-text">@{account.username}</div>
          </div>
        </div>

        <div className="feedback-ok" style={{ fontSize: '12.5px' }}>
          <ShieldCheck size={16} />
          <span>
            Progress, Correction Notebook, Weak Topics & History are saved exclusively for{' '}
            <strong>@{account.username}</strong>.
          </span>
        </div>

        <div className="form-group">
          <label>Transfer / Sync This Account to Phone or PC</label>
          <div className="btn-row">
            {account.id !== 'guest' && (
              <button className="btn btn-primary btn-sm" onClick={handleCopySyncCode}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied Sync Code!' : 'Copy Account Sync Code'}
              </button>
            )}
            <button className="btn btn-secondary btn-sm" onClick={handleExportAccount}>
              <Download size={14} />
              Export Account File
            </button>
            <label className="btn btn-secondary btn-sm">
              <Upload size={14} />
              Import Sync File
              <input
                type="file"
                accept=".json,application/json"
                hidden
                onChange={handleImportAccount}
              />
            </label>
          </div>
        </div>

        {account.id !== 'guest' && (
          <div className="form-group">
            <label>Automatic Cloud Sync URL (Optional Firebase RTDB)</label>
            <div className="opt-input-row">
              <input
                type="url"
                className="input"
                placeholder="https://your-project-default-rtdb.firebaseio.com"
                value={cloudUrl}
                onChange={(e) => setCloudUrl(e.target.value)}
              />
              <button
                className="btn btn-secondary btn-sm"
                disabled={syncingCloud || !cloudUrl.trim()}
                onClick={handleCloudSyncNow}
              >
                <Cloud size={14} />
                {syncingCloud ? 'Syncing…' : 'Sync Now'}
              </button>
            </div>
          </div>
        )}

        {syncNotice && (
          <div className="status-banner" style={{ fontSize: '13px' }}>
            {syncNotice}
          </div>
        )}

        {otherAccounts.length > 0 && (
          <div className="muted-text" style={{ fontSize: '12.5px' }}>
            {otherAccounts.length} other account(s) saved on this device. Log out to switch or create another account.
          </div>
        )}

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-danger" onClick={onSignOut}>
            {account.id === 'guest' ? <UserPlus size={15} /> : <LogOut size={15} />}
            {account.id === 'guest' ? 'Sign In / Create Account' : 'Log Out'}
          </button>
        </div>
      </div>
    </div>
  );
};
