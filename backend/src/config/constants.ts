export const ROLES = {
  CITIZEN: 'citizen',
  ADMIN: 'admin',
} as const;

export const DOCUMENT_STATUS = {
  AVAILABLE: 'available',
  MISSING: 'missing',
  EXPIRING: 'expiring',
} as const;

export const DEADLINE_STATUS = {
  SAFE: 'safe',
  APPROACHING: 'approaching',
  URGENT: 'urgent',
} as const;

export const ELIGIBILITY_RESULT = {
  ELIGIBLE: 'eligible',
  NOT_ELIGIBLE: 'not_eligible',
  MORE_INFO_REQUIRED: 'more_info_required',
} as const;

export const RULE_OPERATORS = {
  EQUALS: 'equals',
  NOT_EQUALS: 'not_equals',
  GREATER_THAN: 'greater_than',
  GREATER_THAN_EQUALS: 'greater_than_equals',
  LESS_THAN: 'less_than',
  LESS_THAN_EQUALS: 'less_than_equals',
  IN: 'in',
  NOT_IN: 'not_in',
} as const;

export const RULE_LOGIC = {
  AND: 'AND',
  OR: 'OR',
} as const;

export const DEADLINE_WARNING_DAYS = {
  APPROACHING_THRESHOLD: 15,
  URGENT_THRESHOLD: 5,
};

export const SUPPORTED_LANGUAGES = ['en', 'hi'] as const;

export const UPLOAD_LIMITS = {
  MAX_FILE_SIZE_MB: 10,
  ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'],
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
};

export const VOICE_QUERY_TYPES = {
  SCHEME_DISCOVERY: 'scheme_discovery',
  ELIGIBILITY_EXPLANATION: 'eligibility_explanation',
  DOCUMENT_HELP: 'document_help',
  GENERAL: 'general',
} as const;