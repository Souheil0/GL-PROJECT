/**
 * Validation Utilities
 * 
 * Input validation helpers for forms and API requests.
 * Uses Zod for schema validation.
 */

import { z } from 'zod';
import { OfferType, ApplicationStatus, UserRole } from '@/types';

// ============================================================================
// AUTHENTICATION SCHEMAS
// ============================================================================

export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const registerStudentSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    phone: z.string().regex(/^(\+213|0)(5|6|7)[0-9]{8}$/, 'Invalid Algerian phone number (format: 05XXXXXXXX or +2135XXXXXXXX)'),
    currentEstablishmentId: z.string().optional(),
    currentDomainId: z.string().optional(),
    currentSpecialtyId: z.string().optional(),
    currentLevel: z.enum(['L1', 'L2', 'L3', 'M1', 'M2', 'DOCTORATE', 'OTHER']),
});

export const registerCompanySchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    companyName: z.string().min(2, 'Company name must be at least 2 characters'),
    sector: z.string().min(2, 'Sector is required'),
    phone: z.string().regex(/^(\+213|0)(5|6|7)[0-9]{8}$/, 'Invalid Algerian phone number (format: 05XXXXXXXX or +2135XXXXXXXX)'),
    city: z.string().min(2, 'City is required'),
    wilaya: z.string().min(2, 'Wilaya is required'),
});

// ============================================================================
// OFFER SCHEMAS
// ============================================================================

export const createOfferSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    description: z.string().min(20, 'Description must be at least 20 characters'),
    type: z.enum(['STAGE', 'PFE', 'EMPLOI']),
    duration: z.string().optional(),
    location: z.string().min(2, 'Location is required'),
    city: z.string().optional(),
    wilaya: z.string().min(2, 'Wilaya is required'),
    isRemote: z.boolean().optional(),
    requiredSpecialtyIds: z.array(z.string()).optional(),
    requiredCompetencyIds: z.array(z.string()).optional(),
    minLevel: z.enum(['L1', 'L2', 'L3', 'M1', 'M2']).optional(),
    isTargeted: z.boolean().optional(),
    targetEstablishmentIds: z.array(z.string()).optional(),
    externalTestUrl: z.string().url().optional().or(z.literal('')),
    applicationDeadline: z.string().optional(),
    domain: z.string().optional(),
    specialty: z.string().optional(),
    requirements: z.string().optional(),
    salary: z.string().optional(),
    startDate: z.string().optional(),
});

export const updateOfferSchema = createOfferSchema.partial();

// ============================================================================
// APPLICATION SCHEMAS
// ============================================================================

export const createApplicationSchema = z.object({
    offerId: z.string().min(1, 'Offer ID is required'),
    coverLetter: z.string().max(1000, 'Cover letter must be less than 1000 characters').optional(),
});

export const updateApplicationStatusSchema = z.object({
    status: z.nativeEnum(ApplicationStatus),
    note: z.string().max(500, 'Note must be less than 500 characters').optional(),
});

// ============================================================================
// STUDENT PROFILE SCHEMAS
// ============================================================================

export const updateStudentProfileSchema = z.object({
    firstName: z.string().min(2).optional(),
    lastName: z.string().min(2).optional(),
    phone: z.string().regex(/^(0)(5|6|7)[0-9]{8}$/).optional(),
    dateOfBirth: z.string().optional(),
    city: z.string().min(2).optional(),
    wilaya: z.string().min(2).optional(),
    bio: z.string().max(500).optional(),
    portfolioUrl: z.string().url().optional().or(z.literal('')),
    githubUrl: z.string().url().optional().or(z.literal('')),
    linkedinUrl: z.string().url().optional().or(z.literal('')),
    isPublic: z.boolean().optional(),
});

// ============================================================================
// COMPANY PROFILE SCHEMAS
// ============================================================================

export const updateCompanyProfileSchema = z.object({
    name: z.string().min(2).optional(),
    description: z.string().min(20).optional(),
    sector: z.string().min(2).optional(),
    size: z.enum(['STARTUP', 'SME', 'LARGE', 'MULTINATIONAL']).optional(),
    phone: z.string().regex(/^(0)(5|6|7)[0-9]{8}$/).optional(),
    website: z.string().url().optional().or(z.literal('')),
    address: z.string().min(5).optional(),
    city: z.string().min(2).optional(),
    wilaya: z.string().min(2).optional(),
    partnerEstablishmentIds: z.array(z.string()).optional(),
});

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Validate data against a Zod schema
 * 
 * @param schema - Zod schema to validate against
 * @param data - Data to validate
 * @returns Validation result with parsed data or errors
 * 
 * @example
 * ```typescript
 * const result = validateData(loginSchema, requestBody);
 * if (!result.success) {
 *   return Response.json({ errors: result.errors }, { status: 400 });
 * }
 * const { email, password } = result.data;
 * ```
 */
export function validateData<T>(
    schema: z.ZodSchema<T>,
    data: unknown
): { success: true; data: T } | { success: false; errors: Record<string, string[]> } {
    try {
        const parsed = schema.parse(data);
        return { success: true, data: parsed };
    } catch (error) {
        if (error instanceof z.ZodError) {
            const errors: Record<string, string[]> = {};
            (error as any).errors.forEach((err: any) => {
                const path = err.path.join('.');
                if (!errors[path]) {
                    errors[path] = [];
                }
                errors[path].push(err.message);
            });
            return { success: false, errors };
        }
        return {
            success: false,
            errors: { _general: ['Validation failed'] },
        };
    }
}

/**
 * Sanitize string input (remove dangerous characters)
 * 
 * @param input - String to sanitize
 * @returns Sanitized string
 */
export function sanitizeString(input: string): string {
    return input
        .trim()
        .replace(/[<>]/g, '') // Remove < and > to prevent XSS
        .substring(0, 1000); // Limit length
}

/**
 * Validate Algerian wilaya name
 */
export const ALGERIAN_WILAYAS = [
    'Adrar', 'Chlef', 'Laghouat', 'Oum El Bouaghi', 'Batna', 'Béjaïa', 'Biskra',
    'Béchar', 'Blida', 'Bouira', 'Tamanrasset', 'Tébessa', 'Tlemcen', 'Tiaret',
    'Tizi Ouzou', 'Alger', 'Djelfa', 'Jijel', 'Sétif', 'Saïda', 'Skikda',
    'Sidi Bel Abbès', 'Annaba', 'Guelma', 'Constantine', 'Médéa', 'Mostaganem',
    'M\'Sila', 'Mascara', 'Ouargla', 'Oran', 'El Bayadh', 'Illizi', 'Bordj Bou Arréridj',
    'Boumerdès', 'El Tarf', 'Tindouf', 'Tissemsilt', 'El Oued', 'Khenchela',
    'Souk Ahras', 'Tipaza', 'Mila', 'Aïn Defla', 'Naâma', 'Aïn Témouchent',
    'Ghardaïa', 'Relizane', 'Timimoun', 'Bordj Badji Mokhtar', 'Ouled Djellal',
    'Béni Abbès', 'In Salah', 'In Guezzam', 'Touggourt', 'Djanet', 'El M\'Ghair', 'El Meniaa'
];

export function isValidWilaya(wilaya: string): boolean {
    return ALGERIAN_WILAYAS.includes(wilaya);
}
