import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Play, RotateCcw, Copy, Check, ArrowLeft, ArrowRight, SearchX, Zap, Eye, TerminalSquare, Loader2, Music, VolumeX } from 'lucide-react';
import RichText from '@/components/academy/RichText';
import LayerStack from '@/components/academy/LayerStack';
import { PrereqNotice } from '@/components/academy/ui/bits';
import {
  Button, Card, EmptyState, ListLink, PageContainer, PageHeader, StatusBadge,
} from '@/components/ui-glass';
import { getCourse, getLesson, getModule, courseHref, moduleHref, lessonHref, playerHref, localizeCourse, localizeLesson, localizeModule } from '@/data/catalog';
import { labsForLesson } from '@/data/labLessons';
import { labTitle } from '@/data/deckLabs';
import { BLUEPRINTS_FOR_LESSON, BLUEPRINT_POSTER } from '@/data/blueprints';
import LessonBlueprint from '@/components/academy/lesson/LessonBlueprint';
import LessonSlideCarousel from '@/components/academy/lesson/LessonSlideCarousel';
import LessonViewSwitch, { useLessonView } from '@/components/academy/lesson/LessonViewSwitch';
import CypherSlideExplain from '@/components/academy/tutor/CypherSlideExplain';
import { MISSION_FOR_LESSON } from '@/data/missions';
import CypherLessonPanel from '@/components/academy/tutor/CypherLessonPanel';
import { useAcademy } from '@/lib/academy';
import { lessonStatus, lessonPrerequisites, PASS_PCT } from '@/lib/progress/engine';
import { useSubscription, isLessonFree, isLabFree } from '@/lib/subscription';
import UpgradePrompt from '@/components/UpgradePrompt';
import { FreeLabBadge } from '@/components/labs/FreeLabBadge';
import CypherNote from '@/components/academy/lesson/CypherNote';
import { getLessonExcerpt } from '@/data/academy';
import { getLessonContent, getDeckContent, getFreeLessonContentSync, getLessonVideo, lessonTextFromContent } from '@/lib/content';
import Seo, { breadcrumbLd, truncateDescription } from '@/components/Seo';
import { useLanguage } from '@/i18n/LanguageContext';
import { PracticeEnglishNotice } from '@/components/academy/EnglishContentNotice';

const SAMPLE_QUESTIONS = 4;

// Lessons that have a matching Visual Lab scenario ("Learn → See"). Deep-links straight to it.
const VISUAL_LAB_FOR = {
  'rt-ospf': 'rt-ospf-neighbor',
  'rt-bgp': 'rt-bgp-path',
  'rt-fundamentals': 'rt-link-failure',
  'rt-routing-troubleshooting': 'rt-link-failure',
  'net-osi': 'proto-page-load',
  'net-ports': 'proto-tcp',
  'net-troubleshoot': 'proto-dns',
  'net-ip-subnet': 'packet-builder',
  'sec-crypto': 'proto-tls',
  'it-binary-basics': 'number-system',
  'it-files-cli': 'terminal',
  'it-hardware': 'motherboard',
  'net-devices-media': 'patch-panel',
};

// Verbatim full-lesson videos ("Watch"), one per lesson in EN/fr-FR/ES.
// The video URLs themselves live SERVER-side (backend/data/lesson_videos.json,
// served entitled by GET /content/lesson/{id}/video): the 438 public R2 MP4
// URLs used to be hardcoded here, so anyone could enumerate every premium
// lesson video from the bundle with no account. Only has-video metadata and
// posters (already public files) stay bundled. A lesson renders a Watch
// section only when it has an entry here; the player mounts once the
// entitled fetch returns a URL.
const WALKTHROUGH_VIDEO_META = {
  'sec-malware': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-malware-video-poster.jpg', fr: '/sec-malware-fr-video-poster.jpg', es: '/sec-malware-es-video-poster.jpg' } },
  'net-osi': { langs: ['en', 'fr', 'es'], posters: { en: '/net-osi-video-poster.jpg', fr: '/net-osi-fr-video-poster.jpg', es: '/net-osi-es-video-poster.jpg' } },
  'net-ports': { langs: ['en', 'fr', 'es'], posters: { en: '/net-ports-video-poster.jpg', fr: '/net-ports-fr-video-poster.jpg', es: '/net-ports-es-video-poster.jpg' } },
  'net-devices-media': { langs: ['en', 'fr', 'es'], posters: { en: '/net-devices-media-video-poster.jpg', fr: '/net-devices-media-fr-video-poster.jpg', es: '/net-devices-media-es-video-poster.jpg' } },
  'net-ip-subnet': { langs: ['en', 'fr', 'es'], posters: { en: '/net-ip-subnet-video-poster.jpg', fr: '/net-ip-subnet-fr-video-poster.jpg', es: '/net-ip-subnet-es-video-poster.jpg' } },
  'net-switch-route': { langs: ['en', 'fr', 'es'], posters: { en: '/net-switch-route-video-poster.jpg', fr: '/net-switch-route-fr-video-poster.jpg', es: '/net-switch-route-es-video-poster.jpg' } },
  'net-services-wireless': { langs: ['en', 'fr', 'es'], posters: { en: '/net-services-wireless-video-poster.jpg', fr: '/net-services-wireless-fr-video-poster.jpg', es: '/net-services-wireless-es-video-poster.jpg' } },
  'net-troubleshoot': { langs: ['en', 'fr', 'es'], posters: { en: '/net-troubleshoot-video-poster.jpg', fr: '/net-troubleshoot-fr-video-poster.jpg', es: '/net-troubleshoot-es-video-poster.jpg' } },
  'net-ops': { langs: ['en', 'fr', 'es'], posters: { en: '/net-ops-video-poster.jpg', fr: '/net-ops-fr-video-poster.jpg', es: '/net-ops-es-video-poster.jpg' } },
  'net-security': { langs: ['en', 'fr', 'es'], posters: { en: '/net-security-video-poster.jpg', fr: '/net-security-fr-video-poster.jpg', es: '/net-security-es-video-poster.jpg' } },
  'rt-routing-security': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-routing-security-video-poster.jpg', fr: '/rt-routing-security-fr-video-poster.jpg', es: '/rt-routing-security-es-video-poster.jpg' } },
  'it-what-is-it': { langs: ['en', 'fr', 'es'], posters: { en: '/it-what-is-it-video-poster.jpg', fr: '/it-what-is-it-fr-video-poster.jpg', es: '/it-what-is-it-es-video-poster.jpg' } },
  'sec-ops': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-ops-video-poster.jpg', fr: '/sec-ops-fr-video-poster.jpg', es: '/sec-ops-es-video-poster.jpg' } },
  'sec-governance': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-governance-video-poster.jpg', fr: '/sec-governance-fr-video-poster.jpg', es: '/sec-governance-es-video-poster.jpg' } },
  'sec-ai-apps': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-ai-apps-video-poster.jpg', fr: '/sec-ai-apps-fr-video-poster.jpg', es: '/sec-ai-apps-es-video-poster.jpg' } },
  'it-hardware': { langs: ['en', 'fr', 'es'], posters: { en: '/it-hardware-video-poster.jpg', fr: '/it-hardware-fr-video-poster.jpg', es: '/it-hardware-es-video-poster.jpg' } },
  'it-binary-basics': { langs: ['en', 'fr', 'es'], posters: { en: '/it-binary-basics-video-poster.jpg', fr: '/it-binary-basics-fr-video-poster.jpg', es: '/it-binary-basics-es-video-poster.jpg' } },
  'it-os-boot': { langs: ['en', 'fr', 'es'], posters: { en: '/it-os-boot-video-poster.jpg', fr: '/it-os-boot-fr-video-poster.jpg', es: '/it-os-boot-es-video-poster.jpg' } },
  'it-storage-memory': { langs: ['en', 'fr', 'es'], posters: { en: '/it-storage-memory-video-poster.jpg', fr: '/it-storage-memory-fr-video-poster.jpg', es: '/it-storage-memory-es-video-poster.jpg' } },
  'it-files-cli': { langs: ['en', 'fr', 'es'], posters: { en: '/it-files-cli-video-poster.jpg', fr: '/it-files-cli-fr-video-poster.jpg', es: '/it-files-cli-es-video-poster.jpg' } },
  'lx-cli': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-cli-video-poster.jpg', fr: '/lx-cli-fr-video-poster.jpg', es: '/lx-cli-es-video-poster.jpg' } },
  'lx-perms': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-perms-video-poster.jpg', fr: '/lx-perms-fr-video-poster.jpg', es: '/lx-perms-es-video-poster.jpg' } },
  'lx-users': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-users-video-poster.jpg', fr: '/lx-users-fr-video-poster.jpg', es: '/lx-users-es-video-poster.jpg' } },
  'lx-text': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-text-video-poster.jpg', fr: '/lx-text-fr-video-poster.jpg', es: '/lx-text-es-video-poster.jpg' } },
  'lx-packages': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-packages-video-poster.jpg', fr: '/lx-packages-fr-video-poster.jpg', es: '/lx-packages-es-video-poster.jpg' } },
  'lx-systemd': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-systemd-video-poster.jpg', fr: '/lx-systemd-fr-video-poster.jpg', es: '/lx-systemd-es-video-poster.jpg' } },
  'lx-network': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-network-video-poster.jpg', fr: '/lx-network-fr-video-poster.jpg', es: '/lx-network-es-video-poster.jpg' } },
  'lx-bash': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-bash-video-poster.jpg', fr: '/lx-bash-fr-video-poster.jpg', es: '/lx-bash-es-video-poster.jpg' } },
  'lx-logs': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-logs-video-poster.jpg', fr: '/lx-logs-fr-video-poster.jpg', es: '/lx-logs-es-video-poster.jpg' } },
  'lx-secure': { langs: ['en', 'fr', 'es'], posters: { en: '/lx-secure-video-poster.jpg', fr: '/lx-secure-fr-video-poster.jpg', es: '/lx-secure-es-video-poster.jpg' } },
  'sec-concepts': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-concepts-video-poster.jpg', fr: '/sec-concepts-fr-video-poster.jpg', es: '/sec-concepts-es-video-poster.jpg' } },
  'sec-threats': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-threats-video-poster.jpg', fr: '/sec-threats-fr-video-poster.jpg', es: '/sec-threats-es-video-poster.jpg' } },
  'sec-crypto': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-crypto-video-poster.jpg', fr: '/sec-crypto-fr-video-poster.jpg', es: '/sec-crypto-es-video-poster.jpg' } },
  'sec-iam': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-iam-video-poster.jpg', fr: '/sec-iam-fr-video-poster.jpg', es: '/sec-iam-es-video-poster.jpg' } },
  'sec-architecture': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-architecture-video-poster.jpg', fr: '/sec-architecture-fr-video-poster.jpg', es: '/sec-architecture-es-video-poster.jpg' } },
  'cy-linux': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-linux-video-poster.jpg', fr: '/cy-linux-fr-video-poster.jpg', es: '/cy-linux-es-video-poster.jpg' } },
  'cy-frameworks': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-frameworks-video-poster.jpg', fr: '/cy-frameworks-fr-video-poster.jpg', es: '/cy-frameworks-es-video-poster.jpg' } },
  'cy-soc': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-soc-video-poster.jpg', fr: '/cy-soc-fr-video-poster.jpg', es: '/cy-soc-es-video-poster.jpg' } },
  'cissp-mindset': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-mindset-video-poster.jpg', fr: '/cissp-mindset-fr-video-poster.jpg', es: '/cissp-mindset-es-video-poster.jpg' } },
  'cissp-d1': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d1-video-poster.jpg', fr: '/cissp-d1-fr-video-poster.jpg', es: '/cissp-d1-es-video-poster.jpg' } },
  'cissp-d1b': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d1b-video-poster.jpg', fr: '/cissp-d1b-fr-video-poster.jpg', es: '/cissp-d1b-es-video-poster.jpg' } },
  'cissp-d2': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d2-video-poster.jpg', fr: '/cissp-d2-fr-video-poster.jpg', es: '/cissp-d2-es-video-poster.jpg' } },
  'cissp-d2b': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d2b-video-poster.jpg', fr: '/cissp-d2b-fr-video-poster.jpg', es: '/cissp-d2b-es-video-poster.jpg' } },
  'cissp-d3': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d3-video-poster.jpg', fr: '/cissp-d3-fr-video-poster.jpg', es: '/cissp-d3-es-video-poster.jpg' } },
  'cissp-d3b': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d3b-video-poster.jpg', fr: '/cissp-d3b-fr-video-poster.jpg', es: '/cissp-d3b-es-video-poster.jpg' } },
  'cissp-d4': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d4-video-poster.jpg', fr: '/cissp-d4-fr-video-poster.jpg', es: '/cissp-d4-es-video-poster.jpg' } },
  'cissp-d4b': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d4b-video-poster.jpg', fr: '/cissp-d4b-fr-video-poster.jpg', es: '/cissp-d4b-es-video-poster.jpg' } },
  'cissp-d5': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d5-video-poster.jpg', fr: '/cissp-d5-fr-video-poster.jpg', es: '/cissp-d5-es-video-poster.jpg' } },
  'cissp-d5b': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d5b-video-poster.jpg', fr: '/cissp-d5b-fr-video-poster.jpg', es: '/cissp-d5b-es-video-poster.jpg' } },
  'cissp-d6': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d6-video-poster.jpg', fr: '/cissp-d6-fr-video-poster.jpg', es: '/cissp-d6-es-video-poster.jpg' } },
  'cissp-d6b': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d6b-video-poster.jpg', fr: '/cissp-d6b-fr-video-poster.jpg', es: '/cissp-d6b-es-video-poster.jpg' } },
  'cissp-d7': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d7-video-poster.jpg', fr: '/cissp-d7-fr-video-poster.jpg', es: '/cissp-d7-es-video-poster.jpg' } },
  'cissp-d7b': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d7b-video-poster.jpg', fr: '/cissp-d7b-fr-video-poster.jpg', es: '/cissp-d7b-es-video-poster.jpg' } },
  'cissp-d8': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d8-video-poster.jpg', fr: '/cissp-d8-fr-video-poster.jpg', es: '/cissp-d8-es-video-poster.jpg' } },
  'cissp-d8b': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-d8b-video-poster.jpg', fr: '/cissp-d8b-fr-video-poster.jpg', es: '/cissp-d8b-es-video-poster.jpg' } },
  'cissp-cap-d1': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-cap-d1-video-poster.jpg', fr: '/cissp-cap-d1-fr-video-poster.jpg', es: '/cissp-cap-d1-es-video-poster.jpg' } },
  'cissp-cap-d2': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-cap-d2-video-poster.jpg', fr: '/cissp-cap-d2-fr-video-poster.jpg', es: '/cissp-cap-d2-es-video-poster.jpg' } },
  'cissp-cap-d3': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-cap-d3-video-poster.jpg', fr: '/cissp-cap-d3-fr-video-poster.jpg', es: '/cissp-cap-d3-es-video-poster.jpg' } },
  'cissp-cap-d4': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-cap-d4-video-poster.jpg', fr: '/cissp-cap-d4-fr-video-poster.jpg', es: '/cissp-cap-d4-es-video-poster.jpg' } },
  'cissp-cap-d5': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-cap-d5-video-poster.jpg', fr: '/cissp-cap-d5-fr-video-poster.jpg', es: '/cissp-cap-d5-es-video-poster.jpg' } },
  'cissp-cap-d6': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-cap-d6-video-poster.jpg', fr: '/cissp-cap-d6-fr-video-poster.jpg', es: '/cissp-cap-d6-es-video-poster.jpg' } },
  'cissp-cap-d7': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-cap-d7-video-poster.jpg', fr: '/cissp-cap-d7-fr-video-poster.jpg', es: '/cissp-cap-d7-es-video-poster.jpg' } },
  'cissp-cap-d8': { langs: ['en', 'fr', 'es'], posters: { en: '/cissp-cap-d8-video-poster.jpg', fr: '/cissp-cap-d8-fr-video-poster.jpg', es: '/cissp-cap-d8-es-video-poster.jpg' } },
  'cy-web': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-web-video-poster.jpg', fr: '/cy-web-fr-video-poster.jpg', es: '/cy-web-es-video-poster.jpg' } },
  'cy-pentest': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-pentest-video-poster.jpg', fr: '/cy-pentest-fr-video-poster.jpg', es: '/cy-pentest-es-video-poster.jpg' } },
  'cy-detection': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-detection-video-poster.jpg', fr: '/cy-detection-fr-video-poster.jpg', es: '/cy-detection-es-video-poster.jpg' } },
  'cy-ir-forensics': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-ir-forensics-video-poster.jpg', fr: '/cy-ir-forensics-fr-video-poster.jpg', es: '/cy-ir-forensics-es-video-poster.jpg' } },
  'cy-ad-cloud-attacks': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-ad-cloud-attacks-video-poster.jpg', fr: '/cy-ad-cloud-attacks-fr-video-poster.jpg', es: '/cy-ad-cloud-attacks-es-video-poster.jpg' } },
  'cy-threat-intel': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-threat-intel-video-poster.jpg', fr: '/cy-threat-intel-fr-video-poster.jpg', es: '/cy-threat-intel-es-video-poster.jpg' } },
  'cy-detection-labs': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-detection-labs-video-poster.jpg', fr: '/cy-detection-labs-fr-video-poster.jpg', es: '/cy-detection-labs-es-video-poster.jpg' } },
  'cy-threat-actors': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-threat-actors-video-poster.jpg', fr: '/cy-threat-actors-fr-video-poster.jpg', es: '/cy-threat-actors-es-video-poster.jpg' } },
  'cy-malware': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-malware-video-poster.jpg', fr: '/cy-malware-fr-video-poster.jpg', es: '/cy-malware-es-video-poster.jpg' } },
  'cy-vulns': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-vulns-video-poster.jpg', fr: '/cy-vulns-fr-video-poster.jpg', es: '/cy-vulns-es-video-poster.jpg' } },
  'cy-cloud-arch': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-cloud-arch-video-poster.jpg', fr: '/cy-cloud-arch-fr-video-poster.jpg', es: '/cy-cloud-arch-es-video-poster.jpg' } },
  'cy-net-arch': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-net-arch-video-poster.jpg', fr: '/cy-net-arch-fr-video-poster.jpg', es: '/cy-net-arch-es-video-poster.jpg' } },
  'cy-secure-proto': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-secure-proto-video-poster.jpg', fr: '/cy-secure-proto-fr-video-poster.jpg', es: '/cy-secure-proto-es-video-poster.jpg' } },
  'cy-crypto': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-crypto-video-poster.jpg', fr: '/cy-crypto-fr-video-poster.jpg', es: '/cy-crypto-es-video-poster.jpg' } },
  'cy-concepts': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-concepts-video-poster.jpg', fr: '/cy-concepts-fr-video-poster.jpg', es: '/cy-concepts-es-video-poster.jpg' } },
  'cy-risk': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-risk-video-poster.jpg', fr: '/cy-risk-fr-video-poster.jpg', es: '/cy-risk-es-video-poster.jpg' } },
  'cy-governance': { langs: ['en', 'fr', 'es'], posters: { en: '/cy-governance-video-poster.jpg', fr: '/cy-governance-fr-video-poster.jpg', es: '/cy-governance-es-video-poster.jpg' } },
  'secplus-soc-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-soc-scenarios-video-poster.jpg', fr: '/secplus-soc-scenarios-fr-video-poster.jpg', es: '/secplus-soc-scenarios-es-video-poster.jpg' } },
  'secplus-hardening-vuln': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-hardening-vuln-video-poster.jpg', fr: '/secplus-hardening-vuln-fr-video-poster.jpg', es: '/secplus-hardening-vuln-es-video-poster.jpg' } },
  'secplus-secops-tooling': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-secops-tooling-video-poster.jpg', fr: '/secplus-secops-tooling-fr-video-poster.jpg', es: '/secplus-secops-tooling-es-video-poster.jpg' } },
  'secplus-ir-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-ir-scenarios-video-poster.jpg', fr: '/secplus-ir-scenarios-fr-video-poster.jpg', es: '/secplus-ir-scenarios-es-video-poster.jpg' } },
  'secplus-threat-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-threat-scenarios-video-poster.jpg', fr: '/secplus-threat-scenarios-fr-video-poster.jpg', es: '/secplus-threat-scenarios-es-video-poster.jpg' } },
  'secplus-malware-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-malware-scenarios-video-poster.jpg', fr: '/secplus-malware-scenarios-fr-video-poster.jpg', es: '/secplus-malware-scenarios-es-video-poster.jpg' } },
  'secplus-social-web-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-social-web-scenarios-video-poster.jpg', fr: '/secplus-social-web-scenarios-fr-video-poster.jpg', es: '/secplus-social-web-scenarios-es-video-poster.jpg' } },
  'secplus-vuln-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-vuln-scenarios-video-poster.jpg', fr: '/secplus-vuln-scenarios-fr-video-poster.jpg', es: '/secplus-vuln-scenarios-es-video-poster.jpg' } },
  'secplus-cloud-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-cloud-scenarios-video-poster.jpg', fr: '/secplus-cloud-scenarios-fr-video-poster.jpg', es: '/secplus-cloud-scenarios-es-video-poster.jpg' } },
  'cl-concepts': { langs: ['en', 'fr', 'es'], posters: { en: '/cl-concepts-video-poster.jpg', fr: '/cl-concepts-fr-video-poster.jpg', es: '/cl-concepts-es-video-poster.jpg' } },
  'cl-core-services': { langs: ['en', 'fr', 'es'], posters: { en: '/cl-core-services-video-poster.jpg', fr: '/cl-core-services-fr-video-poster.jpg', es: '/cl-core-services-es-video-poster.jpg' } },
  'cl-billing-support': { langs: ['en', 'fr', 'es'], posters: { en: '/cl-billing-support-video-poster.jpg', fr: '/cl-billing-support-fr-video-poster.jpg', es: '/cl-billing-support-es-video-poster.jpg' } },
  'py-basics': { langs: ['en', 'fr', 'es'], posters: { en: '/py-basics-video-poster.jpg', fr: '/py-basics-fr-video-poster.jpg', es: '/py-basics-es-video-poster.jpg' } },
  'py-flow': { langs: ['en', 'fr', 'es'], posters: { en: '/py-flow-video-poster.jpg', fr: '/py-flow-fr-video-poster.jpg', es: '/py-flow-es-video-poster.jpg' } },
  'py-collections': { langs: ['en', 'fr', 'es'], posters: { en: '/py-collections-video-poster.jpg', fr: '/py-collections-fr-video-poster.jpg', es: '/py-collections-es-video-poster.jpg' } },
  'py-files-errors': { langs: ['en', 'fr', 'es'], posters: { en: '/py-files-errors-video-poster.jpg', fr: '/py-files-errors-fr-video-poster.jpg', es: '/py-files-errors-es-video-poster.jpg' } },
  'py-oop': { langs: ['en', 'fr', 'es'], posters: { en: '/py-oop-video-poster.jpg', fr: '/py-oop-fr-video-poster.jpg', es: '/py-oop-es-video-poster.jpg' } },
  'py-automation': { langs: ['en', 'fr', 'es'], posters: { en: '/py-automation-video-poster.jpg', fr: '/py-automation-fr-video-poster.jpg', es: '/py-automation-es-video-poster.jpg' } },
  'py-concurrency': { langs: ['en', 'fr', 'es'], posters: { en: '/py-concurrency-video-poster.jpg', fr: '/py-concurrency-fr-video-poster.jpg', es: '/py-concurrency-es-video-poster.jpg' } },
  'py-testing-packaging': { langs: ['en', 'fr', 'es'], posters: { en: '/py-testing-packaging-video-poster.jpg', fr: '/py-testing-packaging-fr-video-poster.jpg', es: '/py-testing-packaging-es-video-poster.jpg' } },
  'py-security-tools': { langs: ['en', 'fr', 'es'], posters: { en: '/py-security-tools-video-poster.jpg', fr: '/py-security-tools-fr-video-poster.jpg', es: '/py-security-tools-es-video-poster.jpg' } },
  'rt-static': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-static-video-poster.jpg', fr: '/rt-static-fr-video-poster.jpg', es: '/rt-static-es-video-poster.jpg' } },
  'rt-rip': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-rip-video-poster.jpg', fr: '/rt-rip-fr-video-poster.jpg', es: '/rt-rip-es-video-poster.jpg' } },
  'rt-eigrp': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-eigrp-video-poster.jpg', fr: '/rt-eigrp-fr-video-poster.jpg', es: '/rt-eigrp-es-video-poster.jpg' } },
  'rt-fundamentals': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-fundamentals-video-poster.jpg', fr: '/rt-fundamentals-fr-video-poster.jpg', es: '/rt-fundamentals-es-video-poster.jpg' } },
  'rt-ospf': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-ospf-video-poster.jpg', fr: '/rt-ospf-fr-video-poster.jpg', es: '/rt-ospf-es-video-poster.jpg' } },
  'rt-isis': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-isis-video-poster.jpg', fr: '/rt-isis-fr-video-poster.jpg', es: '/rt-isis-es-video-poster.jpg' } },
  'rt-bgp': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-bgp-video-poster.jpg', fr: '/rt-bgp-fr-video-poster.jpg', es: '/rt-bgp-es-video-poster.jpg' } },
  'rt-redistribution': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-redistribution-video-poster.jpg', fr: '/rt-redistribution-fr-video-poster.jpg', es: '/rt-redistribution-es-video-poster.jpg' } },
  'rt-routing-troubleshooting': { langs: ['en', 'fr', 'es'], posters: { en: '/rt-routing-troubleshooting-video-poster.jpg', fr: '/rt-routing-troubleshooting-fr-video-poster.jpg', es: '/rt-routing-troubleshooting-es-video-poster.jpg' } },
  'secplus-netarch-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-netarch-scenarios-video-poster.jpg', fr: '/secplus-netarch-scenarios-fr-video-poster.jpg', es: '/secplus-netarch-scenarios-es-video-poster.jpg' } },
  'secplus-dataprotect-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-dataprotect-scenarios-video-poster.jpg', fr: '/secplus-dataprotect-scenarios-fr-video-poster.jpg', es: '/secplus-dataprotect-scenarios-es-video-poster.jpg' } },
  'secplus-resilience-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-resilience-scenarios-video-poster.jpg', fr: '/secplus-resilience-scenarios-fr-video-poster.jpg', es: '/secplus-resilience-scenarios-es-video-poster.jpg' } },
  'secplus-concepts-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-concepts-scenarios-video-poster.jpg', fr: '/secplus-concepts-scenarios-fr-video-poster.jpg', es: '/secplus-concepts-scenarios-es-video-poster.jpg' } },
  'secplus-crypto-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-crypto-scenarios-video-poster.jpg', fr: '/secplus-crypto-scenarios-fr-video-poster.jpg', es: '/secplus-crypto-scenarios-es-video-poster.jpg' } },
  'secplus-risk-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-risk-scenarios-video-poster.jpg', fr: '/secplus-risk-scenarios-fr-video-poster.jpg', es: '/secplus-risk-scenarios-es-video-poster.jpg' } },
  'secplus-governance-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-governance-scenarios-video-poster.jpg', fr: '/secplus-governance-scenarios-fr-video-poster.jpg', es: '/secplus-governance-scenarios-es-video-poster.jpg' } },
  'secplus-thirdparty-scenarios': { langs: ['en', 'fr', 'es'], posters: { en: '/secplus-thirdparty-scenarios-video-poster.jpg', fr: '/secplus-thirdparty-scenarios-fr-video-poster.jpg', es: '/secplus-thirdparty-scenarios-es-video-poster.jpg' } },
  'cl-networking': { langs: ['en', 'fr', 'es'], posters: { en: '/cl-networking-video-poster.jpg', fr: '/cl-networking-fr-video-poster.jpg', es: '/cl-networking-es-video-poster.jpg' } },
  'cl-architecture': { langs: ['en', 'fr', 'es'], posters: { en: '/cl-architecture-video-poster.jpg', fr: '/cl-architecture-fr-video-poster.jpg', es: '/cl-architecture-es-video-poster.jpg' } },
  'cl-containers-iac': { langs: ['en', 'fr', 'es'], posters: { en: '/cl-containers-iac-video-poster.jpg', fr: '/cl-containers-iac-fr-video-poster.jpg', es: '/cl-containers-iac-es-video-poster.jpg' } },
  'cl-security': { langs: ['en', 'fr', 'es'], posters: { en: '/cl-security-video-poster.jpg', fr: '/cl-security-fr-video-poster.jpg', es: '/cl-security-es-video-poster.jpg' } },
  'cl-ccsp': { langs: ['en', 'fr', 'es'], posters: { en: '/cl-ccsp-video-poster.jpg', fr: '/cl-ccsp-fr-video-poster.jpg', es: '/cl-ccsp-es-video-poster.jpg' } },
  'cl-sre': { langs: ['en', 'fr', 'es'], posters: { en: '/cl-sre-video-poster.jpg', fr: '/cl-sre-fr-video-poster.jpg', es: '/cl-sre-es-video-poster.jpg' } },
  'saa-iam': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-iam-video-poster.jpg', fr: '/saa-iam-fr-video-poster.jpg', es: '/saa-iam-es-video-poster.jpg' } },
  'saa-network-security': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-network-security-video-poster.jpg', fr: '/saa-network-security-fr-video-poster.jpg', es: '/saa-network-security-es-video-poster.jpg' } },
  'saa-data-protection': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-data-protection-video-poster.jpg', fr: '/saa-data-protection-fr-video-poster.jpg', es: '/saa-data-protection-es-video-poster.jpg' } },
  'saa-ha-compute': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-ha-compute-video-poster.jpg', fr: '/saa-ha-compute-fr-video-poster.jpg', es: '/saa-ha-compute-es-video-poster.jpg' } },
  'saa-decoupling': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-decoupling-video-poster.jpg', fr: '/saa-decoupling-fr-video-poster.jpg', es: '/saa-decoupling-es-video-poster.jpg' } },
  'saa-backup-dr': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-backup-dr-video-poster.jpg', fr: '/saa-backup-dr-fr-video-poster.jpg', es: '/saa-backup-dr-es-video-poster.jpg' } },
  'saa-storage': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-storage-video-poster.jpg', fr: '/saa-storage-fr-video-poster.jpg', es: '/saa-storage-es-video-poster.jpg' } },
  'saa-databases': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-databases-video-poster.jpg', fr: '/saa-databases-fr-video-poster.jpg', es: '/saa-databases-es-video-poster.jpg' } },
  'saa-caching-cdn': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-caching-cdn-video-poster.jpg', fr: '/saa-caching-cdn-fr-video-poster.jpg', es: '/saa-caching-cdn-es-video-poster.jpg' } },
  'saa-compute-cost': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-compute-cost-video-poster.jpg', fr: '/saa-compute-cost-fr-video-poster.jpg', es: '/saa-compute-cost-es-video-poster.jpg' } },
  'saa-storage-cost': { langs: ['en', 'fr', 'es'], posters: { en: '/saa-storage-cost-video-poster.jpg', fr: '/saa-storage-cost-fr-video-poster.jpg', es: '/saa-storage-cost-es-video-poster.jpg' } },
  'cysa-soc-foundations': { langs: ['en', 'fr', 'es'], posters: { en: '/cysa-soc-foundations-video-poster.jpg', fr: '/cysa-soc-foundations-fr-video-poster.jpg', es: '/cysa-soc-foundations-es-video-poster.jpg' } },
  'cysa-vuln-basics': { langs: ['en', 'fr', 'es'], posters: { en: '/cysa-vuln-basics-video-poster.jpg', fr: '/cysa-vuln-basics-fr-video-poster.jpg', es: '/cysa-vuln-basics-es-video-poster.jpg' } },
  'cysa-siem-soar': { langs: ['en', 'fr', 'es'], posters: { en: '/cysa-siem-soar-video-poster.jpg', fr: '/cysa-siem-soar-fr-video-poster.jpg', es: '/cysa-siem-soar-es-video-poster.jpg' } },
  'cysa-threat-hunting': { langs: ['en', 'fr', 'es'], posters: { en: '/cysa-threat-hunting-video-poster.jpg', fr: '/cysa-threat-hunting-fr-video-poster.jpg', es: '/cysa-threat-hunting-es-video-poster.jpg' } },
  'cysa-vuln-management': { langs: ['en', 'fr', 'es'], posters: { en: '/cysa-vuln-management-video-poster.jpg', fr: '/cysa-vuln-management-fr-video-poster.jpg', es: '/cysa-vuln-management-es-video-poster.jpg' } },
  'cysa-incident-response': { langs: ['en', 'fr', 'es'], posters: { en: '/cysa-incident-response-video-poster.jpg', fr: '/cysa-incident-response-fr-video-poster.jpg', es: '/cysa-incident-response-es-video-poster.jpg' } },
  'cysa-attack-frameworks': { langs: ['en', 'fr', 'es'], posters: { en: '/cysa-attack-frameworks-video-poster.jpg', fr: '/cysa-attack-frameworks-fr-video-poster.jpg', es: '/cysa-attack-frameworks-es-video-poster.jpg' } },
  'cysa-reporting': { langs: ['en', 'fr', 'es'], posters: { en: '/cysa-reporting-video-poster.jpg', fr: '/cysa-reporting-fr-video-poster.jpg', es: '/cysa-reporting-es-video-poster.jpg' } },
  'awss-threat-detect': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-threat-detect-video-poster.jpg', fr: '/awss-threat-detect-fr-video-poster.jpg', es: '/awss-threat-detect-es-video-poster.jpg' } },
  'awss-logging': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-logging-video-poster.jpg', fr: '/awss-logging-fr-video-poster.jpg', es: '/awss-logging-es-video-poster.jpg' } },
  'awss-iam-foundations': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-iam-foundations-video-poster.jpg', fr: '/awss-iam-foundations-fr-video-poster.jpg', es: '/awss-iam-foundations-es-video-poster.jpg' } },
  // Dec 27 benchmark lesson-video batch: awss-incident-response/awss-monitor-analyze/awss-network-security, EN/fr-FR/es together.
  'awss-incident-response': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-incident-response-video-poster.jpg', fr: '/awss-incident-response-fr-video-poster.jpg', es: '/awss-incident-response-es-video-poster.jpg' } },
  'awss-monitor-analyze': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-monitor-analyze-video-poster.jpg', fr: '/awss-monitor-analyze-fr-video-poster.jpg', es: '/awss-monitor-analyze-es-video-poster.jpg' } },
  'awss-network-security': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-network-security-video-poster.jpg', fr: '/awss-network-security-fr-video-poster.jpg', es: '/awss-network-security-es-video-poster.jpg' } },
  // Dec 28 benchmark lesson-video batch: awss-iam-advanced/awss-data-protection/awss-secure-compute, EN/fr-FR/es together.
  'awss-iam-advanced': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-iam-advanced-video-poster.jpg', fr: '/awss-iam-advanced-fr-video-poster.jpg', es: '/awss-iam-advanced-es-video-poster.jpg' } },
  'awss-data-protection': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-data-protection-video-poster.jpg', fr: '/awss-data-protection-fr-video-poster.jpg', es: '/awss-data-protection-es-video-poster.jpg' } },
  'awss-secure-compute': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-secure-compute-video-poster.jpg', fr: '/awss-secure-compute-fr-video-poster.jpg', es: '/awss-secure-compute-es-video-poster.jpg' } },
  // Dec 29 benchmark lesson-video batch: awss-governance/ai-ml-basics/ai-dl-basics, EN/fr-FR/es together.
  'awss-governance': { langs: ['en', 'fr', 'es'], posters: { en: '/awss-governance-video-poster.jpg', fr: '/awss-governance-fr-video-poster.jpg', es: '/awss-governance-es-video-poster.jpg' } },
  'ai-ml-basics': { langs: ['en', 'fr', 'es'], posters: { en: '/ai-ml-basics-video-poster.jpg', fr: '/ai-ml-basics-fr-video-poster.jpg', es: '/ai-ml-basics-es-video-poster.jpg' } },
  'ai-dl-basics': { langs: ['en', 'fr', 'es'], posters: { en: '/ai-dl-basics-video-poster.jpg', fr: '/ai-dl-basics-fr-video-poster.jpg', es: '/ai-dl-basics-es-video-poster.jpg' } },
  // Dec 30 benchmark lesson-video batch: ai-llm-basics/ai-rag/ai-apis-tools, EN/fr-FR/es together.
  'ai-llm-basics': { langs: ['en', 'fr', 'es'], posters: { en: '/ai-llm-basics-video-poster.jpg', fr: '/ai-llm-basics-fr-video-poster.jpg', es: '/ai-llm-basics-es-video-poster.jpg' } },
  'ai-rag': { langs: ['en', 'fr', 'es'], posters: { en: '/ai-rag-video-poster.jpg', fr: '/ai-rag-fr-video-poster.jpg', es: '/ai-rag-es-video-poster.jpg' } },
  'ai-apis-tools': { langs: ['en', 'fr', 'es'], posters: { en: '/ai-apis-tools-video-poster.jpg', fr: '/ai-apis-tools-fr-video-poster.jpg', es: '/ai-apis-tools-es-video-poster.jpg' } },
  // Dec 30 benchmark lesson-video batches: ai-finetune-eval/ai-agents/ai-security + sec-801 trio, EN/fr-FR/es together.
  'ai-finetune-eval': { langs: ['en', 'fr', 'es'], posters: { en: '/ai-finetune-eval-video-poster.jpg', fr: '/ai-finetune-eval-fr-video-poster.jpg', es: '/ai-finetune-eval-es-video-poster.jpg' } },
  'ai-agents': { langs: ['en', 'fr', 'es'], posters: { en: '/ai-agents-video-poster.jpg', fr: '/ai-agents-fr-video-poster.jpg', es: '/ai-agents-es-video-poster.jpg' } },
  'ai-security': { langs: ['en', 'fr', 'es'], posters: { en: '/ai-security-video-poster.jpg', fr: '/ai-security-fr-video-poster.jpg', es: '/ai-security-es-video-poster.jpg' } },
  'sec-801-ai': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-801-ai-video-poster.jpg', fr: '/sec-801-ai-fr-video-poster.jpg', es: '/sec-801-ai-es-video-poster.jpg' } },
  'sec-801-attacks': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-801-attacks-video-poster.jpg', fr: '/sec-801-attacks-fr-video-poster.jpg', es: '/sec-801-attacks-es-video-poster.jpg' } },
  'sec-801-defence': { langs: ['en', 'fr', 'es'], posters: { en: '/sec-801-defence-video-poster.jpg', fr: '/sec-801-defence-fr-video-poster.jpg', es: '/sec-801-defence-es-video-poster.jpg' } },
  // Dec 31 benchmark lesson-video batch: ai-governance/tf-iac-basics/tf-core-workflow, EN/fr-FR/es together.
  'ai-governance': { langs: ['en', 'fr', 'es'], posters: { en: '/ai-governance-video-poster.jpg', fr: '/ai-governance-fr-video-poster.jpg', es: '/ai-governance-es-video-poster.jpg' } },
  'tf-iac-basics': { langs: ['en', 'fr', 'es'], posters: { en: '/tf-iac-basics-video-poster.jpg', fr: '/tf-iac-basics-fr-video-poster.jpg', es: '/tf-iac-basics-es-video-poster.jpg' } },
  'tf-core-workflow': { langs: ['en', 'fr', 'es'], posters: { en: '/tf-core-workflow-video-poster.jpg', fr: '/tf-core-workflow-fr-video-poster.jpg', es: '/tf-core-workflow-es-video-poster.jpg' } },
  // Jan 1 benchmark lesson-video batch: tf-resources/tf-variables/tf-expressions, EN/fr-FR/es together.
  'tf-resources': { langs: ['en', 'fr', 'es'], posters: { en: '/tf-resources-video-poster.jpg', fr: '/tf-resources-fr-video-poster.jpg', es: '/tf-resources-es-video-poster.jpg' } },
  'tf-variables': { langs: ['en', 'fr', 'es'], posters: { en: '/tf-variables-video-poster.jpg', fr: '/tf-variables-fr-video-poster.jpg', es: '/tf-variables-es-video-poster.jpg' } },
  'tf-expressions': { langs: ['en', 'fr', 'es'], posters: { en: '/tf-expressions-video-poster.jpg', fr: '/tf-expressions-fr-video-poster.jpg', es: '/tf-expressions-es-video-poster.jpg' } },
  // Jan 2 benchmark lesson-video batch: tf-state-backends/tf-modules/tf-meta-lifecycle, EN/fr-FR/es together.
  'tf-state-backends': { langs: ['en', 'fr', 'es'], posters: { en: '/tf-state-backends-video-poster.jpg', fr: '/tf-state-backends-fr-video-poster.jpg', es: '/tf-state-backends-es-video-poster.jpg' } },
  'tf-modules': { langs: ['en', 'fr', 'es'], posters: { en: '/tf-modules-video-poster.jpg', fr: '/tf-modules-fr-video-poster.jpg', es: '/tf-modules-es-video-poster.jpg' } },
  'tf-meta-lifecycle': { langs: ['en', 'fr', 'es'], posters: { en: '/tf-meta-lifecycle-video-poster.jpg', fr: '/tf-meta-lifecycle-fr-video-poster.jpg', es: '/tf-meta-lifecycle-es-video-poster.jpg' } },
};

export const WALKTHROUGH_VIDEO_IDS = Object.keys(WALKTHROUGH_VIDEO_META);
export const hasWalkthroughVideo = (id, lang) => {
  const meta = WALKTHROUGH_VIDEO_META[id];
  return !!meta && (meta.langs.includes(lang) || meta.langs.includes('en'));
};
export const walkthroughPosterFor = (id, lang) =>
  WALKTHROUGH_VIDEO_META[id]?.posters[lang] || WALKTHROUGH_VIDEO_META[id]?.posters.en;

const isDirectVideo = (url) => /\.(mp4|webm|mov)(\?|#|$)/i.test(url || '');

// Background-music toggle (Spencer, Dec 17 2026). The music is baked
// into each MP4's single AAC track (sidechain-ducked under the voice),
// so it cannot be unmixed in the player — and HTML5 alternate audio
// tracks are not reliably selectable on iOS/Chrome. Instead every
// lesson video has a music-free twin on R2: same video stream, voice
// stem only, key derived by inserting `-nomusic` before `.mp4`
// (generated by road2cissp-lessons/make_nomusic.py, no re-render).
// The learner's choice is remembered across lessons/devices visits
// via localStorage; default is music ON (the shipped experience).
// If a twin is missing (404), the player falls back to the music
// version at the same position and keeps the preference for lessons
// that do have one.
export const MUSIC_PREF_KEY = 'r2c-lesson-video-music';
export const musiclessVideoUrl = (url) => (isDirectVideo(url) ? url.replace(/(\.(?:mp4|webm|mov))(\?|#|$)/i, '-nomusic$1$2') : url);
export const readMusicPref = () => {
  try { return window.localStorage.getItem(MUSIC_PREF_KEY) !== 'off'; } catch { return true; }
};

// Bare YouTube-style player with an explicit tap-to-play overlay.
// Native controls alone left iOS Safari on a black rectangle when the
// metadata preload stalled: the overlay is a real button whose click
// calls play() in the user gesture (what iOS requires), the poster
// shows the first frame instead of black, and once playback starts the
// overlay unmounts and native controls take over. A load/play error
// swaps the overlay for a direct link so the video is never a dead box.
function LessonVideo({ url, nomusicUrl, poster, title }) {
  const { t } = useLanguage();
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [musicOn, setMusicOn] = useState(readMusicPref);
  // Set when this lesson's music-free twin 404s: serve music, keep pref.
  const [twinMissing, setTwinMissing] = useState(false);
  const resumeRef = useRef(null);
  const src = musicOn || twinMissing ? url : (nomusicUrl || musiclessVideoUrl(url));
  // What the learner actually hears. If the twin 404s we fall back to
  // the music version — the button must say so, never show "off"
  // while music plays (Spencer hit exactly that, Dec 17).
  const effectiveMusicOn = musicOn || twinMissing;
  // A missing twin on one lesson must not poison the next lesson.
  useEffect(() => { setTwinMissing(false); setStarted(false); setFailed(false); }, [url]);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    setFailed(false);
    if (video.readyState === 0 && typeof video.load === 'function') video.load();
    const attempt = typeof video.play === 'function' ? video.play() : null;
    if (attempt?.catch) attempt.catch(() => setFailed(true));
  };

  const toggleMusic = () => {
    const video = videoRef.current;
    const next = !musicOn;
    // Preserve position/rate/play state across the source swap.
    resumeRef.current = video
      ? { time: video.currentTime || 0, rate: video.playbackRate || 1, playing: started && !video.paused }
      : null;
    setMusicOn(next);
    setTwinMissing(false);
    setFailed(false);
    try { window.localStorage.setItem(MUSIC_PREF_KEY, next ? 'on' : 'off'); } catch { /* private mode */ }
  };

  const onLoadedMetadata = () => {
    const video = videoRef.current;
    const resume = resumeRef.current;
    if (!video || !resume) return;
    resumeRef.current = null;
    try { video.currentTime = resume.time; } catch { /* not seekable yet */ }
    video.playbackRate = resume.rate;
    if (resume.playing) {
      const attempt = typeof video.play === 'function' ? video.play() : null;
      if (attempt?.catch) attempt.catch(() => {});
    }
  };

  const onError = () => {
    if (src !== url) {
      // Music-free twin not uploaded yet: fall back, same position.
      const video = videoRef.current;
      resumeRef.current = video
        ? { time: video.currentTime || 0, rate: video.playbackRate || 1, playing: started && !video.paused }
        : null;
      setTwinMissing(true);
      return;
    }
    setFailed(true);
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-control bg-black">
      <video
        key={src}
        ref={videoRef}
        controls={started}
        preload="metadata"
        playsInline
        poster={poster}
        src={src}
        title={title}
        onPlay={() => setStarted(true)}
        onLoadedMetadata={onLoadedMetadata}
        onError={onError}
        className="aspect-video h-full w-full bg-black"
      />
      {!started && !failed && (
        <button
          type="button"
          onClick={play}
          aria-label={title ? t('video.playTitle', { title }) : t('lesson.playVideo')}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/70 text-white shadow-lg transition-transform hover:scale-105">
            <Play size={30} fill="currentColor" aria-hidden="true" className="ml-1" />
          </span>
        </button>
      )}
      {failed && !started && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Button href={url} size="lg" icon={Play}>{t('lesson.openVideo')}</Button>
        </div>
      )}
      <button
        type="button"
        onClick={toggleMusic}
        aria-pressed={effectiveMusicOn}
        aria-label={twinMissing && !musicOn ? t('lesson.musicOnly') : effectiveMusicOn ? t('lesson.musicOff') : t('lesson.musicOn')}
        title={twinMissing && !musicOn ? t('lesson.musicOnly') : effectiveMusicOn ? t('lesson.musicOff') : t('lesson.musicOn')}
        className="absolute right-3 top-3 z-10 flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full bg-black/70 px-3 text-sm font-medium text-white shadow-lg transition-transform hover:scale-105"
      >
        {effectiveMusicOn ? <Music size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
        <span>{twinMissing && !musicOn ? t('lesson.musicOnly') : t('lesson.music')}</span>
      </button>
    </div>
  );
}

/** One lesson: reading on a glass-2 surface, then practice (the interactive lesson). */
export default function LessonView() {
  const { t, tn, lang } = useLanguage();
  const { lessonId } = useParams();
  const state = useAcademy();
  const { subscribed, loading: subLoading } = useSubscription();
  const lesson = localizeLesson(getLesson(lessonId), lang);
  const course = lesson && localizeCourse(getCourse(lesson.courseSlug), lang);

  // Reading body + cypher note + deck puzzles. Free lessons are bundled;
  // premium lessons come from the entitled content API. The paywall gate
  // below returns before this renders, so a non-subscriber never fetches.
  // Free lessons are seeded synchronously from the bundle at render time:
  // effects never run during SSR, so without this the prerendered page
  // would be the "Loading lesson…" branch instead of the article.
  const [content, setContent] = useState(() => getFreeLessonContentSync(lessonId, lang));
  const [loadFailed, setLoadFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [lessonView, setLessonView] = useLessonView();
  // Entitled video URL fetch: free lessons open, premium only once the
  // subscription check says subscribed (the paywall branch below renders
  // for everyone else, so they never fetch). A 401/402 here (e.g. a
  // lapsed subscription mid-session) locks the Watch section gracefully
  // instead of breaking the lesson.
  const [walkthrough, setWalkthrough] = useState(null);
  const [videoLocked, setVideoLocked] = useState(false);
  useEffect(() => {
    setWalkthrough(null);
    setVideoLocked(false);
    if (!hasWalkthroughVideo(lessonId, lang)) return;
    if (!isLessonFree(lessonId) && !subscribed) return;
    let live = true;
    getLessonVideo(lessonId, lang)
      .then((video) => { if (live) setWalkthrough(video); })
      .catch((err) => { if (live && (err?.status === 401 || err?.status === 402)) setVideoLocked(true); });
    return () => { live = false; };
  }, [lessonId, lang, subscribed]);
  useEffect(() => {
    if (!lesson) return;
    if (!subLoading && !subscribed && !isLessonFree(lessonId)) return;
    // Free lesson: already seeded from the bundle (above). Re-seed on
    // navigation so the state follows the new lesson; no fetch, no flash.
    const seeded = getFreeLessonContentSync(lessonId, lang);
    if (seeded) { setContent(seeded); return; }
    let live = true;
    setContent(null);
    setLoadFailed(false);
    Promise.all([getLessonContent(lessonId, lang), getDeckContent(lesson.deck.id, lang)])
      .then(([lessonContent, deckContent]) => {
        if (live) {
          setContent({
            ...lessonContent,
            puzzles: deckContent.puzzles,
            deckCards: deckContent.cards,
            // Practice language: a translated reading body can still sit
            // above English practice — the practice section warns from
            // these counts instead of mixing silently.
            deckLang: deckContent.lang,
            translatedCards: deckContent.translatedCards,
            cardCount: deckContent.cardCount,
            translatedPuzzles: deckContent.translatedPuzzles,
            puzzleCount: deckContent.puzzleCount,
          });
        }
      })
      .catch(() => { if (live) setLoadFailed(true); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, reloadKey, lang]);


  if (!lesson) {
    return (
      <PageContainer wide>
        {/* Unknown lesson ids serve HTTP 200 from the SPA shell (soft 404),
            so this state must at least tell crawlers not to index it. */}
        <Seo
          title={t('lesson.notFoundSeoTitle')}
          description={t('lesson.notFoundSeoDesc')}
          path={`/academy/lessons/${lessonId}`}
          robots="noindex"
        />
        <EmptyState icon={SearchX} title={t('lesson.notFound')} text={t('lesson.notFoundText')} to="/academy/courses" action={t('lesson.browseCourses')} />
      </PageContainer>
    );
  }

  // Breadcrumb trail (visible) and its JSON-LD (crawlers): computed once,
  // used by the paywall branch as well as the main render — the trail is
  // public catalogue navigation, not lesson content, so the paywall shows it.
  const module = localizeModule(getModule(lesson.moduleKey), lang);
  const crumbs = [
    { label: t('nav.home'), to: '/' },
    { label: t('catalog.courses'), to: '/academy/courses' },
    { label: course.title, to: courseHref(course) },
    { label: t('common.module', { n: module.number }), to: moduleHref(module) },
    { label: t('common.lesson', { n: lesson.number }) },
  ];
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbLd(crumbs.map((c) => ({ name: c.label, ...(c.to ? { path: c.to } : {}) })))],
  };

  // Prev/next are pure catalogue data, so they are computed here and the
  // paywall branch below can link onward too; the main render reuses them.
  const i = module.lessons.findIndex((l) => l.id === lesson.id);
  const prev = module.lessons[i - 1];
  const next = module.lessons[i + 1];

  if (!subLoading && !subscribed && !isLessonFree(lessonId)) {
    // Public excerpt (decision (b), Spencer 2026-11-23): the overview's
    // first paragraph is public for every lesson, so the paywall is a real
    // article lead — title, summary, excerpt, stats, links — not a bare
    // gate. The excerpt is the first <p> (the direct-answer paragraph the
    // prerender gate measures) and the meta description, truncated to
    // ~160 chars. Nothing else gated renders here: no second paragraph,
    // no learn section, no cards.
    const excerpt = getLessonExcerpt(lessonId, lang);
    const puzzles = lesson.deck.puzzles.length;
    return (
      <PageContainer wide>
        <Seo
          title={`${lesson.title} · ${course.title} · Road to CISSP`}
          description={truncateDescription(excerpt || lesson.summary)}
          path={lessonHref(lesson)}
          jsonLd={breadcrumbJsonLd}
        />
        <PageHeader breadcrumbs={crumbs} eyebrow={lesson.summary} title={lesson.title} description={excerpt} />
        <div className="-mt-4 mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-small text-ink-2">
          <span>{t('common.minutes', { n: lesson.minutes })}</span>
          <span>{t('lesson.questionsPuzzles', { q: lesson.deck.cards.length, puzzles: puzzles ? tn('lesson.puzzles', puzzles) : '' })}</span>
        </div>
        {lesson.resources.length > 0 && (
          <section id="resources" aria-labelledby="resources-title" className="mt-10 scroll-mt-28">
            <h2 id="resources-title" className="text-heading text-ink-1">{t('lesson.resources')}</h2>
            <Card level={2} padding="sm" className="mt-4">
              <ul className="divide-y divide-black/[0.06]">
                {lesson.resources.map((r) => (
                  <li key={r.id}><ListLink href={r.url} title={r.title} /></li>
                ))}
              </ul>
            </Card>
          </section>
        )}
        <UpgradePrompt what={t('lesson.premiumWhat', { title: lesson.title })} />
        <nav aria-label={t('lesson.nav')} className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-6">
          {prev ? (
            <Button to={lessonHref(prev)} variant="ghost" icon={ArrowLeft}>{t('common.lesson', { n: prev.number })}</Button>
          ) : <span />}
          {next && <Button to={lessonHref(next)} variant="ghost" iconAfter={ArrowRight}>{t('common.lesson', { n: next.number })}</Button>}
        </nav>
      </PageContainer>
    );
  }

  const status = lessonStatus(state, lesson);
  const missionId = MISSION_FOR_LESSON[lesson.id];
  // Every lab for this lesson: the primary first, then any extras
  // (net-troubleshoot adds the Wireshark lab beside the DNS lab — the
  // primary's link never moves). One Launch Lab button per lab.
  const lessonLabs = labsForLesson(lesson.id);
  const hasVideo = hasWalkthroughVideo(lesson.id, lang);
  const title = <>{t('lesson.titleN', { n: lesson.number })}<RichText text={lesson.title} /></>;
  const c = content?.content || {};
  const resume = state.resume?.deckId === lesson.id ? state.resume : null;
  const best = state.lessons?.[lesson.id]?.best;
  // Recommended background. Nothing blocks the lesson, so this is a short note at the top: the
  // lesson before it, and the module it assumes. Two items at most, and none once it is passed.
  const prereq = lessonPrerequisites(state, lesson);
  const prereqItems = (status === 'completed' ? [] : [
    ...(prereq.previous ? [{ label: t('lesson.prereqLesson', { n: prereq.previous.number, title: localizeLesson(prereq.previous, lang).title }), to: lessonHref(prereq.previous) }] : []),
    ...prereq.modules.map((m) => ({ label: t('lesson.prereqModule', { course: localizeCourse(getCourse(m.courseSlug), lang).title, n: m.number }), to: moduleHref(m) })),
  ]).slice(0, 2);
  const puzzles = content?.puzzles?.length ?? lesson.deck.puzzles.length;
  const practiceLabel = resume ? t('lesson.resumePractice') : status === 'completed' ? t('lesson.practiseAgain') : t('lesson.startPractice');

  if (!content) {
    return (
      <PageContainer wide>
        <Seo
          title={`${lesson.title} · ${course.title} · Road to CISSP`}
          description={lesson.summary}
          path={lessonHref(lesson)}
        />
        <PageHeader breadcrumbs={crumbs} eyebrow={t('lesson.eyebrow', { course: course.title, n: module.number, module: module.title })} title={title} />
        {loadFailed ? (
          <div className="flex flex-col items-center py-16 text-center">
            <p className="text-title font-bold text-ink-1">{t('lesson.loadFailed')}</p>
            <p className="mt-2 text-body text-ink-2">{t('lesson.loadFailedText')}</p>
            <Button variant="secondary" size="lg" className="mt-6" onClick={() => setReloadKey((k) => k + 1)}>{t('common.retry')}</Button>
          </div>
        ) : (
          <div className="flex flex-col items-center py-16 text-center">
            <Loader2 size={28} className="animate-spin text-action" aria-hidden="true" />
            <p className="mt-4 text-body text-ink-2">{t('lesson.loading')}</p>
          </div>
        )}
      </PageContainer>
    );
  }

  // One view at a time (Spencer, 2026-11-23): the full text OR the slide
  // deck, never both stacked — the slide captions are the sections' own
  // paragraphs, so showing both made learners read them twice. Lessons
  // without a deck simply read as before.
  // With a verbatim lesson video the slides are redundant (Spencer,
  // 2026-12-16): video lessons read + watch, no Slides mode or nav.
  // Lessons without a video keep Read/Slides as before. A stored
  // 'slides' preference simply falls back to Read here.
  const hasSlides = c.slides?.length > 0 && !hasVideo;
  const showSlides = hasSlides && lessonView === 'slides';
  const sections = [
    hasVideo && { id: 'watch', label: t('lesson.watch') },
    showSlides && { id: 'slides', label: t('lesson.slides') },
    !showSlides && c.learn?.length && { id: 'learn', label: t('lesson.learn') },
    // A lesson with blueprint sheets gets an Architecture section even
    // without an ASCII diagram — the sheet is the architecture reference.
    (c.architecture || (BLUEPRINTS_FOR_LESSON[lesson.id]?.length ?? 0) > 0) && { id: 'architecture', label: t('lesson.architecture') },
    c.examples?.length && { id: 'examples', label: t('lesson.examples') },
    c.cheatSheet?.length && { id: 'cheat-sheet', label: t('lesson.cheatSheet') },
    c.further_reading?.length && { id: 'further-reading', label: t('lesson.furtherReading') },
    { id: 'practice', label: t('lesson.practice') },
    lesson.resources.length && { id: 'resources', label: t('lesson.resources') },
  ].filter(Boolean);

  return (
    <PageContainer wide>
      <Seo
        title={`${lesson.title} · ${course.title} · Road to CISSP`}
        description={lesson.summary}
        path={lessonHref(lesson)}
        jsonLd={breadcrumbJsonLd}
      />
      <PageHeader breadcrumbs={crumbs} eyebrow={t('lesson.eyebrow', { course: course.title, n: module.number, module: module.title })} title={title} />
      <div className="-mt-4 mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-small text-ink-2">
        <StatusBadge status={status} />
        <span>{t('common.minutes', { n: lesson.minutes })}</span>
        <span>{t('lesson.questionsPuzzles', { q: lesson.deck.cards.length, puzzles: puzzles ? tn('lesson.puzzles', puzzles) : '' })}</span>
        {best !== undefined && <span>{t('lesson.bestScore', { pct: best })}</span>}
      </div>

      <PrereqNotice className="mb-8" items={prereqItems} />

      {lang !== 'en' && content.lang && content.lang !== lang && (
        <p role="note" className="mb-8 rounded-control border border-amber-200 bg-amber-50 px-4 py-3 text-small text-amber-900">
          {t('lesson.translationPending')}
        </p>
      )}

      {/* Watch: bare YouTube-style player above Launch Lab (Spencer,
          2026-12-16) — no heading, title or blurb text, just the 16:9
          player with native controls/duration. Renders only once a real
          URL exists; no fake player, no coming-soon card. */}
      {hasVideo && (
        <section id="watch" aria-label={t(`video.${lesson.id}.title`)} className="mb-8 scroll-mt-28">
          {walkthrough?.url ? (
            isDirectVideo(walkthrough.url) ? (
              <LessonVideo url={walkthrough.url} nomusicUrl={walkthrough.nomusicUrl} poster={walkthrough.poster || walkthroughPosterFor(lesson.id, lang)} title={t(`video.${lesson.id}.title`)} />
            ) : (
              <Button href={walkthrough.url} size="lg" icon={Play} aria-label={t(`video.${lesson.id}.title`)} />
            )
          ) : videoLocked ? (
            <UpgradePrompt what={t('lesson.premiumWhat', { title: lesson.title })} />
          ) : (
            <div className="relative aspect-video w-full overflow-hidden rounded-control bg-black">
              {walkthroughPosterFor(lesson.id, lang) && (
                <img src={walkthroughPosterFor(lesson.id, lang)} alt="" className="aspect-video h-full w-full object-cover" />
              )}
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 size={28} className="animate-spin text-white" aria-hidden="true" />
              </div>
            </div>
          )}
        </section>
      )}

      {(VISUAL_LAB_FOR[lesson.id] || lessonLabs.length > 0) && (
        <div className="mb-8 flex flex-wrap gap-3">
          {VISUAL_LAB_FOR[lesson.id] && (
            <Button to={`/lab?item=${VISUAL_LAB_FOR[lesson.id]}`} variant="secondary" size="sm" icon={Eye} className="w-full justify-center sm:w-auto">
              {t('lesson.openVisualLab')}
            </Button>
          )}
          {lessonLabs.map((labId) => (
            <span key={labId} className="inline-flex flex-wrap items-center gap-3">
              <Button to={`/labs/${labId}`} variant="primary" size="sm" icon={TerminalSquare} className="w-full justify-center sm:w-auto">
                {lessonLabs.length > 1 ? t('lesson.launchLabNamed', { title: labTitle(labId) }) : t('lesson.launchLab')}
              </Button>
              {isLabFree(labId) && <FreeLabBadge />}
            </span>
          ))}
        </div>
      )}

      {/* Cypher: ungated — on every lesson page, not just the one with a
          mission (`missionId` only feeds the panel_opened analytics event).
          Since 2026-11-16 it is a floating "Ask Cypher" pill + slide-in
          panel (bottom sheet on phones), so it takes no space in the lesson
          flow: the lesson starts at the top. The guided deck lessons
          (/academy/:trackId/lesson/:deckId) are a different surface and
          don't use it — they have no reading body to ground on. */}
      <CypherLessonPanel lesson={lesson} missionId={missionId} lessonText={lessonTextFromContent(c)} furtherReading={c.further_reading} />

      {sections.length > 2 && (
        <nav aria-label={t('lesson.onThisPage')} className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-small">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="font-semibold text-ink-2 hover:text-ink-1">{s.label}</a>
          ))}
        </nav>
      )}

      <Card level={2} padding="lg" as="article" className="space-y-12">
        {hasSlides && (
          <div className="-mb-6">
            <LessonViewSwitch view={lessonView} onChange={setLessonView} />
          </div>
        )}

        {showSlides && (
          <div className="space-y-3">
            {/* Outline before the slide (Spencer, 2026-11-26): the lesson
                outline renders above the slide content in Slides mode. */}
            <LessonSlideCarousel
              id="slides"
              outlineFirst
              slides={c.slides}
              eyebrow={t('lesson.eyebrowShort', { course: course.title, n: module.number })}
              renderExplain={(slide, opts) => <CypherSlideExplain slide={slide} lessonTitle={lesson.title} standalone={opts?.standalone} />}
            />
            <p className="text-small text-ink-2">
              {t('lesson.slidesSummary')}{' '}
              <button
                type="button"
                onClick={() => setLessonView('read')}
                className="font-semibold text-action underline-offset-2 hover:underline"
              >
                {t('lesson.readFull')}
              </button>
            </p>
          </div>
        )}

        {!showSlides && (
        <Section id="overview" title={t('lesson.overview')}>
          {(c.overview || [lesson.summary]).map((p) => <Para key={p} text={p} />)}
          {!content.content && (
            <div className="mt-2">
              <p className="text-body text-ink-2">{t('lesson.taughtThroughPractice')}</p>
              <PracticeEnglishNotice
                practice={{ lang: content.deckLang, translatedCards: content.translatedCards, cardCount: content.cardCount, translatedPuzzles: content.translatedPuzzles, puzzleCount: content.puzzleCount }}
                showCounts
                className="mt-3"
              />
              <ul className="mt-3 space-y-2">
                {(content.deckCards || []).slice(0, SAMPLE_QUESTIONS).map((card) => (
                  <li key={card.id} className="flex gap-3 text-lesson text-ink-1">
                    <span aria-hidden="true" className="text-ink-3">–</span>
                    <RichText text={card.q} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Section>
        )}

        {!showSlides && c.learn?.length > 0 && (
          <Section id="learn" title={t('lesson.learn')}>
            {c.learn.map((part) => (
              <div key={part.heading} className="space-y-3">
                <h3 className="text-heading text-ink-1">{part.heading}</h3>
                {part.body.map((p, j) => (typeof p === 'string'
                  ? <Para key={p} text={p} />
                  : <LayerStack key={j} stack={p.stack} />))}
              </div>
            ))}
          </Section>
        )}

        {(c.architecture || (BLUEPRINTS_FOR_LESSON[lesson.id]?.length ?? 0) > 0) && (
          <Section id="architecture" title={t('lesson.architecture')}>
            {c.architecture && (
              <figure>
                <pre className="overflow-x-auto rounded-control border border-terminal-border bg-terminal-bg p-5 font-mono text-small leading-relaxed text-terminal-text">{c.architecture.diagram}</pre>
                <figcaption className="mt-3 text-small text-ink-2">{c.architecture.caption}</figcaption>
              </figure>
            )}
            {(BLUEPRINTS_FOR_LESSON[lesson.id] || []).map((b) => (
              <LessonBlueprint key={b.src} src={b.src} alt={b.alt} caption={b.caption} />
            ))}
          </Section>
        )}

        {c.examples?.length > 0 && (
          <Section id="examples" title={t('lesson.examples')}>
            {c.examples.map((ex) => (
              <div key={ex.title}>
                <h3 className="text-heading text-ink-1">{ex.title}</h3>
                <CodeBlock code={ex.code} />
                {ex.explanation && <p className="mt-3 max-w-reading text-body text-ink-2"><RichText text={ex.explanation} /></p>}
              </div>
            ))}
          </Section>
        )}

        {c.cheatSheet?.length > 0 && (
          <>
            <CypherNote text={content.cipherNote} />
            <Section id="cheat-sheet" title={t('lesson.cheatSheet')}>
            <div className="overflow-x-auto">
            <table className="w-full text-left text-body">
              <thead className="sr-only">
                <tr><th scope="col">{t('lesson.term')}</th><th scope="col">{t('lesson.meaning')}</th></tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08]">
                {c.cheatSheet.map(([term, meaning]) => (
                  <tr key={term}>
                    <th scope="row" className="w-2/5 py-3 pr-4 align-top font-semibold text-ink-1">{term}</th>
                    <td className="py-3 text-ink-2">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
            </Section>
          </>
        )}
      </Card>

      {/* Further reading: free public pages that go deeper on topics this
          lesson only touches (official docs, open-source project docs).
          Between the reading and practice — where a learner looks after
          reading, before the practice handoff. Renders only when the
          lesson lists links; Cypher points at them from the panel above
          (by topic, never by URL). */}
      {c.further_reading?.length > 0 && (
        <section id="further-reading" aria-labelledby="further-reading-title" className="mt-10 scroll-mt-28">
          <h2 id="further-reading-title" className="text-heading text-ink-1">{t('lesson.furtherReading')}</h2>
          <p className="mt-2 text-body text-ink-2">
            {t('lesson.furtherText')}
          </p>
          <Card level={2} padding="sm" className="mt-4">
            <ul className="divide-y divide-black/[0.06]">
              {c.further_reading.map((link) => (
                <li key={link.url}><ListLink href={link.url} title={link.title} /></li>
              ))}
            </ul>
          </Card>
        </section>
      )}

      <Card as="section" id="practice" aria-labelledby="practice-title" padding="lg" className="mt-6 scroll-mt-28">
        <h2 id="practice-title" className="text-heading text-ink-1">{t('lesson.practice')}</h2>
        <p className="mt-2 max-w-reading text-body text-ink-2">
          {t('lesson.practiceText', { q: lesson.deck.cards.length, puzzles: puzzles ? tn('lesson.puzzles', puzzles) : '', pct: PASS_PCT })}
        </p>
        <PracticeEnglishNotice
          practice={{ lang: content.deckLang, translatedCards: content.translatedCards, cardCount: content.cardCount, translatedPuzzles: content.translatedPuzzles, puzzleCount: content.puzzleCount }}
          showCounts
          className="mt-4"
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button to={playerHref(lesson)} size="lg" icon={resume ? RotateCcw : Play}>{practiceLabel}</Button>
          {status === 'completed' && (
            <Button to={`/academy/${lesson.trackId}/deck/${lesson.id}?mode=quiz`} size="lg" variant="secondary" icon={Zap}>
              {t('lesson.quickQuiz')}
            </Button>
          )}
        </div>
        {status === 'completed' && (
          <p className="mt-3 text-small text-ink-2">{t('lesson.quickQuizText')}</p>
        )}
      </Card>

      {lesson.resources.length > 0 && (
        <section id="resources" aria-labelledby="resources-title" className="mt-10 scroll-mt-28">
          <h2 id="resources-title" className="text-heading text-ink-1">{t('lesson.resources')}</h2>
          <Card level={2} padding="sm" className="mt-4">
            <ul className="divide-y divide-black/[0.06]">
              {lesson.resources.map((r) => (
                <li key={r.id}><ListLink href={r.url} title={r.title} /></li>
              ))}
            </ul>
          </Card>
          {BLUEPRINT_POSTER.lessonId === lesson.id && (
            <LessonBlueprint src={BLUEPRINT_POSTER.src} alt={BLUEPRINT_POSTER.alt} caption={BLUEPRINT_POSTER.caption} />
          )}
        </section>
      )}

      <nav aria-label={t('lesson.nav')} className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-6">
        {prev ? (
          <Button to={lessonHref(prev)} variant="ghost" icon={ArrowLeft}>{t('common.lesson', { n: prev.number })}</Button>
        ) : <span />}
        {next && <Button to={lessonHref(next)} variant="ghost" iconAfter={ArrowRight}>{t('common.lesson', { n: next.number })}</Button>}
      </nav>
    </PageContainer>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 space-y-4">
      <h2 id={`${id}-title`} className="text-caption font-semibold uppercase tracking-wider text-ink-2">{title}</h2>
      {children}
    </section>
  );
}

const Para = ({ text }) => (
  <p className="max-w-reading text-lesson text-ink-1">
    <RichText text={text} />
  </p>
);

function CodeBlock({ code }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false); // clipboard blocked: the code is still selectable
    }
  };
  return (
    <div className="mt-3 overflow-hidden rounded-control border border-terminal-border bg-terminal-bg">
      <div className="flex justify-end border-b border-terminal-border px-2 py-1.5">
        <button
          type="button"
          onClick={copy}
          aria-live="polite"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-control px-3 text-small font-semibold text-terminal-muted transition-colors hover:bg-white/10 hover:text-terminal-bright"
        >
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copied ? t('lesson.copied') : t('lesson.copyCode')}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-small leading-relaxed text-terminal-text">{code}</pre>
    </div>
  );
}
