/**
 * API Response Helpers
 * 
 * Standardized response formatting for API routes.
 */

import { NextResponse } from 'next/server';
import { IApiResponse } from '@/types';

/**
 * Create a success response
 * 
 * @param data - Response data
 * @param status - HTTP status code (default: 200)
 * @returns NextResponse with formatted data
 * 
 * @example
 * ```typescript
 * return successResponse({ user: userData });
 * ```
 */
export function successResponse<T>(
    data: T,
    status: number = 200
): NextResponse<IApiResponse<T>> {
    return NextResponse.json(
        {
            success: true,
            data,
        },
        { status }
    );
}

/**
 * Create an error response
 * 
 * @param message - Error message
 * @param status - HTTP status code (default: 400)
 * @param code - Optional error code
 * @param details - Optional error details
 * @returns NextResponse with error
 * 
 * @example
 * ```typescript
 * return errorResponse('User not found', 404, 'USER_NOT_FOUND');
 * ```
 */
export function errorResponse(
    message: string,
    status: number = 400,
    code?: string,
    details?: any
): NextResponse<IApiResponse> {
    return NextResponse.json(
        {
            success: false,
            error: {
                message,
                code,
                details,
            },
        },
        { status }
    );
}

/**
 * Create a paginated response
 * 
 * @param data - Array of items
 * @param page - Current page number
 * @param limit - Items per page
 * @param total - Total number of items
 * @returns NextResponse with paginated data
 * 
 * @example
 * ```typescript
 * return paginatedResponse(offers, 1, 10, 45);
 * ```
 */
export function paginatedResponse<T>(
    data: T[],
    page: number,
    limit: number,
    total: number
): NextResponse<IApiResponse<T[]>> {
    return NextResponse.json({
        success: true,
        data,
        meta: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    });
}

/**
 * Create a validation error response
 * 
 * @param errors - Validation errors object
 * @returns NextResponse with validation errors
 * 
 * @example
 * ```typescript
 * return validationErrorResponse({
 *   email: ['Invalid email format'],
 *   password: ['Password too short']
 * });
 * ```
 */
export function validationErrorResponse(
    errors: Record<string, string[]>
): NextResponse<IApiResponse> {
    return NextResponse.json(
        {
            success: false,
            error: {
                message: 'Validation failed',
                code: 'VALIDATION_ERROR',
                details: errors,
            },
        },
        { status: 400 }
    );
}

/**
 * Create an unauthorized response
 * 
 * @param message - Error message (default: 'Unauthorized')
 * @returns NextResponse with 401 status
 */
export function unauthorizedResponse(
    message: string = 'Unauthorized'
): NextResponse<IApiResponse> {
    return errorResponse(message, 401, 'UNAUTHORIZED');
}

/**
 * Create a forbidden response
 * 
 * @param message - Error message (default: 'Forbidden')
 * @returns NextResponse with 403 status
 */
export function forbiddenResponse(
    message: string = 'Forbidden'
): NextResponse<IApiResponse> {
    return errorResponse(message, 403, 'FORBIDDEN');
}

/**
 * Create a not found response
 * 
 * @param resource - Resource name (default: 'Resource')
 * @returns NextResponse with 404 status
 */
export function notFoundResponse(
    resource: string = 'Resource'
): NextResponse<IApiResponse> {
    return errorResponse(`${resource} not found`, 404, 'NOT_FOUND');
}
