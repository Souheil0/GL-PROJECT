/**
 * Company Registration API Route
 * 
 * POST /api/auth/register/company
 * Register a new company account
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { validateData, registerCompanySchema } from '@/lib/validation';
import { generateToken, setAuthCookie, hashPassword } from '@/lib/auth';
import { successResponse, errorResponse, validationErrorResponse } from '@/lib/api-response';
import { UserRole } from '@/types';
import mongoose from 'mongoose';
import { User } from '@/models/User';
import { CompanyProfile } from '@/models/CompanyProfile';

export async function POST(request: NextRequest) {
    try {
        // Parse request body
        const body = await request.json();

        // Validate input
        const validation = validateData(registerCompanySchema, body);
        if (!validation.success) {
            return validationErrorResponse(validation.errors);
        }

        const data = validation.data;

        // Connect to database
        const mongooseInstance = await connectDB();

        // Check if user already exists
        const existingUser = await User.findOne({ email: data.email });
        if (existingUser) {
            return errorResponse('Email already registered', 400, 'EMAIL_EXISTS');
        }

        // Hash password
        const hashedPassword = await hashPassword(data.password);

        // Create user and company profile in transaction
        const session = await mongooseInstance.startSession();
        session.startTransaction();

        let user;
        let companyProfile;

        try {
            [user] = await User.create([{
                email: data.email,
                password: hashedPassword,
                role: UserRole.COMPANY,
            }], { session });

            [companyProfile] = await CompanyProfile.create([{
                userId: user._id,
                name: data.companyName,
                sector: data.sector,
                phone: data.phone,
                city: data.city,
                wilaya: data.wilaya,
                isVerified: false,
            }], { session });

            await session.commitTransaction();
        } catch (error) {
            await session.abortTransaction();
            throw error;
        } finally {
            session.endSession();
        }

        // Generate JWT token
        const token = generateToken({
            userId: user._id.toString(),
            email: user.email,
            role: user.role as UserRole,
        });

        // Set token in HTTP-only cookie
        await setAuthCookie(token);

        // Return user data
        return successResponse(
            {
                user: user.toJSON(),
                tokens: {
                    accessToken: token,
                },
            },
            201
        );
    } catch (error) {
        console.error('Company registration error:', error);
        return errorResponse('Registration failed', 500);
    }
}
