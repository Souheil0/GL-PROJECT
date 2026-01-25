/**
 * Get Competencies API Route
 * 
 * GET /api/data/competencies?search=xxx&category=TECHNICAL
 * Returns list of competencies with search and filtering
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { successResponse, errorResponse } from '@/lib/api-response';
import { Competency } from '@/models/Competency';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const searchParams = request.nextUrl.searchParams;
        const search = searchParams.get('search');
        const category = searchParams.get('category');

        let query: any = {};

        if (category) {
            query.category = category;
        }

        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        const competencies = await Competency.find(query).sort({ name: 1 }).limit(100);

        return successResponse({
            competencies,
            total: competencies.length,
        });
    } catch (error) {
        console.error('Get competencies error:', error);
        return errorResponse('Failed to fetch competencies', 500);
    }
}
