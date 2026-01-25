/**
 * Company Profile API Routes
 * 
 * GET /api/profile/company - Get company profile
 * PATCH /api/profile/company - Update company profile
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { validateData, updateCompanyProfileSchema } from '@/lib/validation';
import { withCompanyRole } from '@/middleware/withApiAuth';
import {
    successResponse,
    errorResponse,
    validationErrorResponse,
} from '@/lib/api-response';

/**
 * GET /api/profile/company
 * Get current company's profile
 */
export const GET = withCompanyRole(async (request, { user }) => {
    try {
        await connectDB();

        const { CompanyProfile } = await import('@/models/CompanyProfile');

        const profile = await CompanyProfile.findOne({ userId: user.userId })
            .populate('partnerEstablishmentIds');

        if (!profile) {
            return errorResponse('Company profile not found', 404);
        }

        return successResponse(profile.toJSON());
    } catch (error) {
        console.error('Get company profile error:', error);
        return errorResponse('Failed to fetch profile', 500);
    }
});

/**
 * PATCH /api/profile/company
 * Update company profile
 */
export const PATCH = withCompanyRole(async (request, { user }) => {
    try {
        const body = await request.json();

        // Validate input
        const validation = validateData(updateCompanyProfileSchema, body);
        if (!validation.success) {
            return validationErrorResponse(validation.errors);
        }

        await connectDB();

        const { CompanyProfile } = await import('@/models/CompanyProfile');

        const profile = await CompanyProfile.findOneAndUpdate(
            { userId: user.userId },
            { $set: validation.data },
            { new: true, runValidators: true }
        )
            .populate('partnerEstablishmentIds');

        if (!profile) {
            return errorResponse('Company profile not found', 404);
        }

        return successResponse(profile.toJSON());
    } catch (error) {
        console.error('Update company profile error:', error);
        return errorResponse('Failed to update profile', 500);
    }
});
