import { z } from 'zod';

// Enums
export const RoleEnum = z.enum(['ADMIN', 'ACCREDITOR', 'VIEWER']);
export const VendorStatusEnum = z.enum([
  'PENDING',
  'UNDER_EVALUATION',
  'ACCREDITED',
  'CONDITIONALLY_ACCREDITED',
  'SUSPENDED',
  'DENIED',
  'EXPIRED',
]);

export const AssessmentStatusEnum = z.enum([
  'DRAFT',
  'IN_PROGRESS',
  'SUBMITTED',
  'UNDER_REVIEW',
  'APPROVED',
  'REJECTED',
]);

export const AssessmentTypeEnum = z.enum([
  'INITIAL',
  'RENEWAL',
  'AUDIT',
  'COMPLAINT_INVESTIGATION',
]);

export const AccreditationDecisionEnum = z.enum([
  'ACCREDITED',
  'CONDITIONALLY_ACCREDITED',
  'DENIED',
  'PENDING_REVIEW',
]);

export const DocumentTypeEnum = z.enum([
  'CERTIFICATION',
  'LICENSE',
  'COMPLIANCE_REPORT',
  'AUDIT_REPORT',
  'FINANCIAL_STATEMENT',
  'INSURANCE_CERTIFICATE',
  'SAFETY_CERTIFICATION',
  'QUALITY_REPORT',
  'REFERENCE_LETTER',
  'CONTRACT',
  'OTHER',
]);

// Vendor Schemas
export const VendorSchema = z.object({
  id: z.string().cuid(),
  vendorCode: z.string(),
  vendorName: z.string(),
  description: z.string().optional(),
  businessType: z.string(),
  status: VendorStatusEnum,
  contactPersonName: z.string().optional(),
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().optional(),
  businessAddress: z.string().optional(),
  city: z.string().optional(),
  province: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
  website: z.string().optional(),
  businessRegistration: z.string().optional(),
  taxId: z.string().optional(),
  yearsInBusiness: z.number().optional(),
  annualRevenue: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateVendorSchema = VendorSchema.omit({
  id: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});

export const UpdateVendorSchema = CreateVendorSchema.partial();

// Assessment Schemas
export const AssessmentSchema = z.object({
  id: z.string().cuid(),
  vendorId: z.string().cuid(),
  createdBy: z.string(),
  assessmentType: AssessmentTypeEnum,
  status: AssessmentStatusEnum,
  totalScore: z.number().optional(),
  accreditationDecision: AccreditationDecisionEnum.optional(),
  remarks: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateAssessmentSchema = AssessmentSchema.omit({
  id: true,
  createdBy: true,
  status: true,
  totalScore: true,
  accreditationDecision: true,
  createdAt: true,
  updatedAt: true,
});

// Certification Schemas
export const CertificationSchema = z.object({
  id: z.string().cuid(),
  vendorId: z.string().cuid(),
  certificationName: z.string(),
  certificationType: z.string(),
  issuingBody: z.string(),
  certificationNumber: z.string().optional(),
  issueDate: z.date(),
  expiryDate: z.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateCertificationSchema = CertificationSchema.omit({
  id: true,
  vendorId: true,
  createdAt: true,
  updatedAt: true,
});

// Document Schemas
export const DocumentSchema = z.object({
  id: z.string().cuid(),
  fileName: z.string(),
  fileUrl: z.string().url(),
  fileSize: z.number(),
  fileType: z.string(),
  documentType: DocumentTypeEnum,
  vendorId: z.string().cuid().optional(),
  certificationId: z.string().cuid().optional(),
  assessmentId: z.string().cuid().optional(),
  expiryDate: z.date().optional(),
  uploadedAt: z.date(),
  uploadedBy: z.string().optional(),
});

export const CreateDocumentSchema = DocumentSchema.omit({
  id: true,
  uploadedAt: true,
});

// User Schemas
export const UserSchema = z.object({
  id: z.string().cuid(),
  email: z.string().email(),
  name: z.string(),
  role: RoleEnum,
  active: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string(),
});

// API Response Types
export const ApiResponseSchema = <T extends z.ZodType<any, any, any>>(data: T) =>
  z.object({
    statusCode: z.number(),
    message: z.string().optional(),
    data: data.optional(),
    error: z.string().optional(),
  });

export const PaginatedResponseSchema = <T extends z.ZodType<any, any, any>>(data: T) =>
  z.object({
    data: z.array(data),
    total: z.number(),
    skip: z.number(),
    take: z.number(),
  });

// Types
export type Role = z.infer<typeof RoleEnum>;
export type VendorStatus = z.infer<typeof VendorStatusEnum>;
export type AssessmentStatus = z.infer<typeof AssessmentStatusEnum>;
export type AssessmentType = z.infer<typeof AssessmentTypeEnum>;
export type AccreditationDecision = z.infer<typeof AccreditationDecisionEnum>;
export type DocumentType = z.infer<typeof DocumentTypeEnum>;

export type Vendor = z.infer<typeof VendorSchema>;
export type CreateVendor = z.infer<typeof CreateVendorSchema>;
export type UpdateVendor = z.infer<typeof UpdateVendorSchema>;

export type Assessment = z.infer<typeof AssessmentSchema>;
export type CreateAssessment = z.infer<typeof CreateAssessmentSchema>;

export type Certification = z.infer<typeof CertificationSchema>;
export type CreateCertification = z.infer<typeof CreateCertificationSchema>;

export type Document = z.infer<typeof DocumentSchema>;
export type CreateDocument = z.infer<typeof CreateDocumentSchema>;

export type User = z.infer<typeof UserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
