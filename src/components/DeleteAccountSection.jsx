import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button, Card, CardHeader } from '@/components/ui-glass';
import { deleteOwnAccount } from '@/api/account';
import { useLanguage } from '@/i18n/LanguageContext';

// Self-service account deletion (App Store Guideline 5.1.1(v)).
// Two-step confirm, following the admin DeleteAccountConfirm pattern: the
// first click only opens the confirm step; the delete itself needs the
// second click. The account page passes onDeleted (sign out + go home);
// without it, the fallback is a plain navigation home.
//
// Apple subscriptions: the backend tracks an App Store subscription on
// the same subscriptions row (provider="apple", backend/account.py) and
// marks it canceled when the account is deleted — but deleting here
// cannot cancel the subscription itself, because only the user can do
// that, in iOS Settings. The confirm step says so plainly and tells the
// user to cancel in Settings first, so Apple does not charge them again
// after the account is gone.
export function DeleteAccountSection({ onDeleted } = {}) {
  const { t } = useLanguage();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const handleDelete = async () => {
    setBusy(true);
    setError(null);
    try {
      await deleteOwnAccount();
      if (onDeleted) onDeleted();
      else window.location.assign('/');
    } catch (err) {
      setError(err.detail || err.message || t('settings.deleteFailed'));
      setBusy(false);
    }
  };

  return (
    <Card level={2} padding="lg" className="mt-6">
      <CardHeader
        title={t('settings.deleteTitle')}
        description={t('settings.deleteDesc')}
      />
      {!confirming ? (
        <>
          <p className="mt-3 text-body text-ink-2">
            {t('settings.deleteText')}
          </p>
          <div className="mt-5">
            <Button variant="secondary" icon={Trash2} className="text-red-700" onClick={() => setConfirming(true)}>
              {t('settings.deleteTitle')}
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="mt-3 font-semibold text-ink-1">{t('settings.deleteConfirmTitle')}</p>
          <p className="mt-2 text-body text-ink-2">
            {t('settings.deleteConfirmText')}
          </p>
          <p className="mt-2 text-body text-ink-2">
            {t('settings.deleteAppleText')}
          </p>
          {error && (
            <p role="alert" className="mt-3 text-small text-danger">
              {error}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              variant="secondary"
              icon={Trash2}
              className="text-red-700"
              loading={busy}
              disabled={busy}
              onClick={handleDelete}
            >
              {busy ? t('settings.deleting') : t('settings.yesDelete')}
            </Button>
            <Button variant="ghost" disabled={busy} onClick={() => { setConfirming(false); setError(null); }}>
              {t('common.cancel')}
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}
