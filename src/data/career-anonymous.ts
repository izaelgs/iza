import { parse } from 'yaml';

import type { Locale } from '../i18n/locale';
import rawEn from './career-anonymous.en.yaml?raw';
import rawPt from './career-anonymous.yaml?raw';

export interface IntegrationCapability {
  id: string;
  label: string;
  description: string;
}

export interface EngagementModel {
  id: string;
  label: string;
  description: string;
}

export interface CareerAnonymous {
  professional_summary: string;
  integration_capabilities: IntegrationCapability[];
  typical_responsibilities: string[];
  engagement_models: EngagementModel[];
}

const byLocale: Record<Locale, CareerAnonymous> = {
  pt: parse(rawPt) as CareerAnonymous,
  en: parse(rawEn) as CareerAnonymous,
};

export function getCareerAnonymous(locale: Locale): CareerAnonymous {
  return byLocale[locale];
}