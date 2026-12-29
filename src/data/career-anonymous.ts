import { parse } from 'yaml';

import raw from './career-anonymous.yaml?raw';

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

export const careerAnonymous = parse(raw) as CareerAnonymous;