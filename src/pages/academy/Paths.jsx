import React from 'react';
import { useParams } from 'react-router-dom';
import { SearchX, Clock } from 'lucide-react';
import { IconTile, Prerequisites } from '@/components/academy/ui/bits';
import { CourseCard, LearningPathCard, pathPrereqItems } from '@/components/academy/ui/cards';
import { Card, EmptyState, PageContainer, PageHeader, ProgressBar, SectionHeader, StatusBadge } from '@/components/ui-glass';
import { PATHS, getPath, getCourse, formatMinutes, pathMinutes, localizePath } from '@/data/catalog';
import { useAcademy } from '@/lib/academy';
import { pathProgress, pathStatus } from '@/lib/progress/engine';
import useDocumentTitle from '@/hooks/useDocumentTitle';
import Seo, { breadcrumbLd } from '@/components/Seo';
import { useLanguage } from '@/i18n/LanguageContext';
import { seoFor } from '@/seo/localizedSeo';

// Paths you're on come first, then untouched ones, then finished ones. Paths without courses yet
// are not listed.
const ORDER = { 'in-progress': 0, 'not-started': 1, completed: 2 };

export function PathsIndex() {
  const { t, lang } = useLanguage();
  useDocumentTitle('Career Paths · Road to CISSP');
  const state = useAcademy();
  const paths = PATHS.filter((p) => pathStatus(state, p) !== 'coming-soon').sort(
    (a, b) => ORDER[pathStatus(state, a)] - ORDER[pathStatus(state, b)],
  );
  const upcoming = PATHS.filter((p) => pathStatus(state, p) === 'coming-soon');
  return (
    <PageContainer>
      <Seo
        {...seoFor(lang, '/academy/paths', {
          title: 'Career paths — role-based routes to the CISSP · Road to CISSP',
          description: 'Each path is a set of courses toward a role. Every path is open from the start; its prerequisites tell you which background makes it easier.',
        })}
      />
      <PageHeader
                breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('catalog.careerPaths') }]}
        title={t('catalog.careerPaths')}
        description={t('catalog.pathsText')}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {paths.map((path) => (
          <LearningPathCard key={path.slug} state={state} path={path} headingAs="h2" />
        ))}
      </div>
      {upcoming.length > 0 && (
        <p className="mt-8 flex items-start gap-2 text-small text-ink-2">
          <Clock size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          {t('catalog.inDevelopment', { names: upcoming.map((p) => localizePath(p, lang).title).join(', ') })}
        </p>
      )}
    </PageContainer>
  );
}

export function PathDetail() {
  const { t, tn, tOr, lang } = useLanguage();
  const { slug } = useParams();
  const state = useAcademy();
  const path = localizePath(getPath(slug), lang);

  if (!path) {
    return (
      <PageContainer>
        {/* Unknown path slugs serve HTTP 200 from the SPA shell (soft 404),
            so this state must at least tell crawlers not to index it. */}
        <Seo
          title="Career path not found · Road to CISSP"
          description="This career path does not exist on Road to CISSP. Browse all career paths to find the route you were looking for."
          path={`/academy/paths/${slug}`}
          robots="noindex"
        />
        <EmptyState icon={SearchX} title={t('catalog.pathNotFound')} text={t('catalog.renamed')} to="/academy/paths" action={t('catalog.seeAllPaths')} buttonVariant="plain" />
      </PageContainer>
    );
  }
  const courses = path.courses.map(getCourse).filter(Boolean);
  const status = pathStatus(state, path);
  const prereqs = pathPrereqItems(state, path, lang);
  const someUnmet = ['required', 'recommended'].some((kind) => prereqs[kind].some((p) => !p.met));
  const crumbs = [{ label: t('nav.home'), to: '/' }, { label: t('catalog.careerPaths'), to: '/academy/paths' }, { label: path.title }];
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbLd(crumbs.map((c) => ({ name: c.label, ...(c.to ? { path: c.to } : {}) })))],
  };

  if (!courses.length) {
    return (
      <PageContainer>
        <Seo
          title={`${path.title} · Career path · Road to CISSP`}
          description={path.summary}
          path={`/academy/paths/${slug}`}
          jsonLd={breadcrumbJsonLd}
        />
        <PageHeader breadcrumbs={crumbs} eyebrow={t('catalog.difficultyPath', { level: tOr(`common.level.${String(path.difficulty).toLowerCase()}`, path.difficulty) })} title={path.title} description={path.summary} />
        <EmptyState icon={Clock} title={t('catalog.coursesComingSoon')} text={t('catalog.pathInDev')} to="/academy/paths" action={t('catalog.seeOtherPaths')} buttonVariant="plain" />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Seo
        title={`${path.title} · Career path · Road to CISSP`}
        description={path.summary}
        path={`/academy/paths/${slug}`}
        jsonLd={breadcrumbJsonLd}
      />
      <PageHeader breadcrumbs={crumbs} eyebrow={t('catalog.difficultyPath', { level: tOr(`common.level.${String(path.difficulty).toLowerCase()}`, path.difficulty) })} title={path.title} description={path.summary} />

      <Card variant="flat">
        <div className="flex items-start justify-between gap-3">
          <IconTile icon={path.icon} color={path.color} />
          <StatusBadge status={status} />
        </div>
        <p className="mt-4 text-small text-ink-2">
          {tn('common.courses', courses.length)} · {formatMinutes(pathMinutes(path))}
        </p>
        <ProgressBar className="mt-2" value={pathProgress(state, path)} label={t('common.progressOf', { title: path.title })} tone="ink" />
      </Card>

      <section aria-labelledby="path-courses" className="mt-12">
        <SectionHeader id="path-courses" title={t('catalog.coursesInOrder')} />
        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.slug} state={state} course={course} />
          ))}
        </div>
      </section>

      <section aria-labelledby="path-prereqs" className="mt-12">
        <SectionHeader id="path-prereqs" title={t('common.beforeYouStart')} />
        <Prerequisites items={prereqs} />
        {someUnmet && (
          <p className="mt-4 max-w-reading text-body text-ink-2">
            {t('catalog.noneLocked')}
          </p>
        )}
      </section>
    </PageContainer>
  );
}
