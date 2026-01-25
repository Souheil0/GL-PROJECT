/**
 * Admin Dashboard API Route
 * 
 * GET /api/dashboard/admin
 * Returns admin-specific dashboard data
 */

import { withApiRole } from '@/middleware/withApiAuth';
import { successResponse, errorResponse } from '@/lib/api-response';
import { connectDB } from '@/lib/db';
import { UserRole } from '@/types';
import { User } from '@/models/User';
import { Offer } from '@/models/Offer';
import { CompanyProfile } from '@/models/CompanyProfile';

export const GET = withApiRole([UserRole.ADMIN], async (request, { user }) => {
    try {
        await connectDB();

        const [
            totalStudents,
            totalCompanies,
            totalOffers,
            activeOffers,
            pendingCompanies,
            realTotalUsers
        ] = await Promise.all([
            User.countDocuments({ role: UserRole.STUDENT }),
            User.countDocuments({ role: UserRole.COMPANY }),
            Offer.countDocuments(),
            Offer.countDocuments({ status: 'PUBLISHED' }),
            CompanyProfile.find({ isVerified: false }).limit(5).sort({ createdAt: -1 }),
            User.countDocuments()
        ]);

        // Pending validations formatting
        const formattedPendingValidations = pendingCompanies.map(company => ({
            id: company._id.toString(),
            companyName: company.name,
            sector: company.sector,
            registeredAt: company.createdAt,
        }));

        // Recent activity - derived from latest users and offers
        const [latestUsers, latestOffers] = await Promise.all([
            User.find().sort({ createdAt: -1 }).limit(5),
            Offer.find().sort({ createdAt: -1 }).limit(5)
        ]);

        const recentActivity = [
            ...latestUsers.map(u => ({
                id: u._id.toString(),
                type: 'NEW_USER',
                description: `Nouvel utilisateur: ${u.email}`,
                date: u.createdAt,
            })),
            ...latestOffers.map(o => ({
                id: o._id.toString(),
                type: 'NEW_OFFER',
                description: `Nouvelle offre: ${o.title}`,
                date: o.createdAt,
            }))
        ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

        const data = {
            stats: {
                totalUsers: realTotalUsers,
                totalStudents,
                totalCompanies,
                totalOffers,
                activeOffers,
            },
            pendingValidations: formattedPendingValidations,
            recentActivity,
        };

        return successResponse(data);
    } catch (error) {
        console.error('Admin dashboard error:', error);
        return errorResponse('Failed to fetch admin data', 500);
    }
});
