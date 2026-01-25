'use client';

/**
 * Company Offers List Page
 * 
 * Displays all offers created by the company with management actions
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

interface Offer {
    id: string;
    title: string;
    type: string;
    status: string;
    location: string;
    applicationCount: number;
    viewCount: number;
    createdAt: string;
}

export default function CompanyOffersPage() {
    const { user } = useAuth();
    const [offers, setOffers] = useState<Offer[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState('ALL');

    useEffect(() => {
        fetchOffers();
    }, []);

    const fetchOffers = async () => {
        try {
            const response = await fetch('/api/offers/company');
            if (response.ok) {
                const data = await response.json();
                setOffers(data.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch offers:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const getTypeLabel = (type: string) => {
        const labels: Record<string, string> = {
            INTERNSHIP: 'Stage',
            PFE: 'PFE',
            FIRST_JOB: 'Premier emploi',
        };
        return labels[type] || type;
    };

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            PUBLISHED: 'bg-green-100 text-green-700',
            DRAFT: 'bg-gray-100 text-gray-700',
            ARCHIVED: 'bg-red-100 text-red-700',
        };
        const labels: Record<string, string> = {
            PUBLISHED: 'Publiée',
            DRAFT: 'Brouillon',
            ARCHIVED: 'Archivée',
        };
        return (
            <span className={`px-2 py-1 text-xs font-bold rounded ${styles[status] || 'bg-gray-100 text-gray-700'}`}>
                {labels[status] || status}
            </span>
        );
    };

    const filteredOffers = offers.filter(offer => {
        if (filter === 'ALL') return true;
        return offer.status === filter;
    });

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2557a7]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f3f2f1] pb-12">
            {/* Header */}
            <div className="bg-white border-b border-[#e4e2e0] mb-8">
                <div className="max-w-[1100px] mx-auto px-4 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-[#2d2d2d]">Mes offres</h1>
                            <p className="text-[#595959] mt-1">Gérez vos offres de stage et d'emploi</p>
                        </div>
                        <Link
                            href="/dashboard/company/offers/new"
                            className="px-6 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094]"
                        >
                            + Créer une offre
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                {/* Filters */}
                <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-4 mb-6">
                    <div className="flex gap-2">
                        <button
                            onClick={() => setFilter('ALL')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'ALL'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            Toutes ({offers.length})
                        </button>
                        <button
                            onClick={() => setFilter('PUBLISHED')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'PUBLISHED'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            Publiées ({offers.filter(o => o.status === 'PUBLISHED').length})
                        </button>
                        <button
                            onClick={() => setFilter('DRAFT')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'DRAFT'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            Brouillons ({offers.filter(o => o.status === 'DRAFT').length})
                        </button>
                        <button
                            onClick={() => setFilter('ARCHIVED')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'ARCHIVED'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            Archivées ({offers.filter(o => o.status === 'ARCHIVED').length})
                        </button>
                    </div>
                </div>

                {/* Offers List */}
                <div className="space-y-4">
                    {filteredOffers.map((offer) => (
                        <div key={offer.id} className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-[#2d2d2d]">{offer.title}</h3>
                                        {getStatusBadge(offer.status)}
                                        <span className="px-2 py-1 text-xs font-bold bg-blue-100 text-blue-700 rounded">
                                            {getTypeLabel(offer.type)}
                                        </span>
                                    </div>
                                    <p className="text-sm text-[#595959]">{offer.location}</p>
                                    <div className="flex items-center gap-6 mt-3 text-sm text-[#595959]">
                                        <span>
                                            <strong>{offer.applicationCount}</strong> candidature{offer.applicationCount !== 1 ? 's' : ''}
                                        </span>
                                        <span>
                                            <strong>{offer.viewCount}</strong> vue{offer.viewCount !== 1 ? 's' : ''}
                                        </span>
                                        <span>
                                            Publiée le {new Date(offer.createdAt).toLocaleDateString('fr-FR')}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-2 ml-4">
                                    <Link
                                        href={`/dashboard/company/offers/${offer.id}/candidates`}
                                        className="px-4 py-2 text-[#2557a7] font-bold hover:underline"
                                    >
                                        Voir candidats ({offer.applicationCount})
                                    </Link>
                                    <Link
                                        href={`/dashboard/company/offers/${offer.id}/edit`}
                                        className="px-4 py-2 text-[#595959] font-bold hover:underline"
                                    >
                                        Modifier
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {filteredOffers.length === 0 && (
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-12 text-center">
                            <p className="text-[#595959]">Aucune offre trouvée</p>
                            <p className="text-sm text-[#595959] mt-2">
                                {filter === 'ALL'
                                    ? 'Créez votre première offre pour commencer'
                                    : 'Aucune offre dans cette catégorie'}
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
