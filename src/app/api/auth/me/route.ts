/**
 * Get Current User API Route
 * 
 * GET /api/auth/me
 * Returns the currently authenticated user
 */

import { getCurrentUser } from '@/lib/auth';
import { successResponse, unauthorizedResponse } from '@/lib/api-response';
import { connectDB } from '@/lib/db';

export async function GET() {
    try {
        // Get current user from JWT
        const user = await getCurrentUser();

        if (!user) {
            return unauthorizedResponse();
        }

        // Connect to database
        // await connectDB();

        // TODO: Fetch full user data from database
        // const fullUser = await User.findById(user.userId).select('-password');
        // if (!fullUser) {
        //   return unauthorizedResponse();
        // }

        // PLACEHOLDER: Return user from JWT
        const userData = {
            id: user.userId,
            email: user.email,
            role: user.role,
            isEmailVerified: true,
            twoFactorEnabled: false,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        return successResponse(userData);
    } catch (error) {
        console.error('Get current user error:', error);
        return unauthorizedResponse();
    }
}
