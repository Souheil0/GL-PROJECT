/**
 * Get Establishments API Route
 * 
 * GET /api/data/establishments
 * Returns list of all Algerian universities and schools
 */

import { connectDB } from '@/lib/db';
import { successResponse, errorResponse } from '@/lib/api-response';
import { Establishment } from '@/models/Establishment';

export async function GET() {
    try {
        await connectDB();

        const establishments = await Establishment.find({}).sort({ wilaya: 1, name: 1 });

        return successResponse({
            establishments,
            total: establishments.length,
        });
    } catch (error) {
        console.error('Get establishments error:', error);
        return errorResponse('Failed to fetch establishments', 500);
    }
}
