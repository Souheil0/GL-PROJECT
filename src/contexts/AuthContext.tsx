'use client';

/**
 * Authentication Context
 * 
 * Global state management for user authentication.
 * Provides login, logout, and user state across the application.
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { IUser, UserRole } from '@/types';

// ============================================================================
// TYPES
// ============================================================================

interface IAuthContext {
    user: IUser | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    register: (data: any, role: UserRole) => Promise<void>;
    refreshUser: () => Promise<void>;
}

// ============================================================================
// CONTEXT
// ============================================================================

const AuthContext = createContext<IAuthContext | undefined>(undefined);

// ============================================================================
// PROVIDER
// ============================================================================

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<IUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // Check authentication status on mount
    useEffect(() => {
        checkAuth();
    }, []);

    /**
     * Check if user is authenticated
     * Fetches current user from API
     */
    const checkAuth = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/auth/me');

            if (response.ok) {
                const data = await response.json();
                setUser(data.data);
            } else {
                setUser(null);
            }
        } catch (error) {
            console.error('Auth check failed:', error);
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Login user
     * 
     * @param email - User email
     * @param password - User password
     * 
     * @example
     * ```typescript
     * const { login } = useAuth();
     * await login('user@example.com', 'password123');
     * ```
     */
    const login = async (email: string, password: string) => {
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error?.message || 'Login failed');
            }

            const data = await response.json();
            setUser(data.data.user);

            // Redirect based on role
            if (data.data.user.role === UserRole.STUDENT) {
                router.push('/dashboard/student');
            } else if (data.data.user.role === UserRole.COMPANY) {
                router.push('/dashboard/company');
            } else if (data.data.user.role === UserRole.ADMIN) {
                router.push('/dashboard/admin');
            }
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    };

    /**
     * Register new user
     * 
     * @param data - Registration data
     * @param role - User role (STUDENT or COMPANY)
     * 
     * @example
     * ```typescript
     * const { register } = useAuth();
     * await register(formData, UserRole.STUDENT);
     * ```
     */
    const register = async (data: any, role: UserRole) => {
        try {
            const endpoint = role === UserRole.STUDENT
                ? '/api/auth/register/student'
                : '/api/auth/register/company';

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error?.message || 'Registration failed');
            }

            const result = await response.json();
            setUser(result.data.user);

            // Redirect to appropriate dashboard
            if (role === UserRole.STUDENT) {
                router.push('/dashboard/student');
            } else {
                router.push('/dashboard/company');
            }
        } catch (error) {
            console.error('Registration error:', error);
            throw error;
        }
    };

    /**
     * Logout user
     * 
     * @example
     * ```typescript
     * const { logout } = useAuth();
     * await logout();
     * ```
     */
    const logout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            setUser(null);
            router.push('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    /**
     * Refresh user data
     * Useful after profile updates
     */
    const refreshUser = async () => {
        await checkAuth();
    };

    const value: IAuthContext = {
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        refreshUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ============================================================================
// HOOK
// ============================================================================

/**
 * useAuth Hook
 * 
 * Access authentication state and methods
 * 
 * @returns Authentication context
 * 
 * @example
 * ```typescript
 * function MyComponent() {
 *   const { user, isAuthenticated, login, logout } = useAuth();
 *   
 *   if (!isAuthenticated) {
 *     return <LoginForm onSubmit={login} />;
 *   }
 *   
 *   return <div>Welcome, {user.email}!</div>;
 * }
 * ```
 */
export function useAuth(): IAuthContext {
    const context = useContext(AuthContext);

    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}
