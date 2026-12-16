import React, { useState } from 'react';
import { CheckCircle2, Download, RefreshCw, ShieldCheck, X } from 'lucide-react';
import {
  applyOtaUpdateAndReload,
  checkForAppUpdate,
  getCurrentBuildInfo,
  isNativeCapacitorApp,
  loadCustomUpdateUrl,
  RemoteVersionInfo,
  saveCustomUpdateUrl,
} from '../utils/updater';

interface UpdateModalProps {
  open: boolean;
  updateAvailable: RemoteVersionInfo | null;
  sourceUrl: string;
  onClose: () => void;
  onUpdateFound: (remote: RemoteVersionInfo, url: string) => void;
}

export const UpdateModal: React.FC<UpdateModalProps> = ({
  open,
  updateAvailable,
  sourceUrl,
  onClose,
  onUpdateFound,
}) => {
  const current = getCurrentBuildInfo();
  const [customUrl, setCustomUrl] = useState(() => loadCustomUpdateUrl());
  const [checking, setChecking] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const isNative = isNativeCapacitorApp();

  if (!open) return null;

  const handleManualCheck = async () => {
    setChecking(true);
    setStatusMsg(null);
    saveCustomUpdateUrl(customUrl);
    const res = await checkForAppUpdate(customUrl);
    setChecking(false);
    if (res.hasUpdate && res.remote) {
      onUpdateFound(res.remote, res.sourceUrl);
      setStatusMsg(`New version ${res.remote.version} found!`);
    } else if (res.remote) {
      setStatusMsg('You already have the latest version installed.');
    } else {
      setStatusMsg(
        isNative && !customUrl.trim()
          ? 'Paste your GitHub Pages or PC Wi-Fi URL below to enable 1-tap update checks.'
          : 'Could not reach update server right now (offline or URL unreachable).'
      );
    }
  };

  const handleOkUpdate = async () => {
    setUpdating(true);
    setStatusMsg(null);
    const res = await applyOtaUpdateAndReload(sourceUrl);
    if (!res.ok) {
      setUpdating(false);
      setStatusMsg(res.error ?? 'Could not install update.');
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="builder-sec-head" style={{ marginBottom: 0 }}>
          <div className="modal-title">
            <RefreshCw size={20} className={updateAvailable ? 'text-green' : ''} />
            <h3>{updateAvailable ? 'App Update Available!' : 'App Updates'}</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        {updateAvailable ? (
          <>
            <p className="modal-desc">
              A newer version of <strong>GUJCET 2027 Pro</strong> is ready ({updateAvailable.version}, built{' '}
              {new Date(updateAvailable.builtAt).toLocaleString()}).
            </p>
            {updateAvailable.notes && (
              <div className="status-banner" style={{ fontSize: '13px', marginBottom: '10px' }}>
                <strong>What&apos;s New:</strong> {updateAvailable.notes}
              </div>
            )}
            <div className="feedback-ok" style={{ fontSize: '13px' }}>
              <ShieldCheck size={16} />
              <span>
                Your Correction Notebook, Topics to Clear, Bookmarks & Test History remain 100% safe.
              </span>
            </div>
            {sourceUrl && (
              <p className="muted-text" style={{ fontSize: '12px' }}>
                Source: <code>{sourceUrl}</code>
              </p>
            )}
            {statusMsg && (
              <div className="status-banner" style={{ fontSize: '13px' }}>
                {statusMsg}
              </div>
            )}
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={onClose} disabled={updating}>
                Later
              </button>
              <button className="btn btn-primary" onClick={handleOkUpdate} disabled={updating}>
                <Download size={15} />
                {updating ? 'Updating…' : 'OK — Update Now'}
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="modal-desc">
              Current version: <strong>v{current.version}</strong> (<code>{current.buildId}</code>).
            </p>
            <div className="form-group">
              <label>Update Server URL (Optional: GitHub Pages or PC Wi-Fi URL)</label>
              <input
                type="url"
                className="input"
                placeholder="e.g. https://yourname.github.io/gujcet-2027-prep"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
              />
            </div>
            {statusMsg && (
              <div className="status-banner" style={{ fontSize: '13px' }}>
                <CheckCircle2 size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                {statusMsg}
              </div>
            )}
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
              <button
                className="btn btn-primary"
                onClick={handleManualCheck}
                disabled={checking}
              >
                <RefreshCw size={15} />
                {checking ? 'Checking…' : 'Check for Updates'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
