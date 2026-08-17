export interface SchemeSummary {
  id: string;
  name: string;
  description: string;
  category: string;
  benefitType: string;
}

export interface SchemeWithEligibility extends SchemeSummary {
  eligibilityStatus: 'eligible' | 'not_eligible' | 'more_info_required';
  documentReadinessPercent?: number;
  nearestDeadline?: string;
}