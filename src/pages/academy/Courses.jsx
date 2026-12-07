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
  COURSES, CERTIFICATIONS, SKILLS, getCourse, getModuleBySlug, pathsForCourse, formatMinutes, courseHref, pathHref, playerHref,
} from '@/data/catalog';
import { useAcademy, bossKey, BOSS_PASS_PCT } from '@/lib/academy';
import {
  courseProgress, courseStatus, courseMinutesLeft, nextLessonInCourse, moduleProgress, moduleStatus, isModuleComplete,
  pathPrerequisites, lessonStatus,
} from '@/lib/progress/engine';
import Seo, { breadcrumbLd } from '@/components/Seo';

const SITE = 'https://www.road2cissp.com';

// Courses you're working on come first, then ones you haven't opened, then the ones you finished.
const ORDER = { 'in-progress': 0, 'not-started': 1, completed: 2 };
const passed = (state, lessons) => lessons.filter((l) => lessonStatus(state, l) === 'completed').length;

// Reference material: the original modules, kept alongside the courses under Learn.
const LIBRARY = [
  { to: '/library', icon: Library, title: 'All modules', text: 'Every module and concept, with detailed study notes and search.' },
  { to: '/tracks', icon: RouteIcon, title: 'Career tracks', text: 'The original track view: modules and labs chained into practical routes.' },
  { to: '/learning-path', icon: MapIcon, title: 'Learning principles', text: 'The six mental models every module and lab is tagged to.' },
];

function LibraryTile({ to, icon: Icon, title, text }) {
  return (
    <Card to={to} variant="flat">
      <div className="flex items-start gap-4">
        <KitIconTile icon={Icon} />
        <span className="min-w-0 flex-1">
          <span className="block text-heading text-ink-1">{title}</span>
          <span className="mt-1 block text-small text-ink-2">{text}</span>
        </span>
        <ArrowRight size={18} className="mt-1 shrink-0 text-ink-2" aria-hidden="true" />
      </div>
    </Card>
  );
}

// Landing search lands on the index with ?q=: match every word against the
// course title, slug, track, cert names, and skill labels.
const matchesQuery = (course, q) => {
  const haystack = [
    course.title,
    course.slug,
    course.trackId,
    ...(course.certifications || []).map((id) => CERTIFICATIONS[id]?.name || id),
    ...(course.skills || []).map((s) => SKILLS[s] || s),
  ].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).every((w) => haystack.includes(w));
};

export function CoursesIndex() {
  const state = useAcademy();
  const [searchParams, setSearchParams] = useSearchParams();
  const q = (searchParams.get('q') || '').trim();
  const all = [...COURSES].sort((a, b) => ORDER[courseStatus(state, a)] - ORDER[courseStatus(state, b)]);
  const courses = q ? all.filter((course) => matchesQuery(course, q)) : all;
  return (
    <PageContainer>
      <Seo
        title="Courses — guided tracks from IT fundamentals to the CISSP"
        description="Work through structured courses across networking, Security+, Linux, Python, cloud, and the CISSP domains — lessons, cheat sheets, and hands-on labs in each."
        path="/academy/courses"
      />
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Courses' }]}
        title="Courses"
        description="Each course is a sequence of modules, and each module a sequence of lessons. Every course is open at every level: follow the recommended order, or start where you need to."
      />
      {/* The landing search lands here with ?q=: live-filter the real
          catalogue by title, cert, and skills. */}
      <form role="search" aria-label="Search courses" onSubmit={(e) => e.preventDefault()} className="mb-4">
        <label htmlFor="courses-search" className="sr-only">Search courses</label>
        <div className="relative max-w-md">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" aria-hidden="true" />
          <input
            id="courses-search"
            type="search"
            value={q}
            onChange={(e) => setSearchParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
            placeholder="Search courses, certs, and skills"
            className="w-full rounded-control border border-slate-200 bg-white py-2 pl-9 pr-3 text-body text-ink-1 placeholder:text-ink-3 focus:outline-none"
          />
        </div>
      </form>
      {q && (
        <p className="mb-4 text-small text-ink-2" role="status">
          {courses.length === 0
            ? `No courses match “${q}”.`
            : `${courses.length} course${courses.length === 1 ? '' : 's'} matching “${q}”.`}{' '}
          <button type="button" onClick={() => setSearchParams({}, { replace: true })} className="font-semibold text-ink-1 underline underline-offset-2">
            Clear search
          </button>
        </p>
      )}
      {courses.length === 0 ? (
        <EmptyState icon={SearchX} title="No courses found" text={`Nothing matches “${q}”. Try a cert name, a skill, or a broader term.`} to="/academy/courses" action="See all courses" buttonVariant="plain" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.slug} state={state} course={course} headingAs="h2" />
          ))}
        </div>
      )}

      <section aria-labelledby="course-library" className="mt-12">
        <SectionHeader id="course-library" title="Concept library" description="The original module material, kept for reference." />
        <div className="grid gap-4 md:grid-cols-2">
          {LIBRARY.map((t) => <LibraryTile key={t.to} {...t} />)}
        </div>
      </section>

    </PageContainer>
  );
}

function CourseNotFound() {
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
      <EmptyState icon={SearchX} title="Course not found" text="It may have been renamed." to="/academy/courses" action="See all courses" buttonVariant="plain" />
    </PageContainer>
  );
}

export function CourseDetail() {
  const { courseSlug } = useParams();
  const state = useAcademy();
  const course = getCourse(courseSlug);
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
  const recommendedFirst = externalModulePrereqs(state, course.modules[0]);
  // Recommended background comes from the career paths this course belongs to.
  const recommended = new Map();
  pathsForCourse(course.slug).forEach((p) =>
    pathPrerequisites(state, p).recommended.forEach(({ path, met }) => recommended.set(path.slug, { label: path.title, to: pathHref(path), met }))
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
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Courses', to: '/academy/courses' }, { label: course.title }]}
        eyebrow={`${course.difficulty} course`}
        title={course.title}
        description={course.description}
      />

      <PrereqNotice
        className="-mt-4 mb-8"
        variant="flat"
        subject="This course"
        items={recommendedFirst.filter((p) => !p.met).map(({ label, to }) => ({ label, to }))}
      />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        {/* Progress and the next step: first on phones, a sticky sidebar on desktop. */}
        <aside aria-label="Course progress" className="lg:sticky lg:top-6 lg:order-last">
          <Card variant="flat">
            <div className="flex items-start justify-between gap-3">
              <IconTile icon={course.icon} color={course.color} />
              <StatusBadge status={status} />
            </div>
            <p className="mt-4 text-small text-ink-2">{passed(state, course.lessons)} of {course.lessons.length} lessons complete</p>
            <ProgressBar className="mt-2" value={courseProgress(state, course)} label={`${course.title} progress`} tone="ink" />
            <dl className="mt-4 space-y-1 text-small">
              <div className="flex justify-between gap-3"><dt className="text-ink-2">Modules</dt><dd className="text-ink-1">{course.modules.length}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-ink-2">Total time</dt><dd className="text-ink-1">{formatMinutes(course.minutes)}</dd></div>
              {status !== 'completed' && (
                <div className="flex justify-between gap-3"><dt className="text-ink-2">Time left</dt><dd className="text-ink-1">{formatMinutes(courseMinutesLeft(state, course))}</dd></div>
              )}
            </dl>
            {next && (
              <Button to={playerHref(next)} variant="navy" icon={Play} className="mt-5 w-full">
                {status === 'not-started' ? 'Start' : 'Continue'}: Lesson {next.number}
              </Button>
            )}
          </Card>
        </aside>

        <div className="min-w-0 space-y-12">
          {course.slug === 'security-fundamentals' && (
            <section aria-labelledby="secplus-exam-heading">
              <Card variant="flat" padding="md" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h2 id="secplus-exam-heading" className="text-heading text-ink-1">Security+ practice exam</h2>
                  <p className="mt-1 text-small text-ink-2">90 questions, 90 minutes, weighted by the official SY0-701 domain weights. 83% to pass.</p>
                </div>
                {/* Outline, not solid: the aside's Start/Continue is this
                    page's one solid black CTA (R-11). */}
                <Button to="/academy/security-plus/exam" variant="plain" icon={Timer} className="w-full shrink-0 justify-center sm:w-auto">Start practice exam</Button>
              </Card>
            </section>
          )}

          <section aria-labelledby="modules-heading">
            <SectionHeader id="modules-heading" title="Syllabus" description={`${course.modules.length} modules · ${course.lessons.length} lessons`} />
            <ModuleList state={state} course={course} />
          </section>

          <section aria-labelledby="learn-heading">
            <SectionHeader id="learn-heading" title="What you’ll learn" />
            <ul className="grid gap-3 sm:grid-cols-2">
              {course.objectives.map((o) => (
                <li key={o} className="flex gap-3 text-body text-ink-1">
                  <Check size={18} className="mt-1 shrink-0 text-success" aria-hidden="true" />{o}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="prereq-heading">
            <SectionHeader id="prereq-heading" title="Before you start" />
            <Prerequisites items={{ required: recommendedFirst, recommended: [...recommended.values()] }} />
          </section>

          <section aria-labelledby="outcomes-heading" className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 id="outcomes-heading" className="text-heading text-ink-1">Skills</h2>
              <p className="mt-2 text-body text-ink-2">{course.skills.map((s) => SKILLS[s] || s).join(', ')}</p>
            </div>
            {certifications.length > 0 && (
              <div>
                <h2 className="text-heading text-ink-1">Prepares you for</h2>
                <ul className="mt-2 space-y-1 text-body text-ink-2">
                  {certifications.map((c) => <li key={c.id}>{c.vendor} {c.name}</li>)}
                </ul>
              </div>
            )}
          </section>

          {resources.length > 0 && (
            <section aria-labelledby="resources-heading">
              <SectionHeader id="resources-heading" title="Free resources" description="The lessons summarise these sources. Go deeper with the originals." />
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
  const { courseSlug, moduleSlug } = useParams();
  const state = useAcademy();
  const course = getCourse(courseSlug);
  const module = getModuleBySlug(courseSlug, moduleSlug);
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
        <EmptyState icon={SearchX} title="Module not found" to={course ? courseHref(course) : '/academy/courses'} action="Back to the course" buttonVariant="plain" />
      </PageContainer>
    );
  }
  const prereqs = modulePrereqItems(state, module);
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
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Courses', to: '/academy/courses' }, { label: course.title, to: courseHref(course) }, { label: `Module ${module.number}` }]}
        eyebrow={`Module ${module.number} · ${module.level}`}
        title={module.title}
        description={module.summary}
      />
      <div className="-mt-4 mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-small text-ink-2">
        <StatusBadge status={moduleStatus(state, module)} />
        <span>{module.lessons.length} lessons</span>
        <span>{formatMinutes(module.minutes)}</span>
      </div>

      <Card variant="flat" padding="md">
        <ProgressBar value={moduleProgress(state, module)} label={`Module ${module.number} progress`} tone="ink" />
        <PrereqNotice className="mt-4" variant="flat" subject="This module" items={prereqs} />
        <div className="-mx-2 mt-4">
          <LessonList state={state} module={module} />
        </div>
      </Card>

      <Card as="section" aria-labelledby="assessment-heading" variant="flat" className="mt-6">
        <h2 id="assessment-heading" className="text-heading text-ink-1">Module assessment</h2>
        <p className="mt-1 max-w-reading text-body text-ink-2">
          15 questions with 3 lives: 12 from this module, plus up to 3 of your weakest from earlier modules so
          nothing fades. Score {BOSS_PASS_PCT}% to pass.
          {bestBoss ? ` Best so far: ${bestBoss}%.` : ''}
        </p>
        {complete ? (
          <Button to={`/academy/${course.trackId}/boss/${module.slug}`} variant="navy" icon={Swords} className="mt-5">Take the assessment</Button>
        ) : (
          <p className="mt-4 inline-flex items-center gap-2 text-small text-ink-2">
            <Lock size={14} aria-hidden="true" /> Opens when every lesson in this module is passed
          </p>
        )}
      </Card>
    </PageContainer>
  );
}
