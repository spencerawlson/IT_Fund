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
import { getLessonContent, getDeckContent, getFreeLessonContentSync, lessonTextFromContent } from '@/lib/content';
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

// Recorded GUI walkthroughs ("Watch"), one per lesson. The video itself is
// Spencer's step: he records the same capture open in desktop Wireshark.
// The slot renders an honest coming-soon note while `url` is null — no fake
// player, no dead link — and the real video from this ONE field once he
// pastes the URL (a direct .mp4/.webm/.mov file plays inline; anything else
// links out). A lesson renders a Watch section only when it has an entry
// here. (There is no video-placeholder pattern to reuse: PR #52 removed the
// Video Explainer placeholders, so this slot follows the Further reading
// section's shape instead — between the reading article and Practice.)
const WALKTHROUGH_VIDEO_FOR = {
  // Verbatim full-lesson video (7m20s, 1920×1080, script = lesson text
  // word-for-word), hosted on public R2 bucket road2cissp-videos
  // (Spencer approved public, Dec 16 2026). MP4 not committed to git.
  'sec-malware': {
    // Faststart remux (moov first, 48 kHz stereo AAC): the original
    // upload had moov at the end of the file and 96 kHz mono audio,
    // which iOS Safari showed as a black player that would not start.
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-malware-verbatim-16x9-faststart.mp4',
    poster: '/sec-malware-video-poster.jpg',
  },
  // Verbatim full-lesson videos, public R2 bucket road2cissp-videos
  // (Spencer approved public, Dec 16 2026). MP4s not committed to git.
  'net-osi': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-osi-verbatim-16x9-faststart.mp4',
    poster: '/net-osi-video-poster.jpg',
  },
  'net-ports': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-ports-verbatim-16x9-faststart.mp4',
    poster: '/net-ports-video-poster.jpg',
  },
  'net-devices-media': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-devices-media-verbatim-16x9-faststart.mp4',
    poster: '/net-devices-media-video-poster.jpg',
  },
  'net-ip-subnet': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-ip-subnet-verbatim-16x9-faststart.mp4',
    poster: '/net-ip-subnet-video-poster.jpg',
  },
  'net-switch-route': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-switch-route-verbatim-16x9-faststart.mp4',
    poster: '/net-switch-route-video-poster.jpg',
  },
  'net-services-wireless': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-services-wireless-verbatim-16x9-faststart.mp4',
    poster: '/net-services-wireless-video-poster.jpg',
  },
  'net-troubleshoot': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-troubleshoot-verbatim-16x9.mp4',
    poster: '/net-troubleshoot-video-poster.jpg',
  },
  'net-ops': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-ops-verbatim-16x9.mp4',
    poster: '/net-ops-video-poster.jpg',
  },
  'net-security': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-security-verbatim-16x9.mp4',
    poster: '/net-security-video-poster.jpg',
  },
  'rt-routing-security': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-routing-security-verbatim-16x9.mp4',
    poster: '/rt-routing-security-video-poster.jpg',
  },
  'it-what-is-it': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-what-is-it-verbatim-16x9.mp4',
    poster: '/it-what-is-it-video-poster.jpg',
  },
  // Dec 17 batch, Spencer approved. Faststart MP4s (moov first).
  'sec-ops': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-ops-verbatim-16x9.mp4',
    poster: '/sec-ops-video-poster.jpg',
  },
  'sec-governance': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-governance-verbatim-16x9.mp4',
    poster: '/sec-governance-video-poster.jpg',
  },
  'sec-ai-apps': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-ai-apps-verbatim-16x9.mp4',
    poster: '/sec-ai-apps-video-poster.jpg',
  },
  // Dec 18 batch: EN verbatim videos matching the existing FR/ES set
  // (Intro IT, Linux, Security+). Faststart MP4s (moov first), public R2.
  'it-hardware': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-hardware-verbatim-16x9.mp4',
    poster: '/it-hardware-video-poster.jpg',
  },
  'it-binary-basics': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-binary-basics-verbatim-16x9.mp4',
    poster: '/it-binary-basics-video-poster.jpg',
  },
  'it-os-boot': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-os-boot-verbatim-16x9.mp4',
    poster: '/it-os-boot-video-poster.jpg',
  },
  'it-storage-memory': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-storage-memory-verbatim-16x9.mp4',
    poster: '/it-storage-memory-video-poster.jpg',
  },
  'it-files-cli': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-files-cli-verbatim-16x9.mp4',
    poster: '/it-files-cli-video-poster.jpg',
  },
  'lx-cli': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-cli-verbatim-16x9.mp4',
    poster: '/lx-cli-video-poster.jpg',
  },
  'lx-perms': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-perms-verbatim-16x9.mp4',
    poster: '/lx-perms-video-poster.jpg',
  },
  'lx-users': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-users-verbatim-16x9.mp4',
    poster: '/lx-users-video-poster.jpg',
  },
  'lx-text': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-text-verbatim-16x9.mp4',
    poster: '/lx-text-video-poster.jpg',
  },
  'lx-packages': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-packages-verbatim-16x9.mp4',
    poster: '/lx-packages-video-poster.jpg',
  },
  'lx-systemd': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-systemd-verbatim-16x9.mp4',
    poster: '/lx-systemd-video-poster.jpg',
  },
  'lx-network': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-network-verbatim-16x9.mp4',
    poster: '/lx-network-video-poster.jpg',
  },
  'lx-bash': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-bash-verbatim-16x9.mp4',
    poster: '/lx-bash-video-poster.jpg',
  },
  'lx-logs': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-logs-verbatim-16x9.mp4',
    poster: '/lx-logs-video-poster.jpg',
  },
  'lx-secure': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-secure-verbatim-16x9.mp4',
    poster: '/lx-secure-video-poster.jpg',
  },
  'sec-concepts': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-concepts-verbatim-16x9.mp4',
    poster: '/sec-concepts-video-poster.jpg',
  },
  'sec-threats': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-threats-verbatim-16x9.mp4',
    poster: '/sec-threats-video-poster.jpg',
  },
  'sec-crypto': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-crypto-verbatim-16x9.mp4',
    poster: '/sec-crypto-video-poster.jpg',
  },
  'sec-iam': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-iam-verbatim-16x9.mp4',
    poster: '/sec-iam-video-poster.jpg',
  },
  'sec-architecture': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-architecture-verbatim-16x9.mp4',
    poster: '/sec-architecture-video-poster.jpg',
  },
  // Dec 19 batch: first 3 Cybersecurity Operations lessons, EN/fr-FR/es
  // together (3 new lessons/day, exact parity). Faststart MP4s, public R2.
  'cy-linux': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-linux-verbatim-16x9.mp4',
    poster: '/cy-linux-video-poster.jpg',
  },
  'cy-frameworks': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-frameworks-verbatim-16x9.mp4',
    poster: '/cy-frameworks-video-poster.jpg',
  },
  'cy-soc': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-soc-verbatim-16x9.mp4',
    poster: '/cy-soc-video-poster.jpg',
  },  // Dec 19 slice C: first 3 CISSP lessons (catalogue order), EN/fr-FR/es
  // together (3 new lessons/day, exact parity). Faststart MP4s, public R2.
  'cissp-mindset': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-mindset-verbatim-16x9.mp4',
    poster: '/cissp-mindset-video-poster.jpg',
  },
  'cissp-d1': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d1-verbatim-16x9.mp4',
    poster: '/cissp-d1-video-poster.jpg',
  },
  'cissp-d1b': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d1b-verbatim-16x9.mp4',
    poster: '/cissp-d1b-video-poster.jpg',
  },  // Dec 19 slice C batch 2: CISSP cissp-d2/cissp-d2b/cissp-d3.
  'cissp-d2': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d2-verbatim-16x9.mp4',
    poster: '/cissp-d2-video-poster.jpg',
  },
  'cissp-d2b': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d2b-verbatim-16x9.mp4',
    poster: '/cissp-d2b-video-poster.jpg',
  },
  'cissp-d3': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d3-verbatim-16x9.mp4',
    poster: '/cissp-d3-video-poster.jpg',
  },
  // Dec 20 batch: CISSP cissp-d3b/cissp-d4/cissp-d4b, EN/fr-FR/es together.
  'cissp-d3b': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d3b-verbatim-16x9.mp4',
    poster: '/cissp-d3b-video-poster.jpg',
  },
  'cissp-d4': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d4-verbatim-16x9.mp4',
    poster: '/cissp-d4-video-poster.jpg',
  },
  'cissp-d4b': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d4b-verbatim-16x9.mp4',
    poster: '/cissp-d4b-video-poster.jpg',
  },
  // Dec 20 batch 2: CISSP cissp-d5/cissp-d5b/cissp-d6, EN/fr-FR/es together.
  'cissp-d5': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d5-verbatim-16x9.mp4',
    poster: '/cissp-d5-video-poster.jpg',
  },
  'cissp-d5b': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d5b-verbatim-16x9.mp4',
    poster: '/cissp-d5b-video-poster.jpg',
  },
  'cissp-d6': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d6-verbatim-16x9.mp4',
    poster: '/cissp-d6-video-poster.jpg',
  },
  // Dec 20 final: CISSP cissp-d6b/cissp-d7/cissp-d7b, EN/fr-FR/es together.
  'cissp-d6b': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d6b-verbatim-16x9.mp4',
    poster: '/cissp-d6b-video-poster.jpg',
  },
  'cissp-d7': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d7-verbatim-16x9.mp4',
    poster: '/cissp-d7-video-poster.jpg',
  },
  'cissp-d7b': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d7b-verbatim-16x9.mp4',
    poster: '/cissp-d7b-video-poster.jpg',
  },
  // Dec 20 final: CISSP cissp-d8/cissp-d8b/cissp-cap-d1, EN/fr-FR/es together.
  'cissp-d8': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d8-verbatim-16x9.mp4',
    poster: '/cissp-d8-video-poster.jpg',
  },
  'cissp-d8b': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d8b-verbatim-16x9.mp4',
    poster: '/cissp-d8b-video-poster.jpg',
  },
  'cissp-cap-d1': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d1-verbatim-16x9.mp4',
    poster: '/cissp-cap-d1-video-poster.jpg',
  },
  // Dec 20 final: CISSP cissp-cap-d2/cissp-cap-d3/cissp-cap-d4, EN/fr-FR/es together.
  'cissp-cap-d2': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d2-verbatim-16x9.mp4',
    poster: '/cissp-cap-d2-video-poster.jpg',
  },
  'cissp-cap-d3': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d3-verbatim-16x9.mp4',
    poster: '/cissp-cap-d3-video-poster.jpg',
  },
  'cissp-cap-d4': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d4-verbatim-16x9.mp4',
    poster: '/cissp-cap-d4-video-poster.jpg',
  },
  // Dec 20 final: CISSP cissp-cap-d5/cissp-cap-d6/cissp-cap-d7, EN/fr-FR/es together.
  'cissp-cap-d5': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d5-verbatim-16x9.mp4',
    poster: '/cissp-cap-d5-video-poster.jpg',
  },
  'cissp-cap-d6': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d6-verbatim-16x9.mp4',
    poster: '/cissp-cap-d6-video-poster.jpg',
  },
  'cissp-cap-d7': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d7-verbatim-16x9.mp4',
    poster: '/cissp-cap-d7-video-poster.jpg',
  },
  // Dec 20 final: CISSP cissp-cap-d8, EN/fr-FR/es together.
  'cissp-cap-d8': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d8-verbatim-16x9.mp4',
    poster: '/cissp-cap-d8-video-poster.jpg',
  },
  // Dec 21: Cybersecurity cy-web/cy-pentest/cy-detection, EN/fr-FR/es together.
  'cy-web': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-web-verbatim-16x9.mp4',
    poster: '/cy-web-video-poster.jpg',
  },
  'cy-pentest': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-pentest-verbatim-16x9.mp4',
    poster: '/cy-pentest-video-poster.jpg',
  },
  'cy-detection': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-detection-verbatim-16x9.mp4',
    poster: '/cy-detection-video-poster.jpg',
  },
  // Dec 21 batch 2: Cybersecurity cy-ir-forensics/cy-ad-cloud-attacks/cy-threat-intel, EN/fr-FR/es together.
  'cy-ir-forensics': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-ir-forensics-verbatim-16x9.mp4',
    poster: '/cy-ir-forensics-video-poster.jpg',
  },
  'cy-ad-cloud-attacks': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-ad-cloud-attacks-verbatim-16x9.mp4',
    poster: '/cy-ad-cloud-attacks-video-poster.jpg',
  },
  'cy-threat-intel': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-threat-intel-verbatim-16x9.mp4',
    poster: '/cy-threat-intel-video-poster.jpg',
  },
  // Dec 21 batch 3: Cybersecurity cy-detection-labs/cy-threat-actors/cy-malware, EN/fr-FR/es together.
  'cy-detection-labs': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-detection-labs-verbatim-16x9.mp4',
    poster: '/cy-detection-labs-video-poster.jpg',
  },
  'cy-threat-actors': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-threat-actors-verbatim-16x9.mp4',
    poster: '/cy-threat-actors-video-poster.jpg',
  },
  'cy-malware': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-malware-verbatim-16x9.mp4',
    poster: '/cy-malware-video-poster.jpg',
  },
  // Dec 21 videos20 batch: Lessons cy-vulns/cy-cloud-arch/cy-net-arch/cy-secure-proto/cy-crypto, EN/fr-FR/es together.
  'cy-vulns': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-vulns-verbatim-16x9.mp4',
    poster: '/cy-vulns-video-poster.jpg',
  },
  'cy-cloud-arch': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-cloud-arch-verbatim-16x9.mp4',
    poster: '/cy-cloud-arch-video-poster.jpg',
  },
  'cy-net-arch': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-net-arch-verbatim-16x9.mp4',
    poster: '/cy-net-arch-video-poster.jpg',
  },
  'cy-secure-proto': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-secure-proto-verbatim-16x9.mp4',
    poster: '/cy-secure-proto-video-poster.jpg',
  },
  'cy-crypto': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-crypto-verbatim-16x9.mp4',
    poster: '/cy-crypto-video-poster.jpg',
  },
  // Dec 21 videos20 batch: Lessons cy-concepts/cy-risk/cy-governance/secplus-soc-scenarios/secplus-hardening-vuln, EN/fr-FR/es together.
  'cy-concepts': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-concepts-verbatim-16x9.mp4',
    poster: '/cy-concepts-video-poster.jpg',
  },
  'cy-risk': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-risk-verbatim-16x9.mp4',
    poster: '/cy-risk-video-poster.jpg',
  },
  'cy-governance': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-governance-verbatim-16x9.mp4',
    poster: '/cy-governance-video-poster.jpg',
  },
  'secplus-soc-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-soc-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-soc-scenarios-video-poster.jpg',
  },
  'secplus-hardening-vuln': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-hardening-vuln-verbatim-16x9.mp4',
    poster: '/secplus-hardening-vuln-video-poster.jpg',
  },
  // Dec 21 videos20 batch: Lessons secplus-secops-tooling/secplus-ir-scenarios/secplus-threat-scenarios/secplus-malware-scenarios/secplus-social-web-scenarios, EN/fr-FR/es together.
  'secplus-secops-tooling': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-secops-tooling-verbatim-16x9.mp4',
    poster: '/secplus-secops-tooling-video-poster.jpg',
  },
  'secplus-ir-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-ir-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-ir-scenarios-video-poster.jpg',
  },
  'secplus-threat-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-threat-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-threat-scenarios-video-poster.jpg',
  },
  'secplus-malware-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-malware-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-malware-scenarios-video-poster.jpg',
  },
  'secplus-social-web-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-social-web-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-social-web-scenarios-video-poster.jpg',
  },
  // Dec 22 videos20 batch D: Lessons secplus-vuln-scenarios/secplus-cloud-scenarios/cl-concepts/cl-core-services/cl-billing-support, EN/fr-FR/es together.
  'secplus-vuln-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-vuln-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-vuln-scenarios-video-poster.jpg',
  },
  'secplus-cloud-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-cloud-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-cloud-scenarios-video-poster.jpg',
  },
  'cl-concepts': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-concepts-verbatim-16x9.mp4',
    poster: '/cl-concepts-video-poster.jpg',
  },
  'cl-core-services': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-core-services-verbatim-16x9.mp4',
    poster: '/cl-core-services-video-poster.jpg',
  },
  'cl-billing-support': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-billing-support-verbatim-16x9.mp4',
    poster: '/cl-billing-support-video-poster.jpg',
  },
  // Dec 22 Python batch: Lessons py-basics/py-flow/py-collections, EN/fr-FR/es together.
  'py-basics': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-basics-verbatim-16x9.mp4',
    poster: '/py-basics-video-poster.jpg',
  },
  'py-flow': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-flow-verbatim-16x9.mp4',
    poster: '/py-flow-video-poster.jpg',
  },
  'py-collections': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-collections-verbatim-16x9.mp4',
    poster: '/py-collections-video-poster.jpg',
  },
  // Dec 22 Python batch 2: Lessons py-files-errors/py-oop/py-automation, EN/fr-FR/es together.
  'py-files-errors': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-files-errors-verbatim-16x9.mp4',
    poster: '/py-files-errors-video-poster.jpg',
  },
  'py-oop': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-oop-verbatim-16x9.mp4',
    poster: '/py-oop-video-poster.jpg',
  },
  'py-automation': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-automation-verbatim-16x9.mp4',
    poster: '/py-automation-video-poster.jpg',
  },
  // Dec 22 Python batch 3: Lessons py-concurrency/py-testing-packaging/py-security-tools, EN/fr-FR/es together.
  'py-concurrency': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-concurrency-verbatim-16x9.mp4',
    poster: '/py-concurrency-video-poster.jpg',
  },
  'py-testing-packaging': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-testing-packaging-verbatim-16x9.mp4',
    poster: '/py-testing-packaging-video-poster.jpg',
  },
  'py-security-tools': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-security-tools-verbatim-16x9.mp4',
    poster: '/py-security-tools-video-poster.jpg',
  },
  // Dec 22 Routing batch: Lessons rt-static/rt-rip/rt-eigrp, EN/fr-FR/es together.
  'rt-static': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-static-verbatim-16x9.mp4',
    poster: '/rt-static-video-poster.jpg',
  },
  'rt-rip': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-rip-verbatim-16x9.mp4',
    poster: '/rt-rip-video-poster.jpg',
  },
  'rt-eigrp': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-eigrp-verbatim-16x9.mp4',
    poster: '/rt-eigrp-video-poster.jpg',
  },
  // Dec 22 Routing batch 2: Lessons rt-fundamentals/rt-ospf/rt-isis, EN/fr-FR/es together.
  'rt-fundamentals': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-fundamentals-verbatim-16x9.mp4',
    poster: '/rt-fundamentals-video-poster.jpg',
  },
  'rt-ospf': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-ospf-verbatim-16x9.mp4',
    poster: '/rt-ospf-video-poster.jpg',
  },
  'rt-isis': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-isis-verbatim-16x9.mp4',
    poster: '/rt-isis-video-poster.jpg',
  },
  // Dec 22 Routing batch 3: Lessons rt-bgp/rt-redistribution/rt-routing-troubleshooting, EN/fr-FR/es together.
  'rt-bgp': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-bgp-verbatim-16x9.mp4',
    poster: '/rt-bgp-video-poster.jpg',
  },
  'rt-redistribution': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-redistribution-verbatim-16x9.mp4',
    poster: '/rt-redistribution-video-poster.jpg',
  },
  'rt-routing-troubleshooting': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-routing-troubleshooting-verbatim-16x9.mp4',
    poster: '/rt-routing-troubleshooting-video-poster.jpg',
  },
  // Dec 22 Security+ scenarios batch: Lessons secplus-netarch-scenarios/secplus-dataprotect-scenarios/secplus-resilience-scenarios, EN/fr-FR/es together.
  'secplus-netarch-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-netarch-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-netarch-scenarios-video-poster.jpg',
  },
  'secplus-dataprotect-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-dataprotect-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-dataprotect-scenarios-video-poster.jpg',
  },
  'secplus-resilience-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-resilience-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-resilience-scenarios-video-poster.jpg',
  },
  // Dec 22 Security+ scenarios batch: Lessons secplus-concepts-scenarios/secplus-crypto-scenarios/secplus-risk-scenarios, EN/fr-FR/es together.
  'secplus-concepts-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-concepts-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-concepts-scenarios-video-poster.jpg',
  },
  'secplus-crypto-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-crypto-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-crypto-scenarios-video-poster.jpg',
  },
  'secplus-risk-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-risk-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-risk-scenarios-video-poster.jpg',
  },
  // Dec 23 lesson-video batch: Lessons secplus-governance-scenarios/secplus-thirdparty-scenarios/cl-networking, EN/fr-FR/es together.
  'secplus-governance-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-governance-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-governance-scenarios-video-poster.jpg',
  },
  'secplus-thirdparty-scenarios': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-thirdparty-scenarios-verbatim-16x9.mp4',
    poster: '/secplus-thirdparty-scenarios-video-poster.jpg',
  },
  'cl-networking': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-networking-verbatim-16x9.mp4',
    poster: '/cl-networking-video-poster.jpg',
  },
  // Dec 23 lesson-video batch 2: Lessons cl-architecture/cl-containers-iac/cl-security, EN/fr-FR/es together.
  'cl-architecture': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-architecture-verbatim-16x9.mp4',
    poster: '/cl-architecture-video-poster.jpg',
  },
  'cl-containers-iac': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-containers-iac-verbatim-16x9.mp4',
    poster: '/cl-containers-iac-video-poster.jpg',
  },
  'cl-security': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-security-verbatim-16x9.mp4',
    poster: '/cl-security-video-poster.jpg',
  },
  // Dec 23 lesson-video batch 3: Lessons cl-ccsp/cl-sre/saa-iam, EN/fr-FR/es together.
  'cl-ccsp': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-ccsp-verbatim-16x9.mp4',
    poster: '/cl-ccsp-video-poster.jpg',
  },
  'cl-sre': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-sre-verbatim-16x9.mp4',
    poster: '/cl-sre-video-poster.jpg',
  },
  'saa-iam': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-iam-verbatim-16x9.mp4',
    poster: '/saa-iam-video-poster.jpg',
  },
  // Dec 23 lesson-video batch 4: Lessons saa-network-security/saa-data-protection/saa-ha-compute, EN/fr-FR/es together.
  'saa-network-security': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-network-security-verbatim-16x9.mp4',
    poster: '/saa-network-security-video-poster.jpg',
  },
  'saa-data-protection': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-data-protection-verbatim-16x9.mp4',
    poster: '/saa-data-protection-video-poster.jpg',
  },
  'saa-ha-compute': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-ha-compute-verbatim-16x9.mp4',
    poster: '/saa-ha-compute-video-poster.jpg',
  },
  // Dec 23 lesson-video batch 5: Lessons saa-decoupling/saa-backup-dr/saa-storage, EN/fr-FR/es together.
  'saa-decoupling': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-decoupling-verbatim-16x9.mp4',
    poster: '/saa-decoupling-video-poster.jpg',
  },
  'saa-backup-dr': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-backup-dr-verbatim-16x9.mp4',
    poster: '/saa-backup-dr-video-poster.jpg',
  },
  'saa-storage': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-storage-verbatim-16x9.mp4',
    poster: '/saa-storage-video-poster.jpg',
  },
  // Dec 23 lesson-video batch 6: Lessons saa-databases/saa-caching-cdn/saa-compute-cost, EN/fr-FR/es together.
  'saa-databases': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-databases-verbatim-16x9.mp4',
    poster: '/saa-databases-video-poster.jpg',
  },
  'saa-caching-cdn': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-caching-cdn-verbatim-16x9.mp4',
    poster: '/saa-caching-cdn-video-poster.jpg',
  },
  'saa-compute-cost': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-compute-cost-verbatim-16x9.mp4',
    poster: '/saa-compute-cost-video-poster.jpg',
  },
  // Dec 24 lesson-video batch: Lessons saa-storage-cost/cysa-soc-foundations/cysa-vuln-basics, EN/fr-FR/es together.
  'saa-storage-cost': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-storage-cost-verbatim-16x9.mp4',
    poster: '/saa-storage-cost-video-poster.jpg',
  },
  'cysa-soc-foundations': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-soc-foundations-verbatim-16x9.mp4',
    poster: '/cysa-soc-foundations-video-poster.jpg',
  },
  'cysa-vuln-basics': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-vuln-basics-verbatim-16x9.mp4',
    poster: '/cysa-vuln-basics-video-poster.jpg',
  },
  // Dec 25 lesson-video batch: Lessons cysa-siem-soar/cysa-threat-hunting/cysa-vuln-management, EN/fr-FR/es together.
  'cysa-siem-soar': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-siem-soar-verbatim-16x9.mp4',
    poster: '/cysa-siem-soar-video-poster.jpg',
  },
  'cysa-threat-hunting': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-threat-hunting-verbatim-16x9.mp4',
    poster: '/cysa-threat-hunting-video-poster.jpg',
  },
  'cysa-vuln-management': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-vuln-management-verbatim-16x9.mp4',
    poster: '/cysa-vuln-management-video-poster.jpg',
  },
  // Dec 26 benchmark lesson-video batch: Lessons cysa-incident-response/cysa-attack-frameworks/cysa-reporting, EN/fr-FR/es together.
  'cysa-incident-response': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-incident-response-benchmark-en.mp4',
    poster: '/cysa-incident-response-video-poster.jpg',
  },
  'cysa-attack-frameworks': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-attack-frameworks-benchmark-en.mp4',
    poster: '/cysa-attack-frameworks-video-poster.jpg',
  },
  'cysa-reporting': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-reporting-benchmark-en.mp4',
    poster: '/cysa-reporting-video-poster.jpg',
  },
  // Dec 26 benchmark lesson-video batch: Lessons awss-threat-detect/awss-logging/awss-iam-foundations, EN/fr-FR/es together.
  'awss-threat-detect': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/awss-threat-detect-benchmark-en.mp4',
    poster: '/awss-threat-detect-video-poster.jpg',
  },
  'awss-logging': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/awss-logging-benchmark-en.mp4',
    poster: '/awss-logging-video-poster.jpg',
  },
  'awss-iam-foundations': {
    url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/awss-iam-foundations-benchmark-en.mp4',
    poster: '/awss-iam-foundations-video-poster.jpg',
  },
};

// Native FR-FR / ES verbatim lesson videos (Spencer approved Dec 17 2026;
// Intro IT, Networking and Linux batches added the same day),
// public R2 bucket road2cissp-videos. Selected by UI language; English
// entry above is the fallback. Only commands/code stay English in-script.
const WALKTHROUGH_VIDEO_I18N = {
  'sec-concepts': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-concepts-fr-verbatim-16x9.mp4', poster: '/sec-concepts-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-concepts-es-verbatim-16x9.mp4', poster: '/sec-concepts-es-video-poster.jpg' },
  },
  'sec-threats': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-threats-fr-verbatim-16x9.mp4', poster: '/sec-threats-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-threats-es-verbatim-16x9.mp4', poster: '/sec-threats-es-video-poster.jpg' },
  },
  'sec-malware': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-malware-fr-verbatim-16x9.mp4', poster: '/sec-malware-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-malware-es-verbatim-16x9.mp4', poster: '/sec-malware-es-video-poster.jpg' },
  },
  'sec-crypto': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-crypto-fr-verbatim-16x9.mp4', poster: '/sec-crypto-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-crypto-es-verbatim-16x9.mp4', poster: '/sec-crypto-es-video-poster.jpg' },
  },
  'sec-iam': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-iam-fr-verbatim-16x9.mp4', poster: '/sec-iam-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-iam-es-verbatim-16x9.mp4', poster: '/sec-iam-es-video-poster.jpg' },
  },
  'sec-architecture': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-architecture-fr-verbatim-16x9.mp4', poster: '/sec-architecture-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-architecture-es-verbatim-16x9.mp4', poster: '/sec-architecture-es-video-poster.jpg' },
  },
  'sec-ops': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-ops-fr-verbatim-16x9.mp4', poster: '/sec-ops-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-ops-es-verbatim-16x9.mp4', poster: '/sec-ops-es-video-poster.jpg' },
  },
  'sec-governance': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-governance-fr-verbatim-16x9.mp4', poster: '/sec-governance-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-governance-es-verbatim-16x9.mp4', poster: '/sec-governance-es-video-poster.jpg' },
  },
  'sec-ai-apps': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-ai-apps-fr-verbatim-16x9.mp4', poster: '/sec-ai-apps-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/sec-ai-apps-es-verbatim-16x9.mp4', poster: '/sec-ai-apps-es-video-poster.jpg' },
  },
  'it-what-is-it': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-what-is-it-fr-verbatim-16x9.mp4', poster: '/it-what-is-it-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-what-is-it-es-verbatim-16x9.mp4', poster: '/it-what-is-it-es-video-poster.jpg' },
  },
  'it-binary-basics': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-binary-basics-fr-verbatim-16x9.mp4', poster: '/it-binary-basics-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-binary-basics-es-verbatim-16x9.mp4', poster: '/it-binary-basics-es-video-poster.jpg' },
  },
  'it-hardware': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-hardware-fr-verbatim-16x9.mp4', poster: '/it-hardware-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-hardware-es-verbatim-16x9.mp4', poster: '/it-hardware-es-video-poster.jpg' },
  },
  'it-storage-memory': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-storage-memory-fr-verbatim-16x9.mp4', poster: '/it-storage-memory-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-storage-memory-es-verbatim-16x9.mp4', poster: '/it-storage-memory-es-video-poster.jpg' },
  },
  'it-os-boot': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-os-boot-fr-verbatim-16x9.mp4', poster: '/it-os-boot-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-os-boot-es-verbatim-16x9.mp4', poster: '/it-os-boot-es-video-poster.jpg' },
  },
  'it-files-cli': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-files-cli-fr-verbatim-16x9.mp4', poster: '/it-files-cli-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/it-files-cli-es-verbatim-16x9.mp4', poster: '/it-files-cli-es-video-poster.jpg' },
  },
  'net-osi': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-osi-fr-verbatim-16x9.mp4', poster: '/net-osi-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-osi-es-verbatim-16x9.mp4', poster: '/net-osi-es-video-poster.jpg' },
  },
  'net-ports': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-ports-fr-verbatim-16x9.mp4', poster: '/net-ports-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-ports-es-verbatim-16x9.mp4', poster: '/net-ports-es-video-poster.jpg' },
  },
  'net-devices-media': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-devices-media-fr-verbatim-16x9.mp4', poster: '/net-devices-media-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-devices-media-es-verbatim-16x9.mp4', poster: '/net-devices-media-es-video-poster.jpg' },
  },
  'net-ip-subnet': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-ip-subnet-fr-verbatim-16x9.mp4', poster: '/net-ip-subnet-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-ip-subnet-es-verbatim-16x9.mp4', poster: '/net-ip-subnet-es-video-poster.jpg' },
  },
  'net-switch-route': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-switch-route-fr-verbatim-16x9.mp4', poster: '/net-switch-route-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-switch-route-es-verbatim-16x9.mp4', poster: '/net-switch-route-es-video-poster.jpg' },
  },
  'net-services-wireless': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-services-wireless-fr-verbatim-16x9.mp4', poster: '/net-services-wireless-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-services-wireless-es-verbatim-16x9.mp4', poster: '/net-services-wireless-es-video-poster.jpg' },
  },
  'net-troubleshoot': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-troubleshoot-fr-verbatim-16x9.mp4', poster: '/net-troubleshoot-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-troubleshoot-es-verbatim-16x9.mp4', poster: '/net-troubleshoot-es-video-poster.jpg' },
  },
  'net-ops': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-ops-fr-verbatim-16x9.mp4', poster: '/net-ops-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-ops-es-verbatim-16x9.mp4', poster: '/net-ops-es-video-poster.jpg' },
  },
  'net-security': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-security-fr-verbatim-16x9.mp4', poster: '/net-security-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/net-security-es-verbatim-16x9.mp4', poster: '/net-security-es-video-poster.jpg' },
  },
  // Dec 18: rt-routing-security FR/ES, matching its existing EN video.
  'rt-routing-security': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-routing-security-fr-verbatim-16x9.mp4', poster: '/rt-routing-security-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-routing-security-es-verbatim-16x9.mp4', poster: '/rt-routing-security-es-video-poster.jpg' },
  },
  'lx-cli': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-cli-fr-verbatim-16x9.mp4', poster: '/lx-cli-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-cli-es-verbatim-16x9.mp4', poster: '/lx-cli-es-video-poster.jpg' },
  },
  'lx-perms': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-perms-fr-verbatim-16x9.mp4', poster: '/lx-perms-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-perms-es-verbatim-16x9.mp4', poster: '/lx-perms-es-video-poster.jpg' },
  },
  'lx-users': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-users-fr-verbatim-16x9.mp4', poster: '/lx-users-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-users-es-verbatim-16x9.mp4', poster: '/lx-users-es-video-poster.jpg' },
  },
  'lx-text': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-text-fr-verbatim-16x9.mp4', poster: '/lx-text-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-text-es-verbatim-16x9.mp4', poster: '/lx-text-es-video-poster.jpg' },
  },
  'lx-packages': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-packages-fr-verbatim-16x9.mp4', poster: '/lx-packages-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-packages-es-verbatim-16x9.mp4', poster: '/lx-packages-es-video-poster.jpg' },
  },
  'lx-systemd': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-systemd-fr-verbatim-16x9.mp4', poster: '/lx-systemd-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-systemd-es-verbatim-16x9.mp4', poster: '/lx-systemd-es-video-poster.jpg' },
  },
  'lx-network': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-network-fr-verbatim-16x9.mp4', poster: '/lx-network-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-network-es-verbatim-16x9.mp4', poster: '/lx-network-es-video-poster.jpg' },
  },
  'lx-bash': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-bash-fr-verbatim-16x9.mp4', poster: '/lx-bash-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-bash-es-verbatim-16x9.mp4', poster: '/lx-bash-es-video-poster.jpg' },
  },
  'lx-logs': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-logs-fr-verbatim-16x9.mp4', poster: '/lx-logs-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-logs-es-verbatim-16x9.mp4', poster: '/lx-logs-es-video-poster.jpg' },
  },
  'lx-secure': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-secure-fr-verbatim-16x9.mp4', poster: '/lx-secure-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/lx-secure-es-verbatim-16x9.mp4', poster: '/lx-secure-es-video-poster.jpg' },
  },  // Dec 19 batch: Cybersecurity Operations cy-linux/cy-frameworks/cy-soc.
  'cy-linux': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-linux-fr-verbatim-16x9.mp4', poster: '/cy-linux-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-linux-es-verbatim-16x9.mp4', poster: '/cy-linux-es-video-poster.jpg' },
  },
  'cy-frameworks': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-frameworks-fr-verbatim-16x9.mp4', poster: '/cy-frameworks-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-frameworks-es-verbatim-16x9.mp4', poster: '/cy-frameworks-es-video-poster.jpg' },
  },
  'cy-soc': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-soc-fr-verbatim-16x9.mp4', poster: '/cy-soc-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-soc-es-verbatim-16x9.mp4', poster: '/cy-soc-es-video-poster.jpg' },
  },  // Dec 19 slice C: CISSP cissp-mindset/cissp-d1/cissp-d1b FR/ES.
  'cissp-mindset': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-mindset-fr-verbatim-16x9.mp4', poster: '/cissp-mindset-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-mindset-es-verbatim-16x9.mp4', poster: '/cissp-mindset-es-video-poster.jpg' },
  },
  'cissp-d1': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d1-fr-verbatim-16x9.mp4', poster: '/cissp-d1-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d1-es-verbatim-16x9.mp4', poster: '/cissp-d1-es-video-poster.jpg' },
  },
  'cissp-d1b': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d1b-fr-verbatim-16x9.mp4', poster: '/cissp-d1b-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d1b-es-verbatim-16x9.mp4', poster: '/cissp-d1b-es-video-poster.jpg' },
  },  // Dec 19 slice C batch 2: CISSP cissp-d2/cissp-d2b/cissp-d3 FR/ES.
  'cissp-d2': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d2-fr-verbatim-16x9.mp4', poster: '/cissp-d2-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d2-es-verbatim-16x9.mp4', poster: '/cissp-d2-es-video-poster.jpg' },
  },
  'cissp-d2b': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d2b-fr-verbatim-16x9.mp4', poster: '/cissp-d2b-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d2b-es-verbatim-16x9.mp4', poster: '/cissp-d2b-es-video-poster.jpg' },
  },
  'cissp-d3': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d3-fr-verbatim-16x9.mp4', poster: '/cissp-d3-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d3-es-verbatim-16x9.mp4', poster: '/cissp-d3-es-video-poster.jpg' },
  },
  // Dec 20 batch: CISSP cissp-d3b/cissp-d4/cissp-d4b FR/ES.
  'cissp-d3b': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d3b-fr-verbatim-16x9.mp4', poster: '/cissp-d3b-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d3b-es-verbatim-16x9.mp4', poster: '/cissp-d3b-es-video-poster.jpg' },
  },
  'cissp-d4': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d4-fr-verbatim-16x9.mp4', poster: '/cissp-d4-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d4-es-verbatim-16x9.mp4', poster: '/cissp-d4-es-video-poster.jpg' },
  },
  'cissp-d4b': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d4b-fr-verbatim-16x9.mp4', poster: '/cissp-d4b-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d4b-es-verbatim-16x9.mp4', poster: '/cissp-d4b-es-video-poster.jpg' },
  },  // Dec 20 batch 2: CISSP cissp-d5/cissp-d5b/cissp-d6 FR/ES.
  'cissp-d5': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d5-fr-verbatim-16x9.mp4', poster: '/cissp-d5-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d5-es-verbatim-16x9.mp4', poster: '/cissp-d5-es-video-poster.jpg' },
  },
  'cissp-d5b': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d5b-fr-verbatim-16x9.mp4', poster: '/cissp-d5b-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d5b-es-verbatim-16x9.mp4', poster: '/cissp-d5b-es-video-poster.jpg' },
  },
  'cissp-d6': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d6-fr-verbatim-16x9.mp4', poster: '/cissp-d6-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d6-es-verbatim-16x9.mp4', poster: '/cissp-d6-es-video-poster.jpg' },
  },
  // Dec 20 final: CISSP cissp-d6b/cissp-d7/cissp-d7b FR/ES.
  'cissp-d6b': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d6b-fr-verbatim-16x9.mp4', poster: '/cissp-d6b-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d6b-es-verbatim-16x9.mp4', poster: '/cissp-d6b-es-video-poster.jpg' },
  },
  'cissp-d7': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d7-fr-verbatim-16x9.mp4', poster: '/cissp-d7-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d7-es-verbatim-16x9.mp4', poster: '/cissp-d7-es-video-poster.jpg' },
  },
  'cissp-d7b': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d7b-fr-verbatim-16x9.mp4', poster: '/cissp-d7b-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d7b-es-verbatim-16x9.mp4', poster: '/cissp-d7b-es-video-poster.jpg' },
  },
  // Dec 20 final: CISSP cissp-d8/cissp-d8b/cissp-cap-d1 FR/ES.
  'cissp-d8': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d8-fr-verbatim-16x9.mp4', poster: '/cissp-d8-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d8-es-verbatim-16x9.mp4', poster: '/cissp-d8-es-video-poster.jpg' },
  },
  'cissp-d8b': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d8b-fr-verbatim-16x9.mp4', poster: '/cissp-d8b-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-d8b-es-verbatim-16x9.mp4', poster: '/cissp-d8b-es-video-poster.jpg' },
  },
  'cissp-cap-d1': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d1-fr-verbatim-16x9.mp4', poster: '/cissp-cap-d1-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d1-es-verbatim-16x9.mp4', poster: '/cissp-cap-d1-es-video-poster.jpg' },
  },
  // Dec 20 final: CISSP cissp-cap-d2/cissp-cap-d3/cissp-cap-d4 FR/ES.
  'cissp-cap-d2': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d2-fr-verbatim-16x9.mp4', poster: '/cissp-cap-d2-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d2-es-verbatim-16x9.mp4', poster: '/cissp-cap-d2-es-video-poster.jpg' },
  },
  'cissp-cap-d3': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d3-fr-verbatim-16x9.mp4', poster: '/cissp-cap-d3-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d3-es-verbatim-16x9.mp4', poster: '/cissp-cap-d3-es-video-poster.jpg' },
  },
  'cissp-cap-d4': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d4-fr-verbatim-16x9.mp4', poster: '/cissp-cap-d4-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d4-es-verbatim-16x9.mp4', poster: '/cissp-cap-d4-es-video-poster.jpg' },
  },
  // Dec 20 final: CISSP cissp-cap-d5/cissp-cap-d6/cissp-cap-d7 FR/ES.
  'cissp-cap-d5': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d5-fr-verbatim-16x9.mp4', poster: '/cissp-cap-d5-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d5-es-verbatim-16x9.mp4', poster: '/cissp-cap-d5-es-video-poster.jpg' },
  },
  'cissp-cap-d6': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d6-fr-verbatim-16x9.mp4', poster: '/cissp-cap-d6-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d6-es-verbatim-16x9.mp4', poster: '/cissp-cap-d6-es-video-poster.jpg' },
  },
  'cissp-cap-d7': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d7-fr-verbatim-16x9.mp4', poster: '/cissp-cap-d7-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d7-es-verbatim-16x9.mp4', poster: '/cissp-cap-d7-es-video-poster.jpg' },
  },
  // Dec 20 final: CISSP cissp-cap-d8 FR/ES.
  'cissp-cap-d8': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d8-fr-verbatim-16x9.mp4', poster: '/cissp-cap-d8-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cissp-cap-d8-es-verbatim-16x9.mp4', poster: '/cissp-cap-d8-es-video-poster.jpg' },
  },
  // Dec 21: Cybersecurity cy-web/cy-pentest/cy-detection FR/ES.
  'cy-web': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-web-fr-verbatim-16x9.mp4', poster: '/cy-web-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-web-es-verbatim-16x9.mp4', poster: '/cy-web-es-video-poster.jpg' },
  },
  'cy-pentest': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-pentest-fr-verbatim-16x9.mp4', poster: '/cy-pentest-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-pentest-es-verbatim-16x9.mp4', poster: '/cy-pentest-es-video-poster.jpg' },
  },
  'cy-detection': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-detection-fr-verbatim-16x9.mp4', poster: '/cy-detection-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-detection-es-verbatim-16x9.mp4', poster: '/cy-detection-es-video-poster.jpg' },
  },
  // Dec 21 batch 2: Cybersecurity cy-ir-forensics/cy-ad-cloud-attacks/cy-threat-intel FR/ES.
  'cy-ir-forensics': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-ir-forensics-fr-verbatim-16x9.mp4', poster: '/cy-ir-forensics-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-ir-forensics-es-verbatim-16x9.mp4', poster: '/cy-ir-forensics-es-video-poster.jpg' },
  },
  'cy-ad-cloud-attacks': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-ad-cloud-attacks-fr-verbatim-16x9.mp4', poster: '/cy-ad-cloud-attacks-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-ad-cloud-attacks-es-verbatim-16x9.mp4', poster: '/cy-ad-cloud-attacks-es-video-poster.jpg' },
  },
  'cy-threat-intel': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-threat-intel-fr-verbatim-16x9.mp4', poster: '/cy-threat-intel-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-threat-intel-es-verbatim-16x9.mp4', poster: '/cy-threat-intel-es-video-poster.jpg' },
  },
  // Dec 21 batch 3: Cybersecurity cy-detection-labs/cy-threat-actors/cy-malware FR/ES.
  'cy-detection-labs': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-detection-labs-fr-verbatim-16x9.mp4', poster: '/cy-detection-labs-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-detection-labs-es-verbatim-16x9.mp4', poster: '/cy-detection-labs-es-video-poster.jpg' },
  },
  'cy-threat-actors': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-threat-actors-fr-verbatim-16x9.mp4', poster: '/cy-threat-actors-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-threat-actors-es-verbatim-16x9.mp4', poster: '/cy-threat-actors-es-video-poster.jpg' },
  },
  'cy-malware': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-malware-fr-verbatim-16x9.mp4', poster: '/cy-malware-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-malware-es-verbatim-16x9.mp4', poster: '/cy-malware-es-video-poster.jpg' },
  },
  // Dec 21 videos20 batch: Lessons cy-vulns/cy-cloud-arch/cy-net-arch/cy-secure-proto/cy-crypto FR/ES.
  'cy-vulns': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-vulns-fr-verbatim-16x9.mp4', poster: '/cy-vulns-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-vulns-es-verbatim-16x9.mp4', poster: '/cy-vulns-es-video-poster.jpg' },
  },
  'cy-cloud-arch': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-cloud-arch-fr-verbatim-16x9.mp4', poster: '/cy-cloud-arch-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-cloud-arch-es-verbatim-16x9.mp4', poster: '/cy-cloud-arch-es-video-poster.jpg' },
  },
  'cy-net-arch': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-net-arch-fr-verbatim-16x9.mp4', poster: '/cy-net-arch-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-net-arch-es-verbatim-16x9.mp4', poster: '/cy-net-arch-es-video-poster.jpg' },
  },
  'cy-secure-proto': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-secure-proto-fr-verbatim-16x9.mp4', poster: '/cy-secure-proto-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-secure-proto-es-verbatim-16x9.mp4', poster: '/cy-secure-proto-es-video-poster.jpg' },
  },
  'cy-crypto': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-crypto-fr-verbatim-16x9.mp4', poster: '/cy-crypto-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-crypto-es-verbatim-16x9.mp4', poster: '/cy-crypto-es-video-poster.jpg' },
  },
  // Dec 21 videos20 batch: Lessons cy-concepts/cy-risk/cy-governance/secplus-soc-scenarios/secplus-hardening-vuln FR/ES.
  'cy-concepts': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-concepts-fr-verbatim-16x9.mp4', poster: '/cy-concepts-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-concepts-es-verbatim-16x9.mp4', poster: '/cy-concepts-es-video-poster.jpg' },
  },
  'cy-risk': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-risk-fr-verbatim-16x9.mp4', poster: '/cy-risk-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-risk-es-verbatim-16x9.mp4', poster: '/cy-risk-es-video-poster.jpg' },
  },
  'cy-governance': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-governance-fr-verbatim-16x9.mp4', poster: '/cy-governance-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cy-governance-es-verbatim-16x9.mp4', poster: '/cy-governance-es-video-poster.jpg' },
  },
  'secplus-soc-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-soc-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-soc-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-soc-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-soc-scenarios-es-video-poster.jpg' },
  },
  'secplus-hardening-vuln': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-hardening-vuln-fr-verbatim-16x9.mp4', poster: '/secplus-hardening-vuln-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-hardening-vuln-es-verbatim-16x9.mp4', poster: '/secplus-hardening-vuln-es-video-poster.jpg' },
  },
  // Dec 21 videos20 batch: Lessons secplus-secops-tooling/secplus-ir-scenarios/secplus-threat-scenarios/secplus-malware-scenarios/secplus-social-web-scenarios FR/ES.
  'secplus-secops-tooling': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-secops-tooling-fr-verbatim-16x9.mp4', poster: '/secplus-secops-tooling-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-secops-tooling-es-verbatim-16x9.mp4', poster: '/secplus-secops-tooling-es-video-poster.jpg' },
  },
  'secplus-ir-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-ir-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-ir-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-ir-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-ir-scenarios-es-video-poster.jpg' },
  },
  'secplus-threat-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-threat-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-threat-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-threat-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-threat-scenarios-es-video-poster.jpg' },
  },
  'secplus-malware-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-malware-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-malware-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-malware-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-malware-scenarios-es-video-poster.jpg' },
  },
  'secplus-social-web-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-social-web-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-social-web-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-social-web-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-social-web-scenarios-es-video-poster.jpg' },
  },
  // Dec 22 videos20 batch D: Lessons secplus-vuln-scenarios/secplus-cloud-scenarios/cl-concepts/cl-core-services/cl-billing-support FR/ES.
  'secplus-vuln-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-vuln-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-vuln-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-vuln-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-vuln-scenarios-es-video-poster.jpg' },
  },
  'secplus-cloud-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-cloud-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-cloud-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-cloud-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-cloud-scenarios-es-video-poster.jpg' },
  },
  'cl-concepts': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-concepts-fr-verbatim-16x9.mp4', poster: '/cl-concepts-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-concepts-es-verbatim-16x9.mp4', poster: '/cl-concepts-es-video-poster.jpg' },
  },
  'cl-core-services': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-core-services-fr-verbatim-16x9.mp4', poster: '/cl-core-services-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-core-services-es-verbatim-16x9.mp4', poster: '/cl-core-services-es-video-poster.jpg' },
  },
  'cl-billing-support': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-billing-support-fr-verbatim-16x9.mp4', poster: '/cl-billing-support-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-billing-support-es-verbatim-16x9.mp4', poster: '/cl-billing-support-es-video-poster.jpg' },
  },
  // Dec 22 Python batch: Lessons py-basics/py-flow/py-collections FR/ES.
  'py-basics': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-basics-fr-verbatim-16x9.mp4', poster: '/py-basics-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-basics-es-verbatim-16x9.mp4', poster: '/py-basics-es-video-poster.jpg' },
  },
  'py-flow': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-flow-fr-verbatim-16x9.mp4', poster: '/py-flow-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-flow-es-verbatim-16x9.mp4', poster: '/py-flow-es-video-poster.jpg' },
  },
  'py-collections': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-collections-fr-verbatim-16x9.mp4', poster: '/py-collections-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-collections-es-verbatim-16x9.mp4', poster: '/py-collections-es-video-poster.jpg' },
  },
  // Dec 22 Python batch 2: Lessons py-files-errors/py-oop/py-automation FR/ES.
  'py-files-errors': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-files-errors-fr-verbatim-16x9.mp4', poster: '/py-files-errors-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-files-errors-es-verbatim-16x9.mp4', poster: '/py-files-errors-es-video-poster.jpg' },
  },
  'py-oop': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-oop-fr-verbatim-16x9.mp4', poster: '/py-oop-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-oop-es-verbatim-16x9.mp4', poster: '/py-oop-es-video-poster.jpg' },
  },
  'py-automation': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-automation-fr-verbatim-16x9.mp4', poster: '/py-automation-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-automation-es-verbatim-16x9.mp4', poster: '/py-automation-es-video-poster.jpg' },
  },
  // Dec 22 Python batch 3: Lessons py-concurrency/py-testing-packaging/py-security-tools FR/ES.
  'py-concurrency': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-concurrency-fr-verbatim-16x9.mp4', poster: '/py-concurrency-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-concurrency-es-verbatim-16x9.mp4', poster: '/py-concurrency-es-video-poster.jpg' },
  },
  'py-testing-packaging': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-testing-packaging-fr-verbatim-16x9.mp4', poster: '/py-testing-packaging-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-testing-packaging-es-verbatim-16x9.mp4', poster: '/py-testing-packaging-es-video-poster.jpg' },
  },
  'py-security-tools': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-security-tools-fr-verbatim-16x9.mp4', poster: '/py-security-tools-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/py-security-tools-es-verbatim-16x9.mp4', poster: '/py-security-tools-es-video-poster.jpg' },
  },
  // Dec 22 Routing batch: Lessons rt-static/rt-rip/rt-eigrp FR/ES.
  'rt-static': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-static-fr-verbatim-16x9.mp4', poster: '/rt-static-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-static-es-verbatim-16x9.mp4', poster: '/rt-static-es-video-poster.jpg' },
  },
  'rt-rip': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-rip-fr-verbatim-16x9.mp4', poster: '/rt-rip-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-rip-es-verbatim-16x9.mp4', poster: '/rt-rip-es-video-poster.jpg' },
  },
  'rt-eigrp': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-eigrp-fr-verbatim-16x9.mp4', poster: '/rt-eigrp-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-eigrp-es-verbatim-16x9.mp4', poster: '/rt-eigrp-es-video-poster.jpg' },
  },
  // Dec 22 Routing batch 2: Lessons rt-fundamentals/rt-ospf/rt-isis FR/ES.
  'rt-fundamentals': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-fundamentals-fr-verbatim-16x9.mp4', poster: '/rt-fundamentals-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-fundamentals-es-verbatim-16x9.mp4', poster: '/rt-fundamentals-es-video-poster.jpg' },
  },
  'rt-ospf': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-ospf-fr-verbatim-16x9.mp4', poster: '/rt-ospf-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-ospf-es-verbatim-16x9.mp4', poster: '/rt-ospf-es-video-poster.jpg' },
  },
  'rt-isis': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-isis-fr-verbatim-16x9.mp4', poster: '/rt-isis-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-isis-es-verbatim-16x9.mp4', poster: '/rt-isis-es-video-poster.jpg' },
  },
  // Dec 22 Routing batch 3: Lessons rt-bgp/rt-redistribution/rt-routing-troubleshooting FR/ES.
  'rt-bgp': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-bgp-fr-verbatim-16x9.mp4', poster: '/rt-bgp-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-bgp-es-verbatim-16x9.mp4', poster: '/rt-bgp-es-video-poster.jpg' },
  },
  'rt-redistribution': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-redistribution-fr-verbatim-16x9.mp4', poster: '/rt-redistribution-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-redistribution-es-verbatim-16x9.mp4', poster: '/rt-redistribution-es-video-poster.jpg' },
  },
  'rt-routing-troubleshooting': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-routing-troubleshooting-fr-verbatim-16x9.mp4', poster: '/rt-routing-troubleshooting-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/rt-routing-troubleshooting-es-verbatim-16x9.mp4', poster: '/rt-routing-troubleshooting-es-video-poster.jpg' },
  },
  // Dec 22 Security+ scenarios batch: Lessons secplus-netarch-scenarios/secplus-dataprotect-scenarios/secplus-resilience-scenarios FR/ES.
  'secplus-netarch-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-netarch-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-netarch-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-netarch-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-netarch-scenarios-es-video-poster.jpg' },
  },
  'secplus-dataprotect-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-dataprotect-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-dataprotect-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-dataprotect-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-dataprotect-scenarios-es-video-poster.jpg' },
  },
  'secplus-resilience-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-resilience-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-resilience-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-resilience-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-resilience-scenarios-es-video-poster.jpg' },
  },
  // Dec 22 Security+ scenarios batch: Lessons secplus-concepts-scenarios/secplus-crypto-scenarios/secplus-risk-scenarios FR/ES.
  'secplus-concepts-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-concepts-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-concepts-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-concepts-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-concepts-scenarios-es-video-poster.jpg' },
  },
  'secplus-crypto-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-crypto-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-crypto-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-crypto-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-crypto-scenarios-es-video-poster.jpg' },
  },
  'secplus-risk-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-risk-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-risk-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-risk-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-risk-scenarios-es-video-poster.jpg' },
  },
  // Dec 23 lesson-video batch: Lessons secplus-governance-scenarios/secplus-thirdparty-scenarios/cl-networking FR/ES.
  'secplus-governance-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-governance-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-governance-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-governance-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-governance-scenarios-es-video-poster.jpg' },
  },
  'secplus-thirdparty-scenarios': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-thirdparty-scenarios-fr-verbatim-16x9.mp4', poster: '/secplus-thirdparty-scenarios-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/secplus-thirdparty-scenarios-es-verbatim-16x9.mp4', poster: '/secplus-thirdparty-scenarios-es-video-poster.jpg' },
  },
  'cl-networking': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-networking-fr-verbatim-16x9.mp4', poster: '/cl-networking-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-networking-es-verbatim-16x9.mp4', poster: '/cl-networking-es-video-poster.jpg' },
  },
  // Dec 23 lesson-video batch 2: Lessons cl-architecture/cl-containers-iac/cl-security FR/ES.
  'cl-architecture': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-architecture-fr-verbatim-16x9.mp4', poster: '/cl-architecture-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-architecture-es-verbatim-16x9.mp4', poster: '/cl-architecture-es-video-poster.jpg' },
  },
  'cl-containers-iac': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-containers-iac-fr-verbatim-16x9.mp4', poster: '/cl-containers-iac-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-containers-iac-es-verbatim-16x9.mp4', poster: '/cl-containers-iac-es-video-poster.jpg' },
  },
  'cl-security': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-security-fr-verbatim-16x9.mp4', poster: '/cl-security-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-security-es-verbatim-16x9.mp4', poster: '/cl-security-es-video-poster.jpg' },
  },
  // Dec 23 lesson-video batch 3: Lessons cl-ccsp/cl-sre/saa-iam FR/ES.
  'cl-ccsp': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-ccsp-fr-verbatim-16x9.mp4', poster: '/cl-ccsp-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-ccsp-es-verbatim-16x9.mp4', poster: '/cl-ccsp-es-video-poster.jpg' },
  },
  'cl-sre': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-sre-fr-verbatim-16x9.mp4', poster: '/cl-sre-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cl-sre-es-verbatim-16x9.mp4', poster: '/cl-sre-es-video-poster.jpg' },
  },
  'saa-iam': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-iam-fr-verbatim-16x9.mp4', poster: '/saa-iam-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-iam-es-verbatim-16x9.mp4', poster: '/saa-iam-es-video-poster.jpg' },
  },
  // Dec 23 lesson-video batch 4: Lessons saa-network-security/saa-data-protection/saa-ha-compute FR/ES.
  'saa-network-security': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-network-security-fr-verbatim-16x9.mp4', poster: '/saa-network-security-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-network-security-es-verbatim-16x9.mp4', poster: '/saa-network-security-es-video-poster.jpg' },
  },
  'saa-data-protection': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-data-protection-fr-verbatim-16x9.mp4', poster: '/saa-data-protection-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-data-protection-es-verbatim-16x9.mp4', poster: '/saa-data-protection-es-video-poster.jpg' },
  },
  'saa-ha-compute': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-ha-compute-fr-verbatim-16x9.mp4', poster: '/saa-ha-compute-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-ha-compute-es-verbatim-16x9.mp4', poster: '/saa-ha-compute-es-video-poster.jpg' },
  },
  // Dec 23 lesson-video batch 5: Lessons saa-decoupling/saa-backup-dr/saa-storage FR/ES.
  'saa-decoupling': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-decoupling-fr-verbatim-16x9.mp4', poster: '/saa-decoupling-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-decoupling-es-verbatim-16x9.mp4', poster: '/saa-decoupling-es-video-poster.jpg' },
  },
  'saa-backup-dr': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-backup-dr-fr-verbatim-16x9.mp4', poster: '/saa-backup-dr-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-backup-dr-es-verbatim-16x9.mp4', poster: '/saa-backup-dr-es-video-poster.jpg' },
  },
  'saa-storage': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-storage-fr-verbatim-16x9.mp4', poster: '/saa-storage-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-storage-es-verbatim-16x9.mp4', poster: '/saa-storage-es-video-poster.jpg' },
  },
  // Dec 23 lesson-video batch 6: Lessons saa-databases/saa-caching-cdn/saa-compute-cost FR/ES.
  'saa-databases': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-databases-fr-verbatim-16x9.mp4', poster: '/saa-databases-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-databases-es-verbatim-16x9.mp4', poster: '/saa-databases-es-video-poster.jpg' },
  },
  'saa-caching-cdn': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-caching-cdn-fr-verbatim-16x9.mp4', poster: '/saa-caching-cdn-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-caching-cdn-es-verbatim-16x9.mp4', poster: '/saa-caching-cdn-es-video-poster.jpg' },
  },
  'saa-compute-cost': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-compute-cost-fr-verbatim-16x9.mp4', poster: '/saa-compute-cost-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-compute-cost-es-verbatim-16x9.mp4', poster: '/saa-compute-cost-es-video-poster.jpg' },
  },
  // Dec 24 lesson-video batch: Lessons saa-storage-cost/cysa-soc-foundations/cysa-vuln-basics FR/ES.
  'saa-storage-cost': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-storage-cost-fr-verbatim-16x9.mp4', poster: '/saa-storage-cost-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/saa-storage-cost-es-verbatim-16x9.mp4', poster: '/saa-storage-cost-es-video-poster.jpg' },
  },
  'cysa-soc-foundations': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-soc-foundations-fr-verbatim-16x9.mp4', poster: '/cysa-soc-foundations-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-soc-foundations-es-verbatim-16x9.mp4', poster: '/cysa-soc-foundations-es-video-poster.jpg' },
  },
  'cysa-vuln-basics': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-vuln-basics-fr-verbatim-16x9.mp4', poster: '/cysa-vuln-basics-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-vuln-basics-es-verbatim-16x9.mp4', poster: '/cysa-vuln-basics-es-video-poster.jpg' },
  },
  // Dec 25 lesson-video batch: Lessons cysa-siem-soar/cysa-threat-hunting/cysa-vuln-management FR/ES.
  'cysa-siem-soar': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-siem-soar-fr-verbatim-16x9.mp4', poster: '/cysa-siem-soar-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-siem-soar-es-verbatim-16x9.mp4', poster: '/cysa-siem-soar-es-video-poster.jpg' },
  },
  'cysa-threat-hunting': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-threat-hunting-fr-verbatim-16x9.mp4', poster: '/cysa-threat-hunting-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-threat-hunting-es-verbatim-16x9.mp4', poster: '/cysa-threat-hunting-es-video-poster.jpg' },
  },
  'cysa-vuln-management': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-vuln-management-fr-verbatim-16x9.mp4', poster: '/cysa-vuln-management-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-vuln-management-es-verbatim-16x9.mp4', poster: '/cysa-vuln-management-es-video-poster.jpg' },
  },
  // Dec 26 benchmark lesson-video batch: Lessons cysa-incident-response/cysa-attack-frameworks/cysa-reporting FR/ES.
  'cysa-incident-response': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-incident-response-benchmark-fr.mp4', poster: '/cysa-incident-response-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-incident-response-benchmark-es.mp4', poster: '/cysa-incident-response-es-video-poster.jpg' },
  },
  'cysa-attack-frameworks': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-attack-frameworks-benchmark-fr.mp4', poster: '/cysa-attack-frameworks-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-attack-frameworks-benchmark-es.mp4', poster: '/cysa-attack-frameworks-es-video-poster.jpg' },
  },
  'cysa-reporting': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-reporting-benchmark-fr.mp4', poster: '/cysa-reporting-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/cysa-reporting-benchmark-es.mp4', poster: '/cysa-reporting-es-video-poster.jpg' },
  },
  // Dec 26 benchmark lesson-video batch: Lessons awss-threat-detect/awss-logging/awss-iam-foundations FR/ES.
  'awss-threat-detect': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/awss-threat-detect-benchmark-fr.mp4', poster: '/awss-threat-detect-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/awss-threat-detect-benchmark-es.mp4', poster: '/awss-threat-detect-es-video-poster.jpg' },
  },
  'awss-logging': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/awss-logging-benchmark-fr.mp4', poster: '/awss-logging-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/awss-logging-benchmark-es.mp4', poster: '/awss-logging-es-video-poster.jpg' },
  },
  'awss-iam-foundations': {
    fr: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/awss-iam-foundations-benchmark-fr.mp4', poster: '/awss-iam-foundations-fr-video-poster.jpg' },
    es: { url: 'https://pub-158246b559524a03a770edcbeae62676.r2.dev/awss-iam-foundations-benchmark-es.mp4', poster: '/awss-iam-foundations-es-video-poster.jpg' },
  },
};

export const WALKTHROUGH_VIDEO_IDS = [...new Set([...Object.keys(WALKTHROUGH_VIDEO_FOR), ...Object.keys(WALKTHROUGH_VIDEO_I18N)])];
export const walkthroughVideoFor = (id, lang) => WALKTHROUGH_VIDEO_I18N[id]?.[lang] || WALKTHROUGH_VIDEO_FOR[id];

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
function LessonVideo({ url, poster, title }) {
  const { t } = useLanguage();
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [musicOn, setMusicOn] = useState(readMusicPref);
  // Set when this lesson's music-free twin 404s: serve music, keep pref.
  const [twinMissing, setTwinMissing] = useState(false);
  const resumeRef = useRef(null);
  const src = musicOn || twinMissing ? url : musiclessVideoUrl(url);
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
  const walkthrough = walkthroughVideoFor(lesson.id, lang);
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
  const hasSlides = c.slides?.length > 0 && !walkthrough?.url;
  const showSlides = hasSlides && lessonView === 'slides';
  const sections = [
    walkthrough?.url && { id: 'watch', label: t('lesson.watch') },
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
      {walkthrough?.url && (
        <section id="watch" aria-label={t(`video.${lesson.id}.title`)} className="mb-8 scroll-mt-28">
          {isDirectVideo(walkthrough.url) ? (
            <LessonVideo url={walkthrough.url} poster={walkthrough.poster} title={t(`video.${lesson.id}.title`)} />
          ) : (
            <Button href={walkthrough.url} size="lg" icon={Play} aria-label={t(`video.${lesson.id}.title`)} />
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
