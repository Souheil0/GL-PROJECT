/**
 * Logout API Route
 * 
 * POST /api/auth/logout
 * Clear authentication cookie
 */

import { clearAuthCookie } from '@/lib/auth';
import { successResponse } from '@/lib/api-response';

export async function POST() {
    try {
        // Clear authentication cookie
        await clearAuthCookie();

        return successResponse({ message: 'Logged out successfully' });
    } catch (error) {
        console.error('Logout error:', error);
        return successResponse({ message: 'Logged out' });
    }
}
