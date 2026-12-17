import React from 'react';
import LocalizedGuidePage from './LocalizedGuidePage';
import { GUIDES } from './guideContent';

export default function SecurityPlusStudyGuide() {
  return <LocalizedGuidePage guide={GUIDES.securityPlus} />;
}
