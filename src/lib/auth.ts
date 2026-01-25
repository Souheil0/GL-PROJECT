/**
 * JWT Authentication Utility
 * 
 * Handles JWT token generation, verification, and cookie management.
 * Prepared for full authentication implementation.
 */

import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { UserRole } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/**
 * JWT Payload structure
 */
export interface IJWTPayload {
    userId: string;
    email: string;
    role: UserRole;
}

/**
 * Generate JWT access token
 * 
 * @param payload - User data to encode in token
 * @returns JWT token string
 * 
 * @example
 * ```typescript
 * const token = generateToken({
 *   userId: user.id,
 *   email: user.email,
 *   role: user.role
 * });
 * ```
 */
export function generateToken(payload: IJWTPayload): string {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
    } as jwt.SignOptions);
}

/**
 * Verify and decode JWT token
 * 
 * @param token - JWT token to verify
 * @returns Decoded payload or null if invalid
 * 
 * @example
 * ```typescript
 * const payload = verifyToken(token);
 * if (payload) {
 *   console.log('User ID:', payload.userId);
 * }
 * ```
 */
export function verifyToken(token: string): IJWTPayload | null {
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as IJWTPayload;
        return decoded;
    } catch (error) {
        console.error('Token verification failed:', error);
        return null;
    }
}

/**
 * Set authentication token in HTTP-only cookie
 * 
 * @param token - JWT token to store
 * 
 * @example
 * ```typescript
 * const token = generateToken(payload);
 * await setAuthCookie(token);
 * ```
 */
export async function setAuthCookie(token: string): Promise<void> {
    const cookieStore = await cookies();

    cookieStore.set('auth-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });
}

/**
 * Get authentication token from cookie
 * 
 * @returns JWT token or null if not found
 * 
 * @example
 * ```typescript
 * const token = await getAuthCookie();
 * if (token) {
 *   const payload = verifyToken(token);
 * }
 * ```
 */
export async function getAuthCookie(): Promise<string | null> {
    const cookieStore = await cookies();
    const cookie = cookieStore.get('auth-token');
    return cookie?.value || null;
}

/**
 * Remove authentication cookie (logout)
 * 
 * @example
 * ```typescript
 * await clearAuthCookie();
 * ```
 */
export async function clearAuthCookie(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete('auth-token');
}

/**
 * Get current authenticated user from cookie
 * 
 * @returns User payload or null if not authenticated
 * 
 * @example
 * ```typescript
 * const user = await getCurrentUser();
 * if (!user) {
 *   return Response.json({ error: 'Unauthorized' }, { status: 401 });
 * }
 * ```
 */
export async function getCurrentUser(): Promise<IJWTPayload | null> {
    const token = await getAuthCookie();
    if (!token) return null;

    return verifyToken(token);
}

/**
 * Hash password using bcrypt
 * 
 * @param password - Plain text password
 * @returns Hashed password
 * 
 * @example
 * ```typescript
 * const hashedPassword = await hashPassword('mypassword123');
 * // Store hashedPassword in database
 * ```
 */
export async function hashPassword(password: string): Promise<string> {
    const bcrypt = await import('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
}

/**
 * Compare password with hash
 * 
 * @param password - Plain text password
 * @param hash - Hashed password
 * @returns True if passwords match
 * 
 * @example
 * ```typescript
 * const isValid = await comparePassword('mypassword123', user.password);
 * if (isValid) {
 *   // Password is correct
 * }
 * ```
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
    const bcrypt = await import('bcryptjs');
    return bcrypt.compare(password, hash);
}
