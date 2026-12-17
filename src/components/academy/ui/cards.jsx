// Data-driven cards and lists for paths, courses, modules and lessons, built on the kit.
import React from 'react';
import { Link } from 'react-router-dom';
import { Play, RotateCcw, BookOpen } from 'lucide-react';
import RichText from '@/components/academy/RichText';
import { Button, Card, LessonRow } from '@/components/ui-glass';
import {
  getCourse, getModule, formatMinutes, pathMinutes, pathHref, courseHref, moduleHref, lessonHref, playerHref,
  localizePath, localizeCourse, localizeModule, localizeLesson,
} from '@/data/catalog';
import {
  pathStatus, pathProgress, pathPrerequisites, courseStatus, courseProgress, courseMinutesLeft,
  moduleStatus, moduleProgress, modulePrerequisites, lessonStatus,
} from '@/lib/progress/engine';
import { ProgressBar, StatusBadge, IconTile } from './bits';
import { useLanguage } from '@/i18n/LanguageContext';

/** Maps a path's prerequisite report into <Prerequisites> items. */
export const pathPrereqItems = (state, path, lang = 'en') => {
  const report = pathPrerequisites(state, path);
  const map = (list) => list.map(({ path: p, met }) => ({ label: localizePath(p, lang).title, to: pathHref(p), met }));
  return { required: map(report.required), recommended: map(report.recommended), optional: map(report.optional) };
};

/** Modules from other courses a module requires (from the roadmap). */
export const externalModulePrereqs = (state, module, lang = 'en') =>
  module.requiredModules
    .map(getModule)
    .filter((m) => m && m.courseSlug !== module.courseSlug)
    .map((m) => ({ label: `${localizeCourse(getCourse(m.courseSlug), lang).title} · Module ${m.number}`, to: moduleHref(m), met: moduleStatus(state, m) === 'completed' }));

/**
 * A module's recommended background, as <PrereqNotice> items. `externalOnly` drops modules of the
 * same course, whose order a syllabus already makes obvious.
 */
export const modulePrereqItems = (state, module, { externalOnly = false, lang = 'en' } = {}) =>
  modulePrerequisites(state, module).modules
    .filter((m) => !externalOnly || m.courseSlug !== module.courseSlug)
    .map((m) => ({
      label: m.courseSlug === module.courseSlug ? `Module ${m.number}: ${localizeModule(m, lang).title}` : `${localizeCourse(getCourse(m.courseSlug), lang).title} · Module ${m.number}`,
      to: moduleHref(m),
    }));

const passedIn = (state, lessons) => lessons.filter((l) => lessonStatus(state, l) === 'completed').length;
const meta = (...parts) => parts.filter(Boolean).join(' · ');

/** The dashboard hero: the one next lesson, and one primary action.
 *  `secondary` demotes the action to a secondary button — used when reviews
 *  are due first, so the page has one primary action, not two hero buttons.
 *  "Read the lesson first" is a quiet text link, not a second large button:
 *  the guided player already mixes the reading with the questions. */
export function ContinueLearning({ state, next, secondary }) {
  const { t, tn, lang } = useLanguage();
  if (!next) {
    return (
      <Card variant="flat" padding="lg">
        <h2 className="text-heading text-ink-1">{t('cards.allComplete')}</h2>
        <p className="mt-2 text-body text-ink-2">{t('cards.allCompleteText')}</p>
      </Card>
    );
  }
  const { lesson, resume } = next;
  const course = localizeCourse(getCourse(lesson.courseSlug), lang);
  const module = localizeModule(getModule(lesson.moduleKey), lang);
  const lessonL = localizeLesson(lesson, lang);
  const total = resume?.plan?.length;
  const started = lessonStatus(state, lesson) === 'in-progress';
  const label = resume ? (total ? t('cards.resumeStep', { i: resume.index + 1, total }) : t('cards.resume')) : started ? t('cards.continueLesson') : t('cards.startLesson');

  // AWS-style shell (2026-12-07): the hero is a flat white card — the old
  // lavender hero surface is gone with its tokens. One solid black
  // CTA (R-11): navy here, plain when reviews are due first.
  return (
    <Card as="section" variant="flat" padding="lg" aria-labelledby="continue-heading">
      <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">
        {resume ? t('cards.pickUp') : t('cards.upNext')}
      </p>
      <div className="mt-4 flex items-start gap-4">
        <IconTile icon={course.icon} color={course.color} size="lg" />
        <div className="min-w-0">
          <p className="text-small text-ink-2">{course.title} · {t('common.module', { n: module.number })}: {module.title}</p>
          <h2 id="continue-heading" className="mt-1 text-heading text-ink-1">
            {t('common.lesson', { n: lesson.number })}: <RichText text={lessonL.title} />
          </h2>
          <p className="mt-1 text-small text-ink-2">{meta(t('common.minutes', { n: lesson.minutes }), tn('common.questions', lesson.deck.cards.length))}</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex justify-between gap-4 text-small text-ink-2">
          <span>{t('cards.lessonsInCourse', { done: passedIn(state, course.lessons), total: course.lessons.length, course: course.title })}</span>
          <span className="shrink-0">{t('cards.timeLeft', { time: formatMinutes(courseMinutesLeft(state, course)) })}</span>
        </div>
        <ProgressBar value={courseProgress(state, course)} label={t('common.progressOf', { title: course.title })} showValue={false} tone="ink" />
      </div>

      <div className="mt-7">
        <Button to={playerHref(lesson)} size="lg" variant={secondary ? 'plain' : 'navy'} icon={resume || started ? RotateCcw : Play}>{label}</Button>
      </div>
      <p className="mt-3">
        <Link to={lessonHref(lesson)} className="inline-flex items-center gap-1.5 text-small font-semibold text-ink-2 transition hover:text-ink-1">
          <BookOpen size={14} aria-hidden="true" /> {t('cards.readFirst')}
        </Link>
      </p>
    </Card>
  );
}

function CardTop({ icon, color, status, title, text, as: Heading = 'h3' }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <IconTile icon={icon} color={color} />
        <StatusBadge status={status} />
      </div>
      <Heading className="mt-4 text-heading text-ink-1">{title}</Heading>
      <p className="mt-1 line-clamp-2 text-small text-ink-2">{text}</p>
    </>
  );
}

/** `headingAs`: 'h2' when the card sits directly under the page h1 (index pages). */
export function LearningPathCard({ state, path, headingAs }) {
  const { t, tn, tOr, lang } = useLanguage();
  path = localizePath(path, lang);
  const status = pathStatus(state, path);
  const courses = path.courses.map(getCourse).filter(Boolean);
  const missing = pathPrerequisites(state, path).required.filter((r) => !r.met);
  const comingSoon = status === 'coming-soon';
  const body = (
    <>
      <CardTop icon={path.icon} color={path.color} status={status} title={path.title} text={path.summary} as={headingAs} />
      <p className="mt-3 text-small text-ink-2">
        {comingSoon ? meta(tOr(`common.level.${String(path.difficulty).toLowerCase()}`, path.difficulty), t('cards.coursesInDev')) : meta(tOr(`common.level.${String(path.difficulty).toLowerCase()}`, path.difficulty), tn('common.courses', courses.length), formatMinutes(pathMinutes(path)))}
      </p>
      {!comingSoon && <ProgressBar className="mt-4" value={pathProgress(state, path)} label={t('common.progressOf', { title: path.title })} tone="ink" />}
      {missing.length > 0 && (
        <p className="mt-3 text-small text-ink-2">
          {t('cards.recommendedFirst', { names: missing.map((m) => localizePath(m.path, lang).title).join(t('cards.and')) })}
        </p>
      )}
    </>
  );
  // AWS-style shell (2026-12-07): path cards are the landing's peach role
  // tiles — title, one line, meta, progress. The glass default is unchanged
  // for any other caller.
  return comingSoon ? <Card variant="flat" tone="peach">{body}</Card> : <Card to={pathHref(path)} variant="flat" tone="peach">{body}</Card>;
}

/** `headingAs`: 'h2' when the card sits directly under the page h1 (index pages).
 *  AWS-style shell (2026-12-07): course cards are the landing's peach role tiles. */
export function CourseCard({ state, course, headingAs }) {
  const { t, tn, tOr, lang } = useLanguage();
  course = localizeCourse(course, lang);
  return (
    <Card to={courseHref(course)} variant="flat" tone="peach">
      <CardTop icon={course.icon} color={course.color} status={courseStatus(state, course)} title={course.title} text={course.description} as={headingAs} />
      <p className="mt-3 text-small text-ink-2">
        {meta(tOr(`common.level.${String(course.difficulty).toLowerCase()}`, course.difficulty), tn('common.modules', course.modules.length), tn('common.lessons', course.lessons.length), formatMinutes(course.minutes))}
      </p>
      <ProgressBar className="mt-4" value={courseProgress(state, course)} label={t('common.progressOf', { title: course.title })} tone="ink" />
    </Card>
  );
}

/** Lessons of one module, with status, number and time. Every lesson is open, so every row links. */
export function LessonList({ state, module }) {
  const { lang } = useLanguage();
  const statuses = module.lessons.map((l) => lessonStatus(state, l));
  const currentIndex = statuses.findIndex((s) => s === 'in-progress' || s === 'available');
  return (
    <ol className="space-y-1">
      {module.lessons.map((lesson, i) => (
        <li key={lesson.id}>
          <LessonRow
            number={lesson.number}
            title={<RichText text={localizeLesson(lesson, lang).title} />}
            status={statuses[i]}
            minutes={lesson.minutes}
            to={lessonHref(lesson)}
            current={i === currentIndex}
          />
        </li>
      ))}
    </ol>
  );
}

/**
 * Module sections for a course page: header, progress, then its lessons. Every module is open, so
 * the order is the recommended one, not a sequence of gates.
 */
export function ModuleList({ state, course }) {
  const { t, tn, tOr, lang } = useLanguage();
  return (
    <ol className="space-y-4">
      {course.modules.map((rawModule) => { const module = localizeModule(rawModule, lang); return (
        <li key={module.key}>
          <Card variant="flat" padding="md">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{t('common.module', { n: module.number })} · {tOr(`common.level.${String(module.level).toLowerCase()}`, module.level)}</p>
                <h3 className="mt-1 text-heading text-ink-1">
                  <Link to={moduleHref(module)} className="hover:underline hover:decoration-black/30 hover:underline-offset-4">{module.title}</Link>
                </h3>
                <p className="mt-1 text-small text-ink-2">{meta(module.summary, tn('common.lessons', module.lessons.length), formatMinutes(module.minutes))}</p>
              </div>
              <StatusBadge status={moduleStatus(state, module)} />
            </div>
            <ProgressBar className="mt-4" value={moduleProgress(state, module)} label={t('catalog.moduleProgress', { n: module.number })} tone="ink" />
            <div className="-mx-2 mt-4">
              <LessonList state={state} module={module} />
            </div>
          </Card>
        </li>
      ); })}
    </ol>
  );
}
