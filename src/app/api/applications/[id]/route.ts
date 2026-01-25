/**
 * Single Application API Route
 * 
 * GET /api/applications/[id] - Get a specific application by ID
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { withApiAuth } from '@/middleware/withApiAuth';
import { successResponse, errorResponse } from '@/lib/api-response';
import { UserRole } from '@/types';

export const GET = withApiAuth(async (request, { params, user }) => {
    try {
        const { id } = params;

        await connectDB();

        const { Application } = await import('@/models/Application');
        const { StudentProfile } = await import('@/models/StudentProfile');
        const { CompanyProfile } = await import('@/models/CompanyProfile');

        // Find application with populated data
        const application = await Application.findById(id)
            .populate({
                path: 'offerId',
                populate: { path: 'companyId' }
            })
            .populate({
                path: 'studentId',
                populate: [
                    { path: 'currentEstablishmentId' },
                    { path: 'currentDomainId' },
                    { path: 'currentSpecialtyId' },
                    { path: 'competencies.competencyId' }
                ]
            });

        if (!application) {
            return errorResponse('Application not found', 404);
        }

        // Authorization check: only student who applied or company who owns the offer can view
        if (user.role === UserRole.STUDENT) {
            const studentProfile = await StudentProfile.findOne({ userId: user.userId });
            if (!studentProfile || application.studentId._id.toString() !== studentProfile._id.toString()) {
                return errorResponse('Unauthorized to view this application', 403);
            }
        } else if (user.role === UserRole.COMPANY) {
            const companyProfile = await CompanyProfile.findOne({ userId: user.userId });
            const offer = application.offerId as any;
            if (!companyProfile || offer?.companyId?._id?.toString() !== companyProfile._id.toString()) {
                return errorResponse('Unauthorized to view this application', 403);
            }
        }

        return successResponse(application.toJSON());
    } catch (error) {
        console.error('Get application error:', error);
        return errorResponse('Failed to fetch application', 500);
    }
});
