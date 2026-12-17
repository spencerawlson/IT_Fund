import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { COURSES, courseHref, localizeCourse } from '@/data/catalog';
import Seo from '@/components/Seo';
import { useLanguage } from '@/i18n/LanguageContext';

/**
 * Old per-track map (/academy/:trackId). Every track is wrapped by exactly one course, and the
 * course page now shows the same lessons (plus the track's free resources), so this route
 * forwards there instead of keeping a second, differently styled view of the same content.
 */
export default function AcademyTrack() {
  const { t, lang } = useLanguage();
  const { trackId } = useParams();
  const found = COURSES.find((c) => c.trackId === trackId);
  const course = found && localizeCourse(found, lang);
  // Redirect stub: the <Seo> canonical points at the course page (the
  // consolidation target); an unknown track is noindexed instead.
  return (
    <>
      {course ? (
        <Seo
          title={`${course.title} · Road to CISSP`}
          description={course.description}
          path={courseHref(course)}
        />
      ) : (
        <Seo
          robots="noindex"
          title={t('academy.trackNotFoundTitle')}
          description={t('academy.trackNotFoundDesc')}
          path={`/academy/${trackId}`}
        />
      )}
      <Navigate to={course ? courseHref(course) : '/academy/courses'} replace />
    </>
  );
}
