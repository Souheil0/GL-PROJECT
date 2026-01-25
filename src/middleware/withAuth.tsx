/**
 * Page Protection Middleware
 * 
 * Higher-order component to protect pages that require authentication.
 * Redirects unauthenticated users to login page.
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';

interface WithAuthOptions {
    requiredRole?: UserRole;
    redirectTo?: string;
}

/**
 * Protect a page component with authentication
 * 
 * @param Component - Page component to protect
 * @param options - Protection options (required role, redirect path)
 * @returns Protected component
 * 
 * @example
 * ```typescript
 * // Protect a student dashboard page
 * export default withAuth(StudentDashboard, {
 *   requiredRole: UserRole.STUDENT,
 *   redirectTo: '/login/student'
 * });
 * ```
 */
export function withAuth<P extends object>(
    Component: React.ComponentType<P>,
    options: WithAuthOptions = {}
) {
    return function ProtectedComponent(props: P) {
        const { user, isLoading, isAuthenticated } = useAuth();
        const router = useRouter();
        const { requiredRole, redirectTo = '/login' } = options;

        useEffect(() => {
            // Wait for auth check to complete
            if (isLoading) return;

            // Redirect if not authenticated
            if (!isAuthenticated) {
                router.push(redirectTo);
                return;
            }

            // Check role if required
            if (requiredRole && user?.role !== requiredRole) {
                // Redirect to appropriate dashboard based on actual role
                if (user?.role === UserRole.STUDENT) {
                    router.push('/dashboard/student');
                } else if (user?.role === UserRole.COMPANY) {
                    router.push('/dashboard/company');
                } else if (user?.role === UserRole.ADMIN) {
                    router.push('/dashboard/admin');
                } else {
                    router.push('/');
                }
            }
        }, [isLoading, isAuthenticated, user, router]);

        // Show loading state
        if (isLoading) {
            return (
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading...</p>
                    </div>
                </div>
            );
        }

        // Don't render if not authenticated or wrong role
        if (!isAuthenticated || (requiredRole && user?.role !== requiredRole)) {
            return null;
        }

        // Render protected component
        return <Component {...props} />;
    };
}

/**
 * Protect student-only pages
 * 
 * @example
 * ```typescript
 * export default withStudentAuth(StudentDashboard);
 * ```
 */
export function withStudentAuth<P extends object>(Component: React.ComponentType<P>) {
    return withAuth(Component, {
        requiredRole: UserRole.STUDENT,
        redirectTo: '/login',
    });
}

/**
 * Protect company-only pages
 * 
 * @example
 * ```typescript
 * export default withCompanyAuth(CompanyDashboard);
 * ```
 */
export function withCompanyAuth<P extends object>(Component: React.ComponentType<P>) {
    return withAuth(Component, {
        requiredRole: UserRole.COMPANY,
        redirectTo: '/login',
    });
}

/**
 * Protect admin-only pages
 * 
 * @example
 * ```typescript
 * export default withAdminAuth(AdminDashboard);
 * ```
 */
export function withAdminAuth<P extends object>(Component: React.ComponentType<P>) {
    return withAuth(Component, {
        requiredRole: UserRole.ADMIN,
        redirectTo: '/login',
    });
}
