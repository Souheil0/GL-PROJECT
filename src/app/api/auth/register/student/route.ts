/**
 * Student Registration API Route
 * 
 * POST /api/auth/register/student
 * Register a new student account
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { validateData, registerStudentSchema } from '@/lib/validation';
import { generateToken, setAuthCookie, hashPassword } from '@/lib/auth';
import { successResponse, errorResponse, validationErrorResponse } from '@/lib/api-response';
import { UserRole } from '@/types';
import mongoose from 'mongoose';
import { User } from '@/models/User';
import { StudentProfile } from '@/models/StudentProfile';

export async function POST(request: NextRequest) {
    try {
        // Parse request body
        const body = await request.json();

        // Validate input
        const validation = validateData(registerStudentSchema, body);
        if (!validation.success) {
            return validationErrorResponse(validation.errors);
        }

        const data = validation.data;

        // Connect to database
        await connectDB();

        // Check if user already exists
        const existingUser = await User.findOne({ email: data.email });
        if (existingUser) {
            return errorResponse('Email already registered', 400, 'EMAIL_EXISTS');
        }

        // Hash password
        const hashedPassword = await hashPassword(data.password);

        // Create user and student profile in transaction
        const session = await mongoose.startSession();
        session.startTransaction();

        let user;
        let studentProfile;

        try {
            [user] = await User.create([{
                email: data.email,
                password: hashedPassword,
                role: UserRole.STUDENT,
            }], { session });


            const profileData: any = {
                userId: user._id,
                firstName: data.firstName,
                lastName: data.lastName,
                phone: data.phone,
                currentLevel: data.currentLevel,
            };

            // Only add optional fields if they have values
            if (data.currentEstablishmentId) {
                profileData.currentEstablishmentId = data.currentEstablishmentId;
            }
            if (data.currentDomainId) {
                profileData.currentDomainId = data.currentDomainId;
            }
            if (data.currentSpecialtyId) {
                profileData.currentSpecialtyId = data.currentSpecialtyId;
            }

            [studentProfile] = await StudentProfile.create([profileData], { session });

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
        console.error('Student registration error:', error);
        return errorResponse('Registration failed', 500);
    }
}
