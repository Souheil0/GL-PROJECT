/**
 * Single Offer API Route
 * 
 * GET /api/offers/[id] - Get a specific offer by ID
 * PATCH /api/offers/[id] - Update an offer (company only)
 * DELETE /api/offers/[id] - Delete an offer (company only)
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { withApiAuth, withCompanyRole } from '@/middleware/withApiAuth';
import { successResponse, errorResponse } from '@/lib/api-response';

/**
 * GET /api/offers/[id]
 * Get a specific offer by ID (public for published offers)
 */
export const GET = withApiAuth(async (request, { params }) => {
    try {
        const { id } = params;

        await connectDB();

        const { Offer } = await import('@/models/Offer');

        const offer = await Offer.findById(id)
            .populate('companyId')
            .populate('requiredSpecialtyIds')
            .populate('requiredCompetencyIds')
            .populate('targetEstablishmentIds');

        if (!offer) {
            return errorResponse('Offer not found', 404);
        }

        // Increment view count
        await Offer.findByIdAndUpdate(id, { $inc: { viewCount: 1 } });

        return successResponse(offer.toJSON());
    } catch (error) {
        console.error('Get offer error:', error);
        return errorResponse('Failed to fetch offer', 500);
    }
});

/**
 * PATCH /api/offers/[id]
 * Update an offer (company only, must own the offer)
 */
export const PATCH = withCompanyRole(async (request, { params, user }) => {
    try {
        const { id } = params;
        const body = await request.json();

        await connectDB();

        const { Offer } = await import('@/models/Offer');
        const { CompanyProfile } = await import('@/models/CompanyProfile');

        // Get company profile
        const companyProfile = await CompanyProfile.findOne({ userId: user.userId });
        if (!companyProfile) {
            return errorResponse('Company profile not found', 404);
        }

        // Find offer and verify ownership
        const offer = await Offer.findById(id);
        if (!offer) {
            return errorResponse('Offer not found', 404);
        }

        if (offer.companyId.toString() !== companyProfile._id.toString()) {
            return errorResponse('Unauthorized to update this offer', 403);
        }

        // Update offer
        const updatedOffer = await Offer.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        )
            .populate('companyId')
            .populate('requiredSpecialtyIds')
            .populate('requiredCompetencyIds')
            .populate('targetEstablishmentIds');

        return successResponse(updatedOffer?.toJSON());
    } catch (error) {
        console.error('Update offer error:', error);
        return errorResponse('Failed to update offer', 500);
    }
});

/**
 * DELETE /api/offers/[id]
 * Delete an offer (company only, must own the offer)
 */
export const DELETE = withCompanyRole(async (request, { params, user }) => {
    try {
        const { id } = params;

        await connectDB();

        const { Offer } = await import('@/models/Offer');
        const { CompanyProfile } = await import('@/models/CompanyProfile');
        const { Application } = await import('@/models/Application');

        // Get company profile
        const companyProfile = await CompanyProfile.findOne({ userId: user.userId });
        if (!companyProfile) {
            return errorResponse('Company profile not found', 404);
        }

        // Find offer and verify ownership
        const offer = await Offer.findById(id);
        if (!offer) {
            return errorResponse('Offer not found', 404);
        }

        if (offer.companyId.toString() !== companyProfile._id.toString()) {
            return errorResponse('Unauthorized to delete this offer', 403);
        }

        // Check if there are applications
        const applicationCount = await Application.countDocuments({ offerId: id });
        if (applicationCount > 0) {
            return errorResponse('Cannot delete offer with existing applications. Archive it instead.', 400);
        }

        // Delete offer
        await Offer.findByIdAndDelete(id);

        return successResponse({ message: 'Offer deleted successfully' });
    } catch (error) {
        console.error('Delete offer error:', error);
        return errorResponse('Failed to delete offer', 500);
    }
});
