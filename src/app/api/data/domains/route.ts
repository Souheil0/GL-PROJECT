/**
 * Get Domains API Route
 * 
 * GET /api/data/domains
 * Returns list of all academic domains
 */

import { connectDB } from '@/lib/db';
import { successResponse, errorResponse } from '@/lib/api-response';
import { Domain } from '@/models/Domain';

export async function GET() {
    try {
        await connectDB();

        const domains = await Domain.find({}).sort({ name: 1 });

        return successResponse({
            domains,
            total: domains.length,
        });
    } catch (error) {
        console.error('Get domains error:', error);
        return errorResponse('Failed to fetch domains', 500);
    }
}
