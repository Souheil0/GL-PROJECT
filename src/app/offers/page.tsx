'use client';

/**
 * Offers Search Page
 * 
 * Public page for searching and filtering job/internship offers.
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Offer {
    id: string;
    title: string;
    companyName: string;
    type: 'STAGE' | 'PFE' | 'EMPLOI';
    location: string;
    wilaya: string;
    createdAt: string;
    description: string;
}

export default function OffersPage() {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({
        keyword: '',
        location: '',
        type: '',
        domain: ''
    });

    // Mock data for demonstration if API fails or is empty
    const mockOffers: Offer[] = [
        {
            id: '1',
            title: 'Stage Développement Web React/Node.js',
            companyName: 'Tech Solutions DZ',
            type: 'STAGE',
            location: 'Alger Centre',
            wilaya: 'Alger',
            createdAt: new Date().toISOString(),
            description: 'Nous recherchons un stagiaire passionné pour rejoindre notre équipe de développement...'
        },
        {
            id: '2',
            title: 'PFE - Intelligence Artificielle',
            companyName: 'DataSystems',
            type: 'PFE',
            location: 'Oran',
            wilaya: 'Oran',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            description: 'Sujet de PFE : Optimisation de modèles de langage pour...'
        },
        {
            id: '3',
            title: 'Développeur Fullstack Senior',
            companyName: 'Innovatech',
            type: 'EMPLOI',
            location: 'Sétif',
            wilaya: 'Sétif',
            createdAt: new Date(Date.now() - 172800000).toISOString(),
            description: 'Poste CDI pour un développeur expérimenté maîtrisant la stack MERN...'
        }
    ];

    useEffect(() => {
        fetchOffers();
    }, [filters]);

    const fetchOffers = async () => {
        setIsLoading(true);
        try {
            // Build query string
            const params = new URLSearchParams();
            if (filters.keyword) params.append('keyword', filters.keyword);
            if (filters.location) params.append('location', filters.location);
            if (filters.type) params.append('type', filters.type);

            // TODO: Replace with actual API call
            // const response = await fetch(`/api/offers?${params.toString()}`);
            // const data = await response.json();
            // setOffers(data.data);

            // Simulate API delay and filtering with mock data
            setTimeout(() => {
                let filtered = [...mockOffers];
                if (filters.type) {
                    filtered = filtered.filter(o => o.type === filters.type);
                }
                if (filters.keyword) {
                    const k = filters.keyword.toLowerCase();
                    filtered = filtered.filter(o =>
                        o.title.toLowerCase().includes(k) ||
                        o.companyName.toLowerCase().includes(k)
                    );
                }
                if (filters.location) {
                    filtered = filtered.filter(o =>
                        o.location.toLowerCase().includes(filters.location.toLowerCase()) ||
                        o.wilaya.toLowerCase().includes(filters.location.toLowerCase())
                    );
                }
                setOffers(filtered);
                setIsLoading(false);
            }, 500);

        } catch (error) {
            console.error('Error fetching offers:', error);
            setIsLoading(false);
        }
    };

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="min-h-screen bg-[#f3f2f1] pb-12">
            {/* Search Header */}
            <div className="bg-white border-b border-[#e4e2e0] mb-8">
                <div className="max-w-[1100px] mx-auto px-4 py-8">
                    <h1 className="text-3xl font-bold text-[#2d2d2d] mb-6">Trouvez votre prochain stage ou emploi</h1>

                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-bold text-[#2d2d2d] mb-1">Quoi ?</label>
                            <input
                                type="text"
                                name="keyword"
                                value={filters.keyword}
                                onChange={handleFilterChange}
                                placeholder="Intitulé du poste, mots-clés ou entreprise"
                                className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-bold text-[#2d2d2d] mb-1">Où ?</label>
                            <input
                                type="text"
                                name="location"
                                value={filters.location}
                                onChange={handleFilterChange}
                                placeholder="Ville ou wilaya"
                                className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={fetchOffers}
                                className="w-full md:w-auto px-8 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#1a3f7a] transition-colors"
                            >
                                Rechercher
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <div className="w-full md:w-64 flex-shrink-0">
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6 sticky top-4">
                            <h2 className="font-bold text-[#2d2d2d] mb-4">Filtres</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d2d2d] mb-2">Type d'offre</label>
                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="type"
                                                value=""
                                                checked={filters.type === ''}
                                                onChange={handleFilterChange}
                                                className="text-[#2557a7] focus:ring-[#2557a7]"
                                            />
                                            <span className="text-sm text-[#595959]">Tout</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="type"
                                                value="STAGE"
                                                checked={filters.type === 'STAGE'}
                                                onChange={handleFilterChange}
                                                className="text-[#2557a7] focus:ring-[#2557a7]"
                                            />
                                            <span className="text-sm text-[#595959]">Stage</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="type"
                                                value="PFE"
                                                checked={filters.type === 'PFE'}
                                                onChange={handleFilterChange}
                                                className="text-[#2557a7] focus:ring-[#2557a7]"
                                            />
                                            <span className="text-sm text-[#595959]">PFE</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="type"
                                                value="EMPLOI"
                                                checked={filters.type === 'EMPLOI'}
                                                onChange={handleFilterChange}
                                                className="text-[#2557a7] focus:ring-[#2557a7]"
                                            />
                                            <span className="text-sm text-[#595959]">Emploi</span>
                                        </label>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#2d2d2d] mb-2">Date de publication</label>
                                    <select className="w-full p-2 border border-[#d4d2d0] rounded text-sm focus:outline-none focus:border-[#2557a7]">
                                        <option>Peu importe</option>
                                        <option>Dernières 24h</option>
                                        <option>3 derniers jours</option>
                                        <option>7 derniers jours</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Results List */}
                    <div className="flex-1">
                        <div className="mb-4 flex justify-between items-center">
                            <h2 className="font-bold text-[#2d2d2d]">
                                {isLoading ? 'Chargement...' : `${offers.length} offre(s) trouvée(s)`}
                            </h2>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-[#595959]">Trier par:</span>
                                <select className="text-sm border-none bg-transparent font-medium text-[#2d2d2d] focus:ring-0 cursor-pointer">
                                    <option>Pertinence</option>
                                    <option>Date (récent)</option>
                                </select>
                            </div>
                        </div>

                        {isLoading ? (
                            <div className="space-y-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="bg-white p-6 rounded-lg border border-[#d4d2d0] animate-pulse">
                                        <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {offers.map((offer) => (
                                    <Link
                                        href={`/offers/${offer.id}`}
                                        key={offer.id}
                                        className="block bg-white p-6 rounded-lg border border-[#d4d2d0] hover:border-[#2557a7] hover:shadow-md transition-all group"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-bold text-[#2d2d2d] group-hover:text-[#2557a7] transition-colors">
                                                {offer.title}
                                            </h3>
                                            {offer.type === 'STAGE' && <span className="px-2 py-1 bg-blue-100 text-[#2557a7] text-xs font-bold rounded">STAGE</span>}
                                            {offer.type === 'PFE' && <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded">PFE</span>}
                                            {offer.type === 'EMPLOI' && <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">EMPLOI</span>}
                                        </div>

                                        <p className="text-[#2d2d2d] font-medium mb-2">{offer.companyName}</p>
                                        <p className="text-[#595959] text-sm mb-4">{offer.location} • {offer.wilaya}</p>

                                        <p className="text-[#595959] line-clamp-2 mb-4">
                                            {offer.description}
                                        </p>

                                        <div className="flex items-center text-xs text-[#595959]">
                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Publié {new Date(offer.createdAt).toLocaleDateString('fr-FR')}
                                        </div>
                                    </Link>
                                ))}

                                {offers.length === 0 && (
                                    <div className="text-center py-12 bg-white rounded-lg border border-[#d4d2d0]">
                                        <svg className="w-16 h-16 text-[#d4d2d0] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        <p className="text-lg font-medium text-[#2d2d2d]">Aucune offre trouvée</p>
                                        <p className="text-[#595959]">Essayez de modifier vos critères de recherche</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
