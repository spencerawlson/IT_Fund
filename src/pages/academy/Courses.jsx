import React, { useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Play, Swords, Check, Lock, Search, SearchX, ArrowRight, Library, Route as RouteIcon, Map as MapIcon, Timer } from 'lucide-react';
import { IconTile, PrereqNotice, Prerequisites } from '@/components/academy/ui/bits';
import { CourseCard, LessonList, ModuleList, externalModulePrereqs, modulePrereqItems } from '@/components/academy/ui/cards';
import {
  Button, Card, EmptyState, IconTile as KitIconTile, ListLink, PageContainer, PageHeader, ProgressBar, SectionHeader, StatusBadge,
} from '@/components/ui-glass';
import { getTrack, trackResources } from '@/data/academy';
import {
  COURSES, CERTIFICATIONS, getCourse, getModuleBySlug, pathsForCourse, formatMinutes, courseHref, pathHref, playerHref,
  localizeCourse, localizeModule, localizePath, skillLabel,
} from '@/data/catalog';
import { useAcademy, bossKey, BOSS_PASS_PCT } from '@/lib/academy';
import {
  courseProgress, courseStatus, courseMinutesLeft, nextLessonInCourse, moduleProgress, moduleStatus, isModuleComplete,
  pathPrerequisites, lessonStatus,
} from '@/lib/progress/engine';
import Seo, { breadcrumbLd } from '@/components/Seo';
import { useLanguage } from '@/i18n/LanguageContext';
import { seoFor } from '@/seo/localizedSeo';

const SITE = 'https://www.road2cissp.com';

// Courses you're working on come first, then ones you haven't opened, then the ones you finished.
const ORDER = { 'in-progress': 0, 'not-started': 1, completed: 2 };
const passed = (state, lessons) => lessons.filter((l) => lessonStatus(state, l) === 'completed').length;

// Reference material: the original modules, kept alongside the courses under Learn.
const LIBRARY = [
  { to: '/library', icon: Library, titleKey: 'catalog.lib.allModules', textKey: 'catalog.lib.allModulesText' },
  { to: '/tracks', icon: RouteIcon, titleKey: 'catalog.lib.tracks', textKey: 'catalog.lib.tracksText' },
  { to: '/learning-path', icon: MapIcon, titleKey: 'catalog.lib.principles', textKey: 'catalog.lib.principlesText' },
];

function LibraryTile({ to, icon: Icon, titleKey, textKey }) {
  const { t } = useLanguage();
  return (
    <Card to={to} variant="flat">
      <div className="flex items-start gap-4">
        <KitIconTile icon={Icon} />
        <span className="min-w-0 flex-1">
          <span className="block text-heading text-ink-1">{t(titleKey)}</span>
          <span className="mt-1 block text-small text-ink-2">{t(textKey)}</span>
        </span>
        <ArrowRight size={18} className="mt-1 shrink-0 text-ink-2" aria-hidden="true" />
      </div>
    </Card>
  );
}

// Landing search lands on the index with ?q=: match every word against the
// course title, slug, track, cert names, and skill labels.
const matchesQuery = (course, q, lang = 'en') => {
  const haystack = [
    course.title,
    localizeCourse(course, lang).title,
    course.slug,
    course.trackId,
    ...(course.certifications || []).map((id) => CERTIFICATIONS[id]?.name || id),
    ...(course.skills || []).flatMap((s) => [skillLabel(s), skillLabel(s, lang)]),
  ].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).every((w) => haystack.includes(w));
};

export function CoursesIndex() {
  const { t, tn, lang } = useLanguage();
  const state = useAcademy();
  const [searchParams, setSearchParams] = useSearchParams();
  const q = (searchParams.get('q') || '').trim();
  const all = [...COURSES].sort((a, b) => ORDER[courseStatus(state, a)] - ORDER[courseStatus(state, b)]);
  const courses = q ? all.filter((course) => matchesQuery(course, q, lang)) : all;
  return (
    <PageContainer>
      <Seo
        {...seoFor(lang, '/academy/courses', {
          title: 'Courses — guided tracks from IT fundamentals to the CISSP',
          description: 'Work through structured courses across networking, Security+, Linux, Python, cloud, and the CISSP domains — lessons, cheat sheets, and hands-on labs in each.',
        })}
      />
      <PageHeader
        breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('catalog.courses') }]}
        title={t('catalog.courses')}
        description={t('catalog.coursesText')}
      />
      {/* The landing search lands here with ?q=: live-filter the real
          catalogue by title, cert, and skills. */}
      <form role="search" aria-label={t('catalog.searchCourses')} onSubmit={(e) => e.preventDefault()} className="mb-4">
        <label htmlFor="courses-search" className="sr-only">{t('catalog.searchCourses')}</label>
        <div className="relative max-w-md">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" aria-hidden="true" />
          <input
            id="courses-search"
            type="search"
            value={q}
            onChange={(e) => setSearchParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
            placeholder={t('catalog.searchPlaceholder')}
            className="w-full rounded-control border border-slate-200 bg-white py-2 pl-9 pr-3 text-body text-ink-1 placeholder:text-ink-3 focus:outline-none"
          />
        </div>
      </form>
      {q && (
        <p className="mb-4 text-small text-ink-2" role="status">
          {courses.length === 0
            ? t('catalog.noMatch', { q })
            : tn('catalog.match', courses.length, { q })}{' '}
          <button type="button" onClick={() => setSearchParams({}, { replace: true })} className="font-semibold text-ink-1 underline underline-offset-2">
            {t('common.clearSearch')}
          </button>
        </p>
      )}
      {courses.length === 0 ? (
        <EmptyState icon={SearchX} title={t('catalog.noCourses')} text={t('catalog.noCoursesText', { q })} to="/academy/courses" action={t('common.seeAllCourses')} buttonVariant="plain" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.slug} state={state} course={course} headingAs="h2" />
          ))}
        </div>
      )}

      <section aria-labelledby="course-library" className="mt-12">
        <SectionHeader id="course-library" title={t('catalog.conceptLibrary')} description={t('catalog.libraryText')} />
        <div className="grid gap-4 md:grid-cols-2">
          {LIBRARY.map((t) => <LibraryTile key={t.to} {...t} />)}
        </div>
      </section>

    </PageContainer>
  );
}

function CourseNotFound() {
  const { t } = useLanguage();
  return (
    <PageContainer>
      {/* Unknown course slugs serve HTTP 200 from the SPA shell (soft 404),
          so this state must at least tell crawlers not to index it. */}
      <Seo
        title="Course not found · Road to CISSP"
        description="This course does not exist on Road to CISSP. Browse all courses to find the track you were looking for."
        path="/academy/courses"
        robots="noindex"
      />
      <EmptyState icon={SearchX} title={t('catalog.courseNotFound')} text={t('catalog.renamed')} to="/academy/courses" action={t('common.seeAllCourses')} buttonVariant="plain" />
    </PageContainer>
  );
}

export function CourseDetail() {
  const { t, tOr, lang } = useLanguage();
  const { courseSlug } = useParams();
  const state = useAcademy();
  const course = localizeCourse(getCourse(courseSlug), lang);
  const courseLd = useMemo(() => (course ? {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        name: course.title,
        description: course.description,
        url: `${SITE}/academy/courses/${courseSlug}`,
        provider: { '@type': 'Organization', name: 'Road to CISSP', '@id': `${SITE}/#org` },
      },
      breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/academy/courses' },
        { name: course.title },
      ]),
    ],
  } : null), [course, courseSlug]);
  if (!course) return <CourseNotFound />;

  const next = nextLessonInCourse(state, course);
  const status = courseStatus(state, course);
  // Prerequisites are advice here, not gates: the course is open whether or not they are met.
  const recommendedFirst = externalModulePrereqs(state, course.modules[0], lang);
  // Recommended background comes from the career paths this course belongs to.
  const recommended = new Map();
  pathsForCourse(course.slug).forEach((p) =>
    pathPrerequisites(state, p).recommended.forEach(({ path, met }) => recommended.set(path.slug, { label: localizePath(path, lang).title, to: pathHref(path), met }))
  );
  const certifications = course.certifications.map((id) => CERTIFICATIONS[id]).filter(Boolean);
  const track = getTrack(course.trackId);
  const resources = track ? trackResources(track) : [];

  return (
    <PageContainer wide>
      <Seo
        title={`${course.title} · Road to CISSP`}
        description={course.description}
        path={`/academy/courses/${courseSlug}`}
        jsonLd={courseLd}
      />
      <PageHeader
        breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('catalog.courses'), to: '/academy/courses' }, { label: course.title }]}
        eyebrow={t('catalog.difficultyCourse', { level: tOr(`common.level.${String(course.difficulty).toLowerCase()}`, course.difficulty) })}
        title={course.title}
        description={course.description}
      />

      <PrereqNotice
        className="-mt-4 mb-8"
        variant="flat"
        subject={t('common.thisCourse')}
        items={recommendedFirst.filter((p) => !p.met).map(({ label, to }) => ({ label, to }))}
      />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        {/* Progress and the next step: first on phones, a sticky sidebar on desktop. */}
        <aside aria-label={t('catalog.courseProgress')} className="lg:sticky lg:top-6 lg:order-last">
          <Card variant="flat">
            <div className="flex items-start justify-between gap-3">
              <IconTile icon={course.icon} color={course.color} />
              <StatusBadge status={status} />
            </div>
            <p className="mt-4 text-small text-ink-2">{t('common.lessonsComplete', { done: passed(state, course.lessons), total: course.lessons.length })}</p>
            <ProgressBar className="mt-2" value={courseProgress(state, course)} label={t('common.progressOf', { title: course.title })} tone="ink" />
            <dl className="mt-4 space-y-1 text-small">
              <div className="flex justify-between gap-3"><dt className="text-ink-2">{t('catalog.modules')}</dt><dd className="text-ink-1">{course.modules.length}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-ink-2">{t('catalog.totalTime')}</dt><dd className="text-ink-1">{formatMinutes(course.minutes)}</dd></div>
              {status !== 'completed' && (
                <div className="flex justify-between gap-3"><dt className="text-ink-2">{t('catalog.timeLeft')}</dt><dd className="text-ink-1">{formatMinutes(courseMinutesLeft(state, course))}</dd></div>
              )}
            </dl>
            {next && (
              <Button to={playerHref(next)} variant="navy" icon={Play} className="mt-5 w-full">
                {status === 'not-started' ? t('catalog.startLessonN', { n: next.number }) : t('catalog.continueLessonN', { n: next.number })}
              </Button>
            )}
          </Card>
        </aside>

        <div className="min-w-0 space-y-12">
          {course.slug === 'security-fundamentals' && (
            <section aria-labelledby="secplus-exam-heading">
              <Card variant="flat" padding="md" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h2 id="secplus-exam-heading" className="text-heading text-ink-1">{t('catalog.secplusExam')}</h2>
                  <p className="mt-1 text-small text-ink-2">{t('catalog.secplusExamText')}</p>
                </div>
                {/* Outline, not solid: the aside's Start/Continue is this
                    page's one solid black CTA (R-11). */}
                <Button to="/academy/security-plus/exam" variant="plain" icon={Timer} className="w-full shrink-0 justify-center sm:w-auto">{t('catalog.startExam')}</Button>
              </Card>
            </section>
          )}

          <section aria-labelledby="modules-heading">
            <SectionHeader id="modules-heading" title={t('catalog.syllabus')} description={t('catalog.syllabusMeta', { modules: course.modules.length, lessons: course.lessons.length })} />
            <ModuleList state={state} course={course} />
          </section>

          <section aria-labelledby="learn-heading">
            <SectionHeader id="learn-heading" title={t('catalog.whatYouLearn')} />
            <ul className="grid gap-3 sm:grid-cols-2">
              {course.objectives.map((o) => (
                <li key={o} className="flex gap-3 text-body text-ink-1">
                  <Check size={18} className="mt-1 shrink-0 text-success" aria-hidden="true" />{o}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="prereq-heading">
            <SectionHeader id="prereq-heading" title={t('common.beforeYouStart')} />
            <Prerequisites items={{ required: recommendedFirst, recommended: [...recommended.values()] }} />
          </section>

          <section aria-labelledby="outcomes-heading" className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 id="outcomes-heading" className="text-heading text-ink-1">{t('catalog.skills')}</h2>
              <p className="mt-2 text-body text-ink-2">{course.skills.map((s) => skillLabel(s, lang)).join(', ')}</p>
            </div>
            {certifications.length > 0 && (
              <div>
                <h2 className="text-heading text-ink-1">{t('catalog.preparesFor')}</h2>
                <ul className="mt-2 space-y-1 text-body text-ink-2">
                  {certifications.map((c) => <li key={c.id}>{c.vendor} {c.name}</li>)}
                </ul>
              </div>
            )}
          </section>

          {resources.length > 0 && (
            <section aria-labelledby="resources-heading">
              <SectionHeader id="resources-heading" title={t('catalog.freeResources')} description={t('catalog.freeResourcesText')} />
              <Card variant="flat" padding="sm">
                <ul className="divide-y divide-slate-200">
                  {resources.map((r) => <li key={r.id}><ListLink href={r.url} title={r.title} /></li>)}
                </ul>
              </Card>
            </section>
          )}
        </div>
      </div>
    </PageContainer>
  );
}

export function ModuleDetail() {
  const { t, tn, tOr, lang } = useLanguage();
  const { courseSlug, moduleSlug } = useParams();
  const state = useAcademy();
  const course = localizeCourse(getCourse(courseSlug), lang);
  const module = localizeModule(getModuleBySlug(courseSlug, moduleSlug), lang);
  const moduleLd = useMemo(() => ((course && module) ? {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Courses', path: '/academy/courses' },
      { name: course.title, path: `/academy/courses/${courseSlug}` },
      { name: module.title },
    ])],
  } : null), [course, module, courseSlug]);

  if (!course || !module) {
    return (
      <PageContainer>
        {/* Unknown course/module slugs serve HTTP 200 from the SPA shell
            (soft 404), so this state must at least tell crawlers not to
            index it. */}
        <Seo
          title="Module not found · Road to CISSP"
          description="This module does not exist on Road to CISSP. Browse all courses to find the module you were looking for."
          path={`/academy/courses/${courseSlug}`}
          robots="noindex"
        />
        <EmptyState icon={SearchX} title={t('catalog.moduleNotFound')} to={course ? courseHref(course) : '/academy/courses'} action={t('catalog.backToCourse')} buttonVariant="plain" />
      </PageContainer>
    );
  }
  const prereqs = modulePrereqItems(state, module, { lang });
  const complete = isModuleComplete(state, module);
  const bestBoss = state.bosses?.[bossKey(course.trackId, module.slug)] || 0;

  return (
    <PageContainer>
      <Seo
        // The course name disambiguates: two tracks can share a module
        // title (e.g. both beginners are "Foundations"), and duplicate
        // <title>s read as one page to crawlers.
        title={`${module.title} · ${course.title} · Road to CISSP`}
        description={module.summary}
        path={`/academy/courses/${courseSlug}/${moduleSlug}`}
        jsonLd={moduleLd}
      />
      <PageHeader
        breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('catalog.courses'), to: '/academy/courses' }, { label: course.title, to: courseHref(course) }, { label: t('common.module', { n: module.number }) }]}
        eyebrow={t('catalog.moduleEyebrow', { n: module.number, level: tOr(`common.level.${String(module.level).toLowerCase()}`, module.level) })}
        title={module.title}
        description={module.summary}
      />
      <div className="-mt-4 mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-small text-ink-2">
        <StatusBadge status={moduleStatus(state, module)} />
        <span>{tn('common.lessons', module.lessons.length)}</span>
        <span>{formatMinutes(module.minutes)}</span>
      </div>

      <Card variant="flat" padding="md">
        <ProgressBar value={moduleProgress(state, module)} label={t('catalog.moduleProgress', { n: module.number })} tone="ink" />
        <PrereqNotice className="mt-4" variant="flat" subject={t('common.thisModule')} items={prereqs} />
        <div className="-mx-2 mt-4">
          <LessonList state={state} module={module} />
        </div>
      </Card>

      <Card as="section" aria-labelledby="assessment-heading" variant="flat" className="mt-6">
        <h2 id="assessment-heading" className="text-heading text-ink-1">{t('catalog.assessment')}</h2>
        <p className="mt-1 max-w-reading text-body text-ink-2">
          {t('catalog.assessmentText', { pct: BOSS_PASS_PCT })}
          {bestBoss ? t('catalog.bestSoFar', { pct: bestBoss }) : ''}
        </p>
        {complete ? (
          <Button to={`/academy/${course.trackId}/boss/${module.slug}`} variant="navy" icon={Swords} className="mt-5">{t('catalog.takeAssessment')}</Button>
        ) : (
          <p className="mt-4 inline-flex items-center gap-2 text-small text-ink-2">
            <Lock size={14} aria-hidden="true" /> {t('catalog.assessmentLocked')}
          </p>
        )}
      </Card>
    </PageContainer>
  );
}
