/**
 * Get Specialties API Route
 * 
 * GET /api/data/specialties?domainId=xxx
 * Returns list of specialties, optionally filtered by domain
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { successResponse, errorResponse } from '@/lib/api-response';
import { Specialty } from '@/models/Specialty';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const searchParams = request.nextUrl.searchParams;
        const domainId = searchParams.get('domainId');

        const query = domainId ? { domainId } : {};
        const specialties = await Specialty.find(query).populate('domainId').sort({ name: 1 });

        return successResponse({
            specialties,
            total: specialties.length,
        });
    } catch (error) {
        console.error('Get specialties error:', error);
        return errorResponse('Failed to fetch specialties', 500);
    }
}
