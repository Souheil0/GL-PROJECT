/**
 * Core Type Definitions for DZ-Stagiaire Platform
 * 
 * This file contains all the TypeScript interfaces and types used throughout the application.
 * Organized by domain: User, Company, Student, Offer, Application, etc.
 */

// ============================================================================
// USER & AUTHENTICATION TYPES
// ============================================================================

/**
 * User roles in the system
 * - STUDENT: University/school students looking for internships/jobs
 * - COMPANY: Companies posting offers and managing applications
 * - ADMIN: Platform administrators (for future implementation)
 */
export enum UserRole {
  STUDENT = 'STUDENT',
  COMPANY = 'COMPANY',
  ADMIN = 'ADMIN'
}

/**
 * Base user interface - common fields for all user types
 */
export interface IUser {
  id: string;
  email: string;
  role: UserRole;
  isEmailVerified: boolean;
  twoFactorEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Authentication tokens
 */
export interface IAuthTokens {
  accessToken: string;
  refreshToken?: string;
}

/**
 * Authentication response
 */
export interface IAuthResponse {
  user: IUser;
  tokens: IAuthTokens;
}

// ============================================================================
// ESTABLISHMENT (UNIVERSITY/SCHOOL) TYPES
// ============================================================================

/**
 * Algerian universities and schools
 */
export interface IEstablishment {
  id: string;
  name: string;
  nameAr?: string; // Arabic name
  type: 'UNIVERSITY' | 'SCHOOL' | 'INSTITUTE';
  city: string;
  wilaya: string; // Algerian province
  createdAt: Date;
}

// ============================================================================
// DOMAIN & SPECIALTY TYPES (Academic Fields)
// ============================================================================

/**
 * Academic domain (e.g., "Computer Science", "Engineering")
 */
export interface IDomain {
  id: string;
  name: string;
  nameAr?: string;
  code: string; // Official code from Ministry of Education
  createdAt: Date;
}

/**
 * Academic specialty within a domain
 */
export interface ISpecialty {
  id: string;
  domainId: string;
  domain?: IDomain; // Populated domain
  name: string;
  nameAr?: string;
  code: string;
  createdAt: Date;
}

// ============================================================================
// COMPETENCY/SKILL TYPES
// ============================================================================

/**
 * Skill/Competency (e.g., "React", "Python", "Project Management")
 * Using a normalized table approach for better data quality and matching
 */
export interface ICompetency {
  id: string;
  name: string;
  category: 'TECHNICAL' | 'SOFT_SKILL' | 'LANGUAGE' | 'TOOL' | 'OTHER';
  createdAt: Date;
}

/**
 * Competency level for student profiles
 */
export enum CompetencyLevel {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
  EXPERT = 'EXPERT'
}

/**
 * Student's competency with proficiency level
 */
export interface IStudentCompetency {
  competencyId: string;
  competency?: ICompetency;
  level: CompetencyLevel;
}

// ============================================================================
// STUDENT PROFILE TYPES
// ============================================================================

/**
 * Student's education entry
 */
export interface IEducation {
  id: string;
  establishmentId: string;
  establishment?: IEstablishment;
  domainId: string;
  domain?: IDomain;
  specialtyId: string;
  specialty?: ISpecialty;
  degree: 'LICENSE' | 'MASTER' | 'ENGINEER' | 'DOCTORATE' | 'OTHER';
  startDate: Date;
  endDate?: Date; // null if currently studying
  isCurrent: boolean;
  gpa?: number;
}

/**
 * Student's work experience
 */
export interface IExperience {
  id: string;
  title: string;
  company: string;
  description: string;
  startDate: Date;
  endDate?: Date;
  isCurrent: boolean;
  type: 'INTERNSHIP' | 'PFE' | 'JOB' | 'VOLUNTEER' | 'OTHER';
}

/**
 * Complete student profile (CV)
 */
export interface IStudentProfile {
  id: string;
  userId: string;
  user?: IUser;

  // Personal Information
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth?: Date;
  city: string;
  wilaya: string;

  // Current Education
  currentEstablishmentId: string;
  currentEstablishment?: IEstablishment;
  currentDomainId: string;
  currentDomain?: IDomain;
  currentSpecialtyId: string;
  currentSpecialty?: ISpecialty;
  currentLevel: 'L1' | 'L2' | 'L3' | 'M1' | 'M2' | 'DOCTORATE' | 'OTHER';

  // CV Content
  bio?: string;
  education: IEducation[];
  experiences: IExperience[];
  competencies: IStudentCompetency[];

  // Links
  portfolioUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;

  // CV Upload
  cvUrl?: string;
  cvFileName?: string;
  cvFileSize?: number;
  cvUploadedAt?: Date;

  // Privacy
  isPublic: boolean; // Can recruiters search for this profile?

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// COMPANY PROFILE TYPES
// ============================================================================

/**
 * Company/Organization profile
 */
export interface ICompanyProfile {
  id: string;
  userId: string;
  user?: IUser;

  // Company Information
  name: string;
  description: string;
  sector: string; // e.g., "IT", "Finance", "Healthcare"
  size: 'STARTUP' | 'SME' | 'LARGE' | 'MULTINATIONAL';

  // Contact
  phone: string;
  website?: string;
  address: string;
  city: string;
  wilaya: string;

  // Branding
  logoUrl?: string;

  // Partnership (for targeted offers)
  partnerEstablishmentIds: string[]; // IDs of partner universities/schools

  // Metadata
  isVerified: boolean; // Verified by admin
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// OFFER TYPES
// ============================================================================

/**
 * Offer type
 */
export enum OfferType {
  INTERNSHIP = 'INTERNSHIP', // Stage
  PFE = 'PFE', // Projet de Fin d'Études
  FIRST_JOB = 'FIRST_JOB' // Premier emploi
}

/**
 * Offer status
 */
export enum OfferStatus {
  DRAFT = 'DRAFT', // Not yet published
  PUBLISHED = 'PUBLISHED', // Active and visible
  CLOSED = 'CLOSED', // No longer accepting applications
  ARCHIVED = 'ARCHIVED' // Removed from listings
}

/**
 * Job/Internship offer
 */
export interface IOffer {
  id: string;
  companyId: string;
  company?: ICompanyProfile;

  // Offer Details
  title: string;
  description: string;
  type: OfferType;
  duration?: string; // e.g., "3 months", "6 months"
  location: string;
  city: string;
  wilaya: string;
  isRemote: boolean;

  // Requirements
  requiredSpecialtyIds: string[]; // Target specialties
  requiredSpecialties?: ISpecialty[];
  requiredCompetencyIds: string[]; // Required skills
  requiredCompetencies?: ICompetency[];
  minLevel?: 'L1' | 'L2' | 'L3' | 'M1' | 'M2';

  // Targeting
  isTargeted: boolean; // Is this offer targeted to specific establishments?
  targetEstablishmentIds: string[]; // If targeted, which establishments?
  targetEstablishments?: IEstablishment[];

  // Additional
  externalTestUrl?: string; // Link to external technical test
  applicationDeadline?: Date;

  // Additional fields for simplified form
  domain?: string;
  specialty?: string;
  requirements?: string;
  salary?: string;
  startDate?: Date;

  // Status
  status: OfferStatus;

  // Metadata
  viewCount: number;
  applicationCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// APPLICATION TYPES
// ============================================================================

/**
 * Application status lifecycle
 */
export enum ApplicationStatus {
  RECEIVED = 'RECEIVED', // Initial status
  UNDER_REVIEW = 'UNDER_REVIEW', // Company is reviewing
  INTERVIEW_SCHEDULED = 'INTERVIEW_SCHEDULED', // Interview planned
  ACCEPTED = 'ACCEPTED', // Offer accepted
  REJECTED = 'REJECTED' // Application rejected
}

/**
 * Student application to an offer
 */
export interface IApplication {
  id: string;
  offerId: string;
  offer?: IOffer;
  studentId: string;
  student?: IStudentProfile;

  // Application Content
  coverLetter?: string;

  // Status
  status: ApplicationStatus;
  statusHistory: IStatusChange[]; // Track all status changes

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Status change history entry
 */
export interface IStatusChange {
  status: ApplicationStatus;
  changedAt: Date;
  changedBy?: string; // User ID who made the change
  note?: string; // Optional note about the change
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

/**
 * Standard API response wrapper
 */
export interface IApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
    details?: any;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

/**
 * Pagination parameters
 */
export interface IPaginationParams {
  page: number;
  limit: number;
}

/**
 * Search/Filter parameters for offers
 */
export interface IOfferSearchParams extends Partial<IPaginationParams> {
  keyword?: string;
  type?: OfferType;
  city?: string;
  wilaya?: string;
  specialtyId?: string;
  isRemote?: boolean;
  sortBy?: 'createdAt' | 'applicationDeadline' | 'relevance';
  sortOrder?: 'asc' | 'desc';
}

// ============================================================================
// FORM INPUT TYPES (for API requests)
// ============================================================================

export interface IRegisterStudentInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  currentEstablishmentId: string;
  currentDomainId: string;
  currentSpecialtyId: string;
  currentLevel: string;
}

export interface IRegisterCompanyInput {
  email: string;
  password: string;
  companyName: string;
  sector: string;
  phone: string;
  city: string;
  wilaya: string;
}

export interface ILoginInput {
  email: string;
  password: string;
}

export interface ICreateOfferInput {
  title: string;
  description: string;
  type: OfferType;
  duration?: string;
  location: string;
  city: string;
  wilaya: string;
  isRemote: boolean;
  requiredSpecialtyIds: string[];
  requiredCompetencyIds: string[];
  minLevel?: string;
  isTargeted: boolean;
  targetEstablishmentIds: string[];
  externalTestUrl?: string;
  applicationDeadline?: string;
}

export interface IUpdateApplicationStatusInput {
  status: ApplicationStatus;
  note?: string;
}
