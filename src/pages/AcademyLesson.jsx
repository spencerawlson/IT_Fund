import React from 'react';
import { useParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { EmptyState } from '@/components/ui-glass';
import LessonPlayer from '@/components/academy/lesson/LessonPlayer';
import { getTrack, getDeck } from '@/data/academy';
import { useSubscription, isDeckFree } from '@/lib/subscription';
import UpgradePrompt from '@/components/UpgradePrompt';
import Seo from '@/components/Seo';
import { useLanguage } from '@/i18n/LanguageContext';
import { localizeTrack, localizeLesson } from '@/data/catalog';

export default function AcademyLesson() {
  const { t, lang } = useLanguage();
  const { trackId, deckId } = useParams();
  const track = localizeTrack(getTrack(trackId), lang);
  const deck = localizeLesson(getDeck(deckId), lang);
  const { subscribed, loading: subLoading } = useSubscription();

  // Every lesson is open, so a bad URL is the only thing left to handle. The key matters because
  // a "Next lesson" link reuses this route: remount for a fresh session.
  // Guided lessons were the one practice surface without a paywall gate: a
  // premium deck's questions come from the entitled content API, so a
  // non-subscriber is stopped here instead of loading an empty lesson.
  const body =
    !track || !deck || deck.trackId !== track.id ? (
      <Message title={t('lesson.notFound')} href="/app" link={t('common.backToHome')} />
    ) : !subLoading && !subscribed && !isDeckFree(deck.id) ? (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <UpgradePrompt what={t('lesson.lessonWhat', { title: deck.title })} />
      </div>
    ) : (
      <LessonPlayer key={deck.id} track={track} deck={deck} />
    );

  // App surface, not a content page: the canonical lesson URL is
  // /academy/lessons/:id (see LessonView) — keep this player out of the index.
  return (
    <div className="min-h-[100dvh] text-ink-1">
      <Seo
        robots="noindex"
        title={deck ? t('lesson.documentTitle', { title: deck.title }) : t('lesson.documentTitlePlain')}
        path={`/academy/${trackId}/lesson/${deckId}`}
      />
      {body}
    </div>
  );
}

function Message({ title, text, href, link }) {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center px-4">
      <EmptyState icon={SearchX} title={title} text={text} to={href} action={link} />
    </div>
  );
}
