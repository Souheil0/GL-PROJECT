/**
 * Company Validation API Route
 * 
 * PATCH /api/admin/companies/[id]
 * Validate or reject a company
 */

import { NextRequest } from 'next/server';
import { withApiRole } from '@/middleware/withApiAuth';
import { successResponse, errorResponse } from '@/lib/api-response';
import { connectDB } from '@/lib/db';
import { UserRole } from '@/types';
import { CompanyProfile } from '@/models/CompanyProfile';
import mongoose from 'mongoose';

export const PATCH = withApiRole([UserRole.ADMIN], async (request, { params }) => {
    try {
        await connectDB();

        const { id } = await params;
        const body = await request.json();
        const { action } = body; // 'validate' or 'reject'

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return errorResponse('Invalid company ID', 400);
        }

        const company = await CompanyProfile.findById(id);
        if (!company) {
            return errorResponse('Company not found', 404);
        }

        if (action === 'validate') {
            company.isVerified = true;
            await company.save();
            return successResponse({ message: 'Company validated successfully', company });
        } else if (action === 'reject') {
            // You can either delete the company or mark it as rejected
            await CompanyProfile.findByIdAndDelete(id);
            return successResponse({ message: 'Company rejected and deleted' });
        } else {
            return errorResponse('Invalid action. Use "validate" or "reject"', 400);
        }
    } catch (error) {
        console.error('Company validation error:', error);
        return errorResponse('Failed to process company validation', 500);
    }
});
