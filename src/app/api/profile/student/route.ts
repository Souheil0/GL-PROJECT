/**
 * Student Profile API Routes
 * 
 * GET /api/profile/student - Get student profile
 * PATCH /api/profile/student - Update student profile
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { validateData, updateStudentProfileSchema } from '@/lib/validation';
import { withStudentRole } from '@/middleware/withApiAuth';
import {
    successResponse,
    errorResponse,
    validationErrorResponse,
} from '@/lib/api-response';

/**
 * GET /api/profile/student
 * Get current student's profile
 */
export const GET = withStudentRole(async (request, { user }) => {
    try {
        await connectDB();

        const { StudentProfile } = await import('@/models/StudentProfile');

        const profile = await StudentProfile.findOne({ userId: user.userId })
            .populate('currentEstablishmentId')
            .populate('currentDomainId')
            .populate('currentSpecialtyId')
            .populate('competencies.competencyId');

        if (!profile) {
            return errorResponse('Student profile not found', 404);
        }

        return successResponse(profile.toJSON());
    } catch (error) {
        console.error('Get student profile error:', error);
        return errorResponse('Failed to fetch profile', 500);
    }
});

/**
 * PATCH /api/profile/student
 * Update student profile
 */
export const PATCH = withStudentRole(async (request, { user }) => {
    try {
        const body = await request.json();

        // Validate input
        const validation = validateData(updateStudentProfileSchema, body);
        if (!validation.success) {
            return validationErrorResponse(validation.errors);
        }

        await connectDB();

        const { StudentProfile } = await import('@/models/StudentProfile');

        const profile = await StudentProfile.findOneAndUpdate(
            { userId: user.userId },
            { $set: validation.data },
            { new: true, runValidators: true }
        )
            .populate('currentEstablishmentId')
            .populate('currentDomainId')
            .populate('currentSpecialtyId');

        if (!profile) {
            return errorResponse('Student profile not found', 404);
        }

        return successResponse(profile.toJSON());
    } catch (error) {
        console.error('Update student profile error:', error);
        return errorResponse('Failed to update profile', 500);
    }
});
