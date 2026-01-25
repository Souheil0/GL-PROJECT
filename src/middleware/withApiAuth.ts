/**
 * API Route Protection Middleware
 * 
 * Middleware functions to protect API routes with authentication and authorization.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, IJWTPayload } from '@/lib/auth';
import { UserRole } from '@/types';
import { unauthorizedResponse, forbiddenResponse } from '@/lib/api-response';

/**
 * API Route Handler with authentication
 */
export type AuthenticatedHandler = (
    request: NextRequest,
    context: { params: any; user: IJWTPayload }
) => Promise<NextResponse>;

/**
 * Protect an API route with authentication
 * 
 * @param handler - API route handler function
 * @returns Protected handler
 * 
 * @example
 * ```typescript
 * export const GET = withApiAuth(async (request, { user }) => {
 *   // user is guaranteed to be authenticated
 *   return successResponse({ userId: user.userId });
 * });
 * ```
 */
export function withApiAuth(handler: AuthenticatedHandler) {
    return async (request: NextRequest, context: { params: any }) => {
        // Get current user from JWT cookie
        const user = await getCurrentUser();

        if (!user) {
            return unauthorizedResponse('Authentication required');
        }

        // Call the handler with user context
        return handler(request, { ...context, user });
    };
}

/**
 * Protect an API route with role-based authorization
 * 
 * @param allowedRoles - Array of allowed user roles
 * @param handler - API route handler function
 * @returns Protected handler
 * 
 * @example
 * ```typescript
 * // Only allow companies to access this endpoint
 * export const POST = withApiRole([UserRole.COMPANY], async (request, { user }) => {
 *   // Create offer logic here
 *   return successResponse({ offerId: '123' });
 * });
 * ```
 */
export function withApiRole(allowedRoles: UserRole[], handler: AuthenticatedHandler) {
    return withApiAuth(async (request, context) => {
        const { user } = context;

        // Check if user has required role
        if (!allowedRoles.includes(user.role)) {
            return forbiddenResponse('Insufficient permissions');
        }

        // Call the handler
        return handler(request, context);
    });
}

/**
 * Protect an API route for students only
 * 
 * @example
 * ```typescript
 * export const POST = withStudentRole(async (request, { user }) => {
 *   // Apply to offer logic
 *   return successResponse({ applicationId: '123' });
 * });
 * ```
 */
export function withStudentRole(handler: AuthenticatedHandler) {
    return withApiRole([UserRole.STUDENT], handler);
}

/**
 * Protect an API route for companies only
 * 
 * @example
 * ```typescript
 * export const POST = withCompanyRole(async (request, { user }) => {
 *   // Create offer logic
 *   return successResponse({ offerId: '123' });
 * });
 * ```
 */
export function withCompanyRole(handler: AuthenticatedHandler) {
    return withApiRole([UserRole.COMPANY], handler);
}

/**
 * Resource ownership verification helper
 * 
 * Verify that the authenticated user owns a specific resource.
 * Useful for update/delete operations.
 * 
 * @param user - Authenticated user
 * @param resourceOwnerId - ID of the resource owner
 * @returns True if user owns the resource
 * 
 * @example
 * ```typescript
 * export const DELETE = withApiAuth(async (request, { user, params }) => {
 *   const offer = await getOfferById(params.id);
 *   
 *   if (!verifyOwnership(user, offer.companyId)) {
 *     return forbiddenResponse('You can only delete your own offers');
 *   }
 *   
 *   await deleteOffer(params.id);
 *   return successResponse({ message: 'Offer deleted' });
 * });
 * ```
 */
export function verifyOwnership(user: IJWTPayload, resourceOwnerId: string): boolean {
    return user.userId === resourceOwnerId;
}

/**
 * Verify company ownership of an offer
 * 
 * @param user - Authenticated user
 * @param offer - Offer object with companyId
 * @returns True if user's company owns the offer
 */
export function verifyOfferOwnership(user: IJWTPayload, offer: { companyId: string }): boolean {
    if (user.role !== UserRole.COMPANY) {
        return false;
    }
    return user.userId === offer.companyId;
}

/**
 * Verify student ownership of a profile/application
 * 
 * @param user - Authenticated user
 * @param resource - Resource with studentId
 * @returns True if user is the student
 */
export function verifyStudentOwnership(user: IJWTPayload, resource: { studentId: string }): boolean {
    if (user.role !== UserRole.STUDENT) {
        return false;
    }
    return user.userId === resource.studentId;
}
