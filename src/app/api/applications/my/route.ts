/**
 * My Applications API Route
 * 
 * GET /api/applications/my - Get all applications for the authenticated student
 */

import { withStudentRole } from '@/middleware/withApiAuth';
import { successResponse, errorResponse } from '@/lib/api-response';
import { connectDB } from '@/lib/db';

export const GET = withStudentRole(async (request, { user }) => {
    try {
        await connectDB();

        // Import models
        const { Application } = await import('@/models/Application');
        const { StudentProfile } = await import('@/models/StudentProfile');

        // Get student profile
        const studentProfile = await StudentProfile.findOne({ userId: user.userId });
        if (!studentProfile) {
            return errorResponse('Student profile not found', 404);
        }

        // Fetch all applications for this student
        const applications = await Application.find({ studentId: studentProfile._id })
            .populate({
                path: 'offerId',
                populate: { path: 'companyId' }
            })
            .sort({ createdAt: -1 });

        // Transform data for response
        const applicationsData = applications.map(app => {
            const offer = app.offerId as any;
            return {
                id: app._id.toString(),
                offer: {
                    title: offer?.title || 'Offre supprimée',
                    description: offer?.description || '',
                    type: offer?.type || 'INTERNSHIP',
                    duration: offer?.duration || '',
                    location: offer ? `${offer.city}, ${offer.wilaya}` : '',
                    company: {
                        companyName: offer?.companyId?.companyName || 'Entreprise',
                        sector: offer?.companyId?.sector || '',
                    },
                },
                status: app.status,
                coverLetter: app.coverLetter,
                appliedAt: app.createdAt,
                statusHistory: app.statusHistory,
            };
        });

        return successResponse(applicationsData);
    } catch (error) {
        console.error('Get my applications error:', error);
        return errorResponse('Failed to fetch applications', 500);
    }
});
