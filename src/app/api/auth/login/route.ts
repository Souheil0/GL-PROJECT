/**
 * Login API Route
 * 
 * POST /api/auth/login
 * Authenticates a user and returns JWT token in cookie
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { validateData, loginSchema } from '@/lib/validation';
import { generateToken, setAuthCookie, comparePassword } from '@/lib/auth';
import { successResponse, errorResponse, validationErrorResponse } from '@/lib/api-response';

export async function POST(request: NextRequest) {
    try {
        // Parse request body
        const body = await request.json();

        // Validate input
        const validation = validateData(loginSchema, body);
        if (!validation.success) {
            return validationErrorResponse(validation.errors);
        }

        const { email, password } = validation.data;

        // Connect to database
        await connectDB();

        // Import User model
        const { User } = await import('@/models/User');

        // Find user in database including password field
        const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
        if (!user) {
            return errorResponse('Invalid credentials', 401);
        }

        // Verify password
        const isPasswordValid = await comparePassword(password, user.password || '');
        if (!isPasswordValid) {
            return errorResponse('Invalid credentials', 401);
        }

        // Get user ID as string
        const userId = user._id.toString();

        // Generate JWT token
        const token = generateToken({
            userId: userId,
            email: user.email,
            role: user.role,
        });

        // Set token in HTTP-only cookie
        await setAuthCookie(token);

        // Convert to plain object without password for response
        const userObject = user.toJSON();

        // Return user data (without password)
        return successResponse({
            user: userObject,
            tokens: {
                accessToken: token,
            },
        });
    } catch (error) {
        console.error('Login error:', error);
        return errorResponse('Login failed', 500);
    }
}
