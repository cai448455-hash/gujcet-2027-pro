import React, { useState } from 'react';
import {
  Download,
  LogOut,
  ShieldCheck,
  Upload,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { UserAccount } from '../types/exam';
import { loadAllAccounts } from '../utils/auth';
import { exportAllBackupData, importAllBackupData } from '../utils/storage';

interface AccountModalProps {
  open: boolean;
  account: UserAccount;
  onClose: () => void;
  onSignOut: () => void;
  onImportComplete: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  account,
  onClose,
  onSignOut,
  onImportComplete,
}) => {
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const allAccounts = loadAllAccounts();
  const otherAccounts = allAccounts.filter((a) => a.id !== account.id);

  if (!open) return null;

  const handleExportAccount = () => {
    const json = exportAllBackupData(account.username);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gujcet-${account.username}-sync-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSyncNotice(
      `Exported sync file for "${account.username}". Import it after signing into the same account on your phone or PC.`
    );
  };

  const handleImportAccount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importAllBackupData(String(reader.result ?? ''), account.username);
      setSyncNotice(res.message);
      if (res.ok) {
        onImportComplete();
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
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
          <label>Sync This Account Across Devices (PC ↔ Phone)</label>
          <div className="btn-row">
            <button className="btn btn-secondary btn-sm" onClick={handleExportAccount}>
              <Download size={14} />
              Export Account Sync
            </button>
            <label className="btn btn-secondary btn-sm">
              <Upload size={14} />
              Import Into @{account.username}
              <input
                type="file"
                accept=".json,application/json"
                hidden
                onChange={handleImportAccount}
              />
            </label>
          </div>
        </div>

        {syncNotice && (
          <div className="status-banner" style={{ fontSize: '13px' }}>
            {syncNotice}
          </div>
        )}

        {otherAccounts.length > 0 && (
          <div className="muted-text" style={{ fontSize: '12.5px' }}>
            {otherAccounts.length} other account(s) saved on this device. Sign out to switch or create another account.
          </div>
        )}

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-danger" onClick={onSignOut}>
            {account.id === 'guest' ? <UserPlus size={15} /> : <LogOut size={15} />}
            {account.id === 'guest' ? 'Sign In / Create Account' : 'Sign Out / Switch Account'}
          </button>
        </div>
      </div>
    </div>
  );
};
