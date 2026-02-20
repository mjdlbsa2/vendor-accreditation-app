// API Configuration
export const API_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
  API_TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
};

// Assessment Configuration
export const ASSESSMENT_CONFIG = {
  DEFAULT_PASSING_SCORE: 60,
  FULL_ACCREDITATION_THRESHOLD: 75,
  CONDITIONAL_ACCREDITATION_THRESHOLD: 60,
  EXPIRATION_DAYS: 365 * 2, // 2 years
};

// Certification Configuration
export const CERTIFICATION_CONFIG = {
  EXPIRY_WARNING_DAYS: 90,
  EXPIRY_CRITICAL_DAYS: 30,
  RENEWAL_REMINDER_DAYS: 60,
};

// Document Configuration
export const DOCUMENT_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_FILE_TYPES: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'image/jpeg',
    'image/png',
  ],
  EXPIRY_WARNING_DAYS: 60,
};

// Scoring Configuration
export const SCORING_CONFIG = {
  CATEGORIES: {
    OPERATIONAL: { name: 'Operational Capability', weight: 30 },
    COMPLIANCE: { name: 'Compliance Status', weight: 25 },
    FINANCIAL: { name: 'Financial Health', weight: 20 },
    QUALITY: { name: 'Quality & Safety', weight: 15 },
    REFERENCES: { name: 'Customer References', weight: 10 },
  },
  SCORE_SCALE: 100,
};

// UI Configuration
export const UI_CONFIG = {
  ITEMS_PER_PAGE_OPTIONS: [10, 25, 50, 100],
  DEFAULT_ITEMS_PER_PAGE: 25,
  DATE_FORMAT: 'MM/dd/yyyy',
  DATETIME_FORMAT: 'MM/dd/yyyy HH:mm',
  CURRENCY_FORMAT: 'en-PH', // Philippine Peso
};

// Status Colors
export const STATUS_COLORS = {
  PENDING: { bg: 'bg-yellow-50', text: 'text-yellow-800', border: 'border-yellow-200' },
  UNDER_EVALUATION: { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-200' },
  ACCREDITED: { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-200' },
  CONDITIONALLY_ACCREDITED: { bg: 'bg-orange-50', text: 'text-orange-800', border: 'border-orange-200' },
  SUSPENDED: { bg: 'bg-red-50', text: 'text-red-800', border: 'border-red-200' },
  DENIED: { bg: 'bg-red-50', text: 'text-red-800', border: 'border-red-200' },
  EXPIRED: { bg: 'bg-gray-50', text: 'text-gray-800', border: 'border-gray-200' },
};

// Default Accreditation Criteria
export const DEFAULT_CRITERIA = [
  {
    name: 'Operational Readiness',
    category: 'Operational',
    weight: 15,
    maxScore: 100,
    minPassingScore: 60,
    description: 'Ability to handle operations efficiently and meet service requirements',
  },
  {
    name: 'Facility Standards',
    category: 'Operational',
    weight: 15,
    maxScore: 100,
    minPassingScore: 60,
    description: 'Facility infrastructure and equipment adequacy',
  },
  {
    name: 'Regulatory Compliance',
    category: 'Compliance',
    weight: 15,
    maxScore: 100,
    minPassingScore: 70,
    description: 'Compliance with applicable regulations and certifications',
  },
  {
    name: 'Quality Management',
    category: 'Quality & Safety',
    weight: 10,
    maxScore: 100,
    minPassingScore: 60,
    description: 'Quality management system and controls',
  },
  {
    name: 'Safety Record',
    category: 'Quality & Safety',
    weight: 10,
    maxScore: 100,
    minPassingScore: 60,
    description: 'Safety performance and incident history',
  },
  {
    name: 'Financial Stability',
    category: 'Financial',
    weight: 15,
    maxScore: 100,
    minPassingScore: 60,
    description: 'Financial health and stability indicators',
  },
  {
    name: 'Customer References',
    category: 'References',
    weight: 10,
    maxScore: 100,
    minPassingScore: 60,
    description: 'Feedback and references from existing customers',
  },
  {
    name: 'Technology & Systems',
    category: 'Operational',
    weight: 10,
    maxScore: 100,
    minPassingScore: 60,
    description: 'Technology systems and digital capabilities',
  },
];
