'use client';

/**
 * Admin Companies Management Page
 * 
 * Page for managing and validating companies.
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Company {
    id: string;
    name: string;
    email: string;
    sector: string;
    wilaya: string;
    status: 'PENDING' | 'VALIDATED' | 'REJECTED';
    createdAt: string;
}

export default function AdminCompaniesPage() {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'VALIDATED' | 'REJECTED'>('ALL');

    useEffect(() => {
        fetchCompanies();
    }, []);

    const fetchCompanies = async () => {
        try {
            // TODO: Replace with actual API call
            setCompanies([
                {
                    id: '1',
                    name: 'Tech Solutions Algeria',
                    email: 'contact@techsolutions.dz',
                    sector: 'Informatique',
                    wilaya: 'Alger',
                    status: 'PENDING',
                    createdAt: '2024-01-20'
                },
                {
                    id: '2',
                    name: 'Digital Innovation',
                    email: 'info@digitalinnovation.dz',
                    sector: 'Marketing Digital',
                    wilaya: 'Oran',
                    status: 'VALIDATED',
                    createdAt: '2024-01-15'
                }
            ]);
        } catch (error) {
            console.error('Failed to fetch companies:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleValidate = async (companyId: string) => {
        // TODO: Implement validation logic
        console.log('Validate company:', companyId);
    };

    const handleReject = async (companyId: string) => {
        // TODO: Implement rejection logic
        console.log('Reject company:', companyId);
    };

    const filteredCompanies = filter === 'ALL'
        ? companies
        : companies.filter(company => company.status === filter);

    const pendingCount = companies.filter(c => c.status === 'PENDING').length;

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
                            <Link href="/dashboard/admin/users" className="flex items-center px-4 py-3 text-[#595959] hover:bg-gray-50 hover:text-[#2d2d2d] font-medium rounded-lg transition-colors">
                                Utilisateurs
                            </Link>
                            <a href="#" className="flex items-center px-4 py-3 bg-[#f2f7ff] text-[#2557a7] font-bold rounded-lg">
                                Entreprises
                                {pendingCount > 0 && (
                                    <span className="ml-auto bg-[#d93025] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                        {pendingCount}
                                    </span>
                                )}
                            </a>
                            <Link href="/dashboard/admin/offers" className="flex items-center px-4 py-3 text-[#595959] hover:bg-gray-50 hover:text-[#2d2d2d] font-medium rounded-lg transition-colors">
                                Offres
                            </Link>
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1 p-8">
                    <header className="mb-8">
                        <h1 className="text-2xl font-bold text-[#2d2d2d]">Gestion des entreprises</h1>
                        <p className="text-[#595959] mt-1">Validez et gérez les entreprises inscrites</p>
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
                                Toutes ({companies.length})
                            </button>
                            <button
                                onClick={() => setFilter('PENDING')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'PENDING'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                En attente ({companies.filter(c => c.status === 'PENDING').length})
                            </button>
                            <button
                                onClick={() => setFilter('VALIDATED')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'VALIDATED'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                Validées ({companies.filter(c => c.status === 'VALIDATED').length})
                            </button>
                            <button
                                onClick={() => setFilter('REJECTED')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'REJECTED'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                Rejetées ({companies.filter(c => c.status === 'REJECTED').length})
                            </button>
                        </div>
                    </div>

                    {/* Companies Table */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-[#f3f2f1] border-b border-[#d4d2d0]">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Entreprise</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Secteur</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Wilaya</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Statut</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e4e2e0]">
                                {filteredCompanies.map((company) => (
                                    <tr key={company.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm font-bold text-[#2d2d2d]">{company.name}</td>
                                        <td className="px-6 py-4 text-sm text-[#595959]">{company.email}</td>
                                        <td className="px-6 py-4 text-sm text-[#595959]">{company.sector}</td>
                                        <td className="px-6 py-4 text-sm text-[#595959]">{company.wilaya}</td>
                                        <td className="px-6 py-4 text-sm text-[#595959]">
                                            {new Date(company.createdAt).toLocaleDateString('fr-FR')}
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${company.status === 'PENDING' ? 'bg-[#fef7e0] text-[#b06000]' :
                                                    company.status === 'VALIDATED' ? 'bg-[#e6f4ea] text-[#137333]' :
                                                        'bg-[#fce8e6] text-[#c5221f]'
                                                }`}>
                                                {company.status === 'PENDING' ? 'En attente' :
                                                    company.status === 'VALIDATED' ? 'Validée' : 'Rejetée'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <div className="flex gap-2">
                                                {company.status === 'PENDING' && (
                                                    <>
                                                        <button
                                                            onClick={() => handleValidate(company.id)}
                                                            className="text-[#137333] hover:underline font-bold"
                                                        >
                                                            Valider
                                                        </button>
                                                        <button
                                                            onClick={() => handleReject(company.id)}
                                                            className="text-[#c5221f] hover:underline font-bold"
                                                        >
                                                            Rejeter
                                                        </button>
                                                    </>
                                                )}
                                                <button className="text-[#2557a7] hover:underline font-bold">
                                                    Détails
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredCompanies.length === 0 && (
                            <div className="text-center py-12 text-[#595959]">
                                Aucune entreprise trouvée
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
