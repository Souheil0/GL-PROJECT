'use client';

/**
 * Admin Offers Management Page
 * 
 * Page for managing all job/internship offers.
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Offer {
    id: string;
    title: string;
    company: string;
    type: 'STAGE' | 'PFE' | 'EMPLOI';
    location: string;
    status: 'ACTIVE' | 'EXPIRED' | 'CLOSED';
    applicationsCount: number;
    createdAt: string;
}

export default function AdminOffersPage() {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState<'ALL' | 'STAGE' | 'PFE' | 'EMPLOI'>('ALL');

    useEffect(() => {
        fetchOffers();
    }, []);

    const fetchOffers = async () => {
        try {
            // TODO: Replace with actual API call
            setOffers([
                {
                    id: '1',
                    title: 'Stage en Développement Web',
                    company: 'Tech Solutions',
                    type: 'STAGE',
                    location: 'Alger',
                    status: 'ACTIVE',
                    applicationsCount: 15,
                    createdAt: '2024-01-20'
                },
                {
                    id: '2',
                    title: 'PFE Machine Learning',
                    company: 'Digital Innovation',
                    type: 'PFE',
                    location: 'Oran',
                    status: 'ACTIVE',
                    applicationsCount: 8,
                    createdAt: '2024-01-18'
                },
                {
                    id: '3',
                    title: 'Développeur Full Stack',
                    company: 'StartupDZ',
                    type: 'EMPLOI',
                    location: 'Constantine',
                    status: 'ACTIVE',
                    applicationsCount: 23,
                    createdAt: '2024-01-15'
                }
            ]);
        } catch (error) {
            console.error('Failed to fetch offers:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredOffers = filter === 'ALL'
        ? offers
        : offers.filter(offer => offer.type === filter);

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
                            <Link href="/dashboard/admin/companies" className="flex items-center px-4 py-3 text-[#595959] hover:bg-gray-50 hover:text-[#2d2d2d] font-medium rounded-lg transition-colors">
                                Entreprises
                            </Link>
                            <a href="#" className="flex items-center px-4 py-3 bg-[#f2f7ff] text-[#2557a7] font-bold rounded-lg">
                                Offres
                            </a>
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1 p-8">
                    <header className="mb-8">
                        <h1 className="text-2xl font-bold text-[#2d2d2d]">Gestion des offres</h1>
                        <p className="text-[#595959] mt-1">Gérez toutes les offres publiées sur la plateforme</p>
                    </header>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-4">
                            <p className="text-sm font-bold text-[#595959] uppercase">Total Offres</p>
                            <p className="text-2xl font-bold text-[#2d2d2d] mt-1">{offers.length}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-4">
                            <p className="text-sm font-bold text-[#595959] uppercase">Stages</p>
                            <p className="text-2xl font-bold text-[#2557a7] mt-1">
                                {offers.filter(o => o.type === 'STAGE').length}
                            </p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-4">
                            <p className="text-sm font-bold text-[#595959] uppercase">PFE</p>
                            <p className="text-2xl font-bold text-[#9334e6] mt-1">
                                {offers.filter(o => o.type === 'PFE').length}
                            </p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-4">
                            <p className="text-sm font-bold text-[#595959] uppercase">Emplois</p>
                            <p className="text-2xl font-bold text-[#137333] mt-1">
                                {offers.filter(o => o.type === 'EMPLOI').length}
                            </p>
                        </div>
                    </div>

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
                                Toutes ({offers.length})
                            </button>
                            <button
                                onClick={() => setFilter('STAGE')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'STAGE'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                Stages ({offers.filter(o => o.type === 'STAGE').length})
                            </button>
                            <button
                                onClick={() => setFilter('PFE')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'PFE'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                PFE ({offers.filter(o => o.type === 'PFE').length})
                            </button>
                            <button
                                onClick={() => setFilter('EMPLOI')}
                                className={`px-4 py-2 rounded-lg font-bold transition-colors ${filter === 'EMPLOI'
                                        ? 'bg-[#2557a7] text-white'
                                        : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                    }`}
                            >
                                Emplois ({offers.filter(o => o.type === 'EMPLOI').length})
                            </button>
                        </div>
                    </div>

                    {/* Offers Table */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-[#f3f2f1] border-b border-[#d4d2d0]">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Titre</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Entreprise</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Type</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Localisation</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Candidatures</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Statut</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[#595959] uppercase tracking-wide">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e4e2e0]">
                                {filteredOffers.map((offer) => (
                                    <tr key={offer.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm font-bold text-[#2d2d2d]">{offer.title}</td>
                                        <td className="px-6 py-4 text-sm text-[#595959]">{offer.company}</td>
                                        <td className="px-6 py-4 text-sm">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${offer.type === 'STAGE' ? 'bg-[#f2f7ff] text-[#2557a7]' :
                                                    offer.type === 'PFE' ? 'bg-[#f3e8fd] text-[#9334e6]' :
                                                        'bg-[#e6f4ea] text-[#137333]'
                                                }`}>
                                                {offer.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-[#595959]">{offer.location}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-[#2557a7]">
                                            {offer.applicationsCount}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-[#595959]">
                                            {new Date(offer.createdAt).toLocaleDateString('fr-FR')}
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${offer.status === 'ACTIVE' ? 'bg-[#e6f4ea] text-[#137333]' :
                                                    offer.status === 'EXPIRED' ? 'bg-[#fef7e0] text-[#b06000]' :
                                                        'bg-[#fce8e6] text-[#c5221f]'
                                                }`}>
                                                {offer.status === 'ACTIVE' ? 'Active' :
                                                    offer.status === 'EXPIRED' ? 'Expirée' : 'Fermée'}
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
                        {filteredOffers.length === 0 && (
                            <div className="text-center py-12 text-[#595959]">
                                Aucune offre trouvée
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
