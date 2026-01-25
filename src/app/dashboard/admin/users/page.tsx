'use client';

/**
 * Admin Users Management Page
 * 
 * Page for managing all users (students, companies, admins).
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface User {
    id: string;
    email: string;
    role: 'STUDENT' | 'COMPANY' | 'ADMIN';
    name: string;
    createdAt: string;
    status: 'ACTIVE' | 'SUSPENDED';
}

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState<'ALL' | 'STUDENT' | 'COMPANY' | 'ADMIN'>('ALL');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            // TODO: Replace with actual API call
            setUsers([
                {
                    id: '1',
                    email: 'student@example.com',
                    role: 'STUDENT',
                    name: 'Ahmed Benali',
                    createdAt: '2024-01-15',
                    status: 'ACTIVE'
                },
                {
                    id: '2',
                    email: 'company@example.com',
                    role: 'COMPANY',
                    name: 'Tech Solutions',
                    createdAt: '2024-01-10',
                    status: 'ACTIVE'
                }
            ]);
        } catch (error) {
            console.error('Failed to fetch users:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredUsers = filter === 'ALL'
        ? users
        : users.filter(user => user.role === filter);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f3f2f1]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2557a7]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f3f2f1]">
            <div className="flex">
                {/* Sidebar */}
                <aside className="w-64 bg-white border-r border-[#d4d2d0] min-h-screen">
                    <div className="p-6">
                        <h2 className="text-lg font-bold text-[#2d2d2d] mb-6">Administration</h2>
                        <nav className="space-y-2">
                            <Link href="/dashboard/admin" className="flex items-center px-4 py-3 text-[#595959] hover:bg-gray-50 hover:text-[#2d2d2d] font-medium rounded-lg transition-colors">
                                Tableau de bord
                            </Link>
                            <a href="#" className="flex items-center px-4 py-3 bg-[#f2f7ff] text-[#2557a7] font-bold rounded-lg">
                                Utilisateurs
                            </a>
                            <Link href="/dashboard/admin/companies" className="flex items-center px-4 py-3 text-[#595959] hover:bg-gray-50 hover:text-[#2d2d2d] font-medium rounded-lg transition-colors">
                                Entreprises
                            </Link>
                            <Link href="/dashboard/admin/offers" className="flex items-center px-4 py-3 text-[#595959] hover:bg-gray-50 hover:text-[#2d2d2d] font-medium rounded-lg transition-colors">
                                Offres
                            </Link>
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1 p-8">
                    <header className="mb-8">
                        <h1 className="text-2xl font-bold text-[#2d2d2d]">Gestion des utilisateurs</h1>
                        <p className="text-[#595959] mt-1">Gérez tous les utilisateurs de la plateforme</p>
                    </header>

                    {/* Filters */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-4 mb-6">
                        <div className="flex gap-2">
                            <button
                                onClick={() => setFilter('ALL')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'ALL'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                Tous ({users.length})
                            </button>
                            <button
                                onClick={() => setFilter('STUDENT')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'STUDENT'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                Étudiants ({users.filter(u => u.role === 'STUDENT').length})
                            </button>
                            <button
                                onClick={() => setFilter('COMPANY')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'COMPANY'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                Entreprises ({users.filter(u => u.role === 'COMPANY').length})
                            </button>
                            <button
                                onClick={() => setFilter('ADMIN')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'ADMIN'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                Admins ({users.filter(u => u.role === 'ADMIN').length})
                            </button>
                        </div>
                    </div>

                    {/* Users Table */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-[#f3f2f1] border-b border-[#d4d2d0]">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Nom</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Rôle</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Date d'inscription</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Statut</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e4e2e0]">
                                {filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm font-bold text-[#2d2d2d]">{user.name}</td>
                                        <td className="px-6 py-4 text-sm text-[#595959]">{user.email}</td>
                                        <td className="px-6 py-4 text-sm">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${user.role === 'STUDENT' ? 'bg-[#f2f7ff] text-[#2557a7]' :
                                                    user.role === 'COMPANY' ? 'bg-[#e6f4ea] text-[#137333]' :
                                                        'bg-[#fce8e6] text-[#c5221f]'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-[#595959]">
                                            {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${user.status === 'ACTIVE' ? 'bg-[#e6f4ea] text-[#137333]' : 'bg-[#fce8e6] text-[#c5221f]'
                                                }`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <button className="text-[#2557a7] hover:underline font-bold">
                                                Voir détails
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredUsers.length === 0 && (
                            <div className="text-center py-12 text-[#595959]">
                                Aucun utilisateur trouvé
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
