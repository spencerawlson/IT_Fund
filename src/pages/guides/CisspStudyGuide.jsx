import React from 'react';
import LocalizedGuidePage from './LocalizedGuidePage';
import { GUIDES } from './guideContent';

export default function CisspStudyGuide() {
  return <LocalizedGuidePage guide={GUIDES.cissp} />;
}
