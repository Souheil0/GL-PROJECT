/**
 * Company Offers API Route
 * 
 * GET /api/offers/company - Get all offers for the authenticated company
 */

import { withCompanyRole } from '@/middleware/withApiAuth';
import { successResponse, errorResponse } from '@/lib/api-response';
import { connectDB } from '@/lib/db';

export const GET = withCompanyRole(async (request, { user }) => {
    try {
        await connectDB();

        // Import models
        const { Offer } = await import('@/models/Offer');
        const { CompanyProfile } = await import('@/models/CompanyProfile');

        // Get company profile
        const companyProfile = await CompanyProfile.findOne({ userId: user.userId });
        if (!companyProfile) {
            return errorResponse('Company profile not found', 404);
        }

        // Fetch all offers for this company
        const offers = await Offer.find({ companyId: companyProfile._id })
            .populate('requiredSpecialtyIds')
            .populate('requiredCompetencyIds')
            .populate('targetEstablishmentIds')
            .sort({ createdAt: -1 });

        // Transform to include application count and view count
        const offersData = offers.map(offer => ({
            id: offer._id.toString(),
            title: offer.title,
            type: offer.type,
            status: offer.status,
            location: `${offer.city}, ${offer.wilaya}`,
            applicationCount: offer.applicationCount || 0,
            viewCount: offer.viewCount || 0,
            createdAt: offer.createdAt,
        }));

        return successResponse(offersData);
    } catch (error) {
        console.error('Get company offers error:', error);
        return errorResponse('Failed to fetch offers', 500);
    }
});
