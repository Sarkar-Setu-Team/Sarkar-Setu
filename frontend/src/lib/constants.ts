export const ROLES = {
  CITIZEN: 'citizen',
  ADMIN: 'admin',
} as const;

export const DOCUMENT_STATUS_LABELS: Record<string, { en: string; hi: string }> = {
  available: { en: 'Available', hi: 'उपलब्ध' },
  missing: { en: 'Missing', hi: 'अनुपलब्ध' },
  expiring: { en: 'Expiring Soon', hi: 'जल्द समाप्त' },
};

export const DEADLINE_STATUS_COLORS: Record<string, string> = {
  safe: '#1E8E5A',
  approaching: '#D9A441',
  urgent: '#D9534F',
};

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
];