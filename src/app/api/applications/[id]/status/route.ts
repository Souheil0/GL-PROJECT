/**
 * Update Application Status API Route
 * 
 * PATCH /api/applications/[id]/status
 * Update application status (company only - must own the offer)
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { validateData, updateApplicationStatusSchema } from '@/lib/validation';
import { withApiAuth } from '@/middleware/withApiAuth';
import {
    successResponse,
    errorResponse,
    validationErrorResponse,
    forbiddenResponse,
} from '@/lib/api-response';
import { UserRole } from '@/types';

export const PATCH = withApiAuth(async (request, { user, params }) => {
    try {
        // Only companies can update application status
        if (user.role !== UserRole.COMPANY) {
            return forbiddenResponse();
        }

        const body = await request.json();

        // Validate input
        const validation = validateData(updateApplicationStatusSchema, body);
        if (!validation.success) {
            return validationErrorResponse(validation.errors);
        }

        const { status, note } = validation.data;
        const applicationId = params?.id;

        if (!applicationId) {
            return errorResponse('Application ID is required', 400);
        }

        await connectDB();

        const { Application } = await import('@/models/Application');
        const { Offer } = await import('@/models/Offer');
        const { CompanyProfile } = await import('@/models/CompanyProfile');

        // Get application
        const application = await Application.findById(applicationId).populate('offerId');
        if (!application) {
            return errorResponse('Application not found', 404);
        }

        // Verify the company owns the offer
        const companyProfile = await CompanyProfile.findOne({ userId: user.userId });
        if (!companyProfile) {
            return errorResponse('Company profile not found', 404);
        }

        const offer = await Offer.findById(application.offerId);
        if (!offer) {
            return errorResponse('Associated offer not found', 404);
        }

        if (offer.companyId.toString() !== companyProfile._id.toString()) {
            return forbiddenResponse('You do not have permission to update this application');
        }

        // Update status and add to history
        application.status = status;
        application.statusHistory.push({
            status,
            changedAt: new Date(),
            changedBy: user.userId,
            note,
        });

        await application.save();

        // Populate for response
        await application.populate('studentId');

        // TODO: Send notification to student about status change

        return successResponse(application.toJSON());
    } catch (error) {
        console.error('Update application status error:', error);
        return errorResponse('Failed to update application status', 500);
    }
});
