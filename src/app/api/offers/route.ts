/**
 * Offers API Routes
 * 
 * GET /api/offers - List all offers (with filtering)
 * POST /api/offers - Create a new offer (company only)
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { validateData, createOfferSchema } from '@/lib/validation';
import { withCompanyRole } from '@/middleware/withApiAuth';
import {
    successResponse,
    errorResponse,
    validationErrorResponse,
    paginatedResponse,
} from '@/lib/api-response';
import { OfferStatus, OfferType } from '@/types';

/**
 * GET /api/offers
 * List all published offers with optional filtering
 */
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);

        // Parse query parameters
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const keyword = searchParams.get('keyword') || '';
        const type = searchParams.get('type') as OfferType | null;
        const city = searchParams.get('city') || '';
        const wilaya = searchParams.get('wilaya') || '';
        const specialtyId = searchParams.get('specialtyId') || '';
        const isRemote = searchParams.get('isRemote') === 'true';
        const studentId = searchParams.get('studentId') || ''; // For establishment-based filtering

        await connectDB();

        // Import models
        const { Offer } = await import('@/models/Offer');
        const { StudentProfile } = await import('@/models/StudentProfile');

        // Build query - only show published offers
        const query: any = { status: OfferStatus.PUBLISHED };

        // Keyword search (title or description)
        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: 'i' } },
                { description: { $regex: keyword, $options: 'i' } },
            ];
        }

        // Type filtering
        if (type) query.type = type;

        // Location filtering
        if (city) query.city = { $regex: city, $options: 'i' };
        if (wilaya) query.wilaya = { $regex: wilaya, $options: 'i' };

        // Remote filtering
        if (isRemote) query.isRemote = true;

        // Specialty filtering
        if (specialtyId) query.requiredSpecialtyIds = specialtyId;

        // CRITICAL: Establishment-based targeting logic
        // If studentId is provided, filter offers based on establishment targeting
        if (studentId) {
            const student = await StudentProfile.findOne({ userId: studentId });

            if (student) {
                // Show offers that are either:
                // 1. Not targeted (isTargeted = false OR targetEstablishmentIds is empty)
                // 2. Targeted to the student's establishment
                query.$or = [
                    { isTargeted: false },
                    { targetEstablishmentIds: { $size: 0 } },
                    { targetEstablishmentIds: student.currentEstablishmentId },
                ];
            }
        }

        // Pagination
        const skip = (page - 1) * limit;

        // Execute query with population
        const [offers, total] = await Promise.all([
            Offer.find(query)
                .populate('companyId')
                .populate('requiredSpecialtyIds')
                .populate('requiredCompetencyIds')
                .populate('targetEstablishmentIds')
                .skip(skip)
                .limit(limit)
                .sort({ createdAt: -1 }),
            Offer.countDocuments(query),
        ]);

        return paginatedResponse(offers, page, limit, total);
    } catch (error) {
        console.error('Get offers error:', error);
        return errorResponse('Failed to fetch offers', 500);
    }
}

/**
 * POST /api/offers
 * Create a new offer (company only)
 */
export const POST = withCompanyRole(async (request, { user }) => {
    try {
        const body = await request.json();

        // Validate input
        const validation = validateData(createOfferSchema, body);
        if (!validation.success) {
            return validationErrorResponse(validation.errors);
        }

        const data = validation.data;

        await connectDB();

        // Import models
        const { Offer } = await import('@/models/Offer');
        const { CompanyProfile } = await import('@/models/CompanyProfile');

        // Get company profile to link offer
        const companyProfile = await CompanyProfile.findOne({ userId: user.userId });
        if (!companyProfile) {
            return errorResponse('Company profile not found. Please complete your profile first.', 404);
        }

        // Create offer in database
        const offer = await Offer.create({
            companyId: companyProfile._id as any,
            ...data,
            status: OfferStatus.PUBLISHED,
            viewCount: 0,
            applicationCount: 0,
        } as any) as any;

        // Populate related fields for response
        await offer.populate('companyId');
        await offer.populate('requiredSpecialtyIds');
        await offer.populate('requiredCompetencyIds');
        await offer.populate('targetEstablishmentIds');

        return successResponse(offer.toJSON(), 201);
    } catch (error) {
        console.error('Create offer error:', error);
        return errorResponse('Failed to create offer', 500);
    }
});
