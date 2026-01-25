/**
 * Applications API Routes
 * 
 * GET /api/applications - List user's applications (student or company view)
 * POST /api/applications - Create new application (student only)
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { validateData, createApplicationSchema } from '@/lib/validation';
import { withApiAuth, withStudentRole } from '@/middleware/withApiAuth';
import {
    successResponse,
    errorResponse,
    validationErrorResponse,
    paginatedResponse,
} from '@/lib/api-response';
import { ApplicationStatus, UserRole } from '@/types';

/**
 * GET /api/applications
 * List applications based on user role:
 * - Student: their own applications
 * - Company: applications to their offers
 */
export const GET = withApiAuth(async (request, { user }) => {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const offerId = searchParams.get('offerId') || '';

        await connectDB();

        const { Application } = await import('@/models/Application');
        const { StudentProfile } = await import('@/models/StudentProfile');
        const { CompanyProfile } = await import('@/models/CompanyProfile');
        const { Offer } = await import('@/models/Offer');

        let query: any = {};

        if (user.role === UserRole.STUDENT) {
            // Find student profile
            const studentProfile = await StudentProfile.findOne({ userId: user.userId });
            if (!studentProfile) {
                return successResponse({ applications: [], total: 0 });
            }

            query.studentId = studentProfile._id;
        } else if (user.role === UserRole.COMPANY) {
            // Find company profile
            const companyProfile = await CompanyProfile.findOne({ userId: user.userId });
            if (!companyProfile) {
                return successResponse({ applications: [], total: 0 });
            }

            // Find all offers by this company
            const offers = await Offer.find({ companyId: companyProfile._id }).select('_id');
            const offerIds = offers.map(offer => offer._id);

            query.offerId = { $in: offerIds };
        }

        // Filter by specific offer if provided
        if (offerId) {
            query.offerId = offerId;
        }

        const skip = (page - 1) * limit;

        const [applications, total] = await Promise.all([
            Application.find(query)
                .populate('offerId')
                .populate('studentId')
                .skip(skip)
                .limit(limit)
                .sort({ createdAt: -1 }),
            Application.countDocuments(query),
        ]);

        return paginatedResponse(applications, page, limit, total);
    } catch (error) {
        console.error('Get applications error:', error);
        return errorResponse('Failed to fetch applications', 500);
    }
});

/**
 * POST /api/applications
 * Create a new application (student only)
 */
export const POST = withStudentRole(async (request, { user }) => {
    try {
        const body = await request.json();

        // Validate input
        const validation = validateData(createApplicationSchema, body);
        if (!validation.success) {
            return validationErrorResponse(validation.errors);
        }

        const { offerId, coverLetter } = validation.data;

        await connectDB();

        const { Application } = await import('@/models/Application');
        const { StudentProfile } = await import('@/models/StudentProfile');
        const { Offer } = await import('@/models/Offer');

        // Get student profile
        const studentProfile = await StudentProfile.findOne({ userId: user.userId });
        if (!studentProfile) {
            return errorResponse('Student profile not found. Please complete your profile first.', 404);
        }

        // Verify offer exists and is published
        const offer = await Offer.findById(offerId);
        if (!offer) {
            return errorResponse('Offer not found', 404);
        }

        if (offer.status !== 'PUBLISHED') {
            return errorResponse('This offer is no longer accepting applications', 400);
        }

        // Check if student has already applied
        const existingApplication = await Application.findOne({
            offerId,
            studentId: studentProfile._id,
        });

        if (existingApplication) {
            return errorResponse('You have already applied to this offer', 400);
        }

        // Create application
        const application = await Application.create({
            offerId,
            studentId: studentProfile._id,
            coverLetter,
            status: ApplicationStatus.RECEIVED,
            statusHistory: [{
                status: ApplicationStatus.RECEIVED,
                changedAt: new Date(),
                note: 'Application submitted',
            }],
        });

        // Increment application count on offer
        await Offer.findByIdAndUpdate(offerId, {
            $inc: { applicationCount: 1 },
        });

        // Populate for response
        await application.populate('offerId');
        await application.populate('studentId');

        return successResponse(application.toJSON(), 201);
    } catch (error) {
        console.error('Create application error:', error);
        return errorResponse('Failed to create application', 500);
    }
});
