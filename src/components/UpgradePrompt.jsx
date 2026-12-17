import React from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Button, Card } from '@/components/ui-glass';
import { useAuth } from '@/lib/AuthContext';
import { FREE_LABS } from '@/lib/subscription';
import { labTitle } from '@/data/deckLabs';
import { useLanguage } from '@/i18n/LanguageContext';

// Friendly paywall: shown where premium content is gated, never a dead end.
// Signed-out visitors get the pricing page (and a sign-in button); signed-in
// users go to their account page, where the subscription card subscribes.
export default function UpgradePrompt({ what }) {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  // Name the free labs here too: a visitor who just hit the paywall should
  // know exactly which labs they can try with no plan (Spencer, 2026-11-16).
  const freeLabs = [...FREE_LABS].map((labId) => ({ labId, title: labTitle(labId) }));
  return (
    <Card level={2} padding="lg" className="text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-black/[0.04]">
        <Lock size={22} className="text-ink-2" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-heading font-semibold text-ink-1">{t('lesson.premium')}</h2>
      <p className="mx-auto mt-2 max-w-md text-body text-ink-2">
        {t('lesson.premiumText', { what: what || t('lesson.thisContent') })}
      </p>
      <p className="mx-auto mt-3 max-w-md text-small text-ink-2">
        {t('lesson.tryFreeLab')}{' '}
        {freeLabs.map((lab, i) => (
          <span key={lab.labId}>
            {i > 0 && ' · '}
            <Link to={`/labs/${lab.labId}`} className="font-semibold text-ink-1 underline decoration-black/30 underline-offset-2 hover:decoration-black/60">
              {lab.title}
            </Link>
          </span>
        ))}
        .
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {isAuthenticated ? (
          <Button to="/signin">{t('lesson.subscribe')}</Button>
        ) : (
          <>
            <Button to="/pricing">{t('lesson.seePlans')}</Button>
            <Button variant="ghost" to="/signin">{t('nav.signIn')}</Button>
          </>
        )}
      </div>
    </Card>
  );
}
