/**
 * Dashboard API Route
 * 
 * GET /api/dashboard
 * Returns dashboard data based on user role
 */

import { withApiAuth } from '@/middleware/withApiAuth';
import { successResponse, errorResponse } from '@/lib/api-response';
import { connectDB } from '@/lib/db';
import { UserRole } from '@/types';

export const GET = withApiAuth(async (request, { user }) => {
    try {
        await connectDB();

        if (user.role === UserRole.STUDENT) {
            // Import models
            const { Application } = await import('@/models/Application');
            const { StudentProfile } = await import('@/models/StudentProfile');
            const { Offer } = await import('@/models/Offer');

            // Get student profile
            const studentProfile = await StudentProfile.findOne({ userId: user.userId })
                .populate('currentEstablishmentId')
                .populate('currentDomainId')
                .populate('currentSpecialtyId');

            if (!studentProfile) {
                return errorResponse('Student profile not found', 404);
            }

            // Fetch applications with populated offer and company data
            const applications = await Application.find({ studentId: studentProfile._id })
                .populate({
                    path: 'offerId',
                    populate: { path: 'companyId' }
                })
                .sort({ createdAt: -1 });

            // Calculate stats
            const stats = {
                totalApplications: applications.length,
                pendingApplications: applications.filter(a =>
                    a.status === 'RECEIVED' || a.status === 'UNDER_REVIEW'
                ).length,
                acceptedApplications: applications.filter(a => a.status === 'ACCEPTED').length,
                rejectedApplications: applications.filter(a => a.status === 'REJECTED').length,
            };

            // Get recent applications (last 5)
            const recentApplications = applications.slice(0, 5).map(app => {
                const offer = app.offerId as any;
                return {
                    id: app._id.toString(),
                    offerTitle: offer?.title || 'Offre supprimée',
                    companyName: offer?.companyId?.companyName || 'Entreprise',
                    status: app.status,
                    appliedAt: app.createdAt,
                };
            });

            // MATCHING ALGORITHM: Find recommended offers
            // Criteria:
            // 1. Match student's specialty
            // 2. Respect establishment targeting
            // 3. Published offers only
            // 4. Not already applied to
            const appliedOfferIds = applications.map(app => app.offerId?._id?.toString()).filter(Boolean);

            const matchQuery: any = {
                status: 'PUBLISHED',
                _id: { $nin: appliedOfferIds }, // Exclude already applied offers
            };

            // Match by specialty
            if (studentProfile.currentSpecialtyId) {
                matchQuery.requiredSpecialtyIds = studentProfile.currentSpecialtyId;
            }

            // Establishment targeting logic
            // Show offers that are either:
            // 1. Not targeted (isTargeted = false OR targetEstablishmentIds is empty)
            // 2. Targeted to the student's establishment
            matchQuery.$or = [
                { isTargeted: false },
                { targetEstablishmentIds: { $size: 0 } },
                { targetEstablishmentIds: studentProfile.currentEstablishmentId },
            ];

            const recommendedOffers = await Offer.find(matchQuery)
                .populate('companyId')
                .sort({ createdAt: -1 })
                .limit(10);

            const recommendedOffersData = recommendedOffers.map(offer => {
                const company = offer.companyId as any;
                return {
                    id: offer._id.toString(),
                    title: offer.title,
                    company: company?.companyName || 'Entreprise',
                    type: offer.type,
                    location: `${offer.city}, ${offer.wilaya}`,
                };
            });

            return successResponse({
                stats,
                recentApplications,
                recommendedOffers: recommendedOffersData,
            });
        } else if (user.role === UserRole.COMPANY) {
            // TODO: Fetch company dashboard data
            // const [offers, applications, profile] = await Promise.all([
            //   Offer.find({ companyId: user.userId })
            //     .sort({ createdAt: -1 })
            //     .limit(10),
            //   Application.find({ offerId: { $in: offerIds } })
            //     .populate('student')
            //     .sort({ createdAt: -1 })
            //     .limit(20),
            //   CompanyProfile.findOne({ userId: user.userId }),
            // ]);

            // PLACEHOLDER: Mock company dashboard data
            const mockData = {
                stats: {
                    totalOffers: 8,
                    activeOffers: 5,
                    totalApplications: 45,
                    newApplications: 12,
                },
                recentOffers: [
                    {
                        id: '1',
                        title: 'Stage en Développement Web',
                        type: 'INTERNSHIP',
                        status: 'PUBLISHED',
                        applicationCount: 12,
                        viewCount: 45,
                        createdAt: new Date(),
                    },
                ],
                recentApplications: [
                    {
                        id: '1',
                        studentName: 'Ahmed Benali',
                        offerTitle: 'Stage en Développement Web',
                        status: 'RECEIVED',
                        appliedAt: new Date(),
                    },
                ],
            };

            return successResponse(mockData);
        }

        return errorResponse('Invalid user role', 400);
    } catch (error) {
        console.error('Dashboard error:', error);
        return errorResponse('Failed to fetch dashboard data', 500);
    }
});
