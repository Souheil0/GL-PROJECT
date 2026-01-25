'use client';

/**
 * Student Applications List Page
 * 
 * Displays all applications submitted by the student
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Application {
    id: string;
    offer: {
        title: string;
        company: {
            companyName: string;
        };
        type: string;
    };
    status: string;
    appliedAt: string;
    statusHistory: Array<{
        status: string;
        changedAt: string;
    }>;
}

export default function StudentApplicationsPage() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState('ALL');

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const response = await fetch('/api/applications/my');
            if (response.ok) {
                const data = await response.json();
                setApplications(data.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch applications:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            RECEIVED: 'bg-blue-100 text-blue-700',
            UNDER_REVIEW: 'bg-yellow-100 text-yellow-700',
            INTERVIEW_SCHEDULED: 'bg-purple-100 text-purple-700',
            ACCEPTED: 'bg-green-100 text-green-700',
            REJECTED: 'bg-red-100 text-red-700',
        };
        const labels: Record<string, string> = {
            RECEIVED: 'Reçue',
            UNDER_REVIEW: 'En cours d\'étude',
            INTERVIEW_SCHEDULED: 'Entretien planifié',
            ACCEPTED: 'Acceptée',
            REJECTED: 'Refusée',
        };
        return (
            <span className={`px-3 py-1 text-xs font-bold rounded ${styles[status] || 'bg-gray-100 text-gray-700'}`}>
                {labels[status] || status}
            </span>
        );
    };

    const getTypeLabel = (type: string) => {
        const labels: Record<string, string> = {
            INTERNSHIP: 'Stage',
            PFE: 'PFE',
            FIRST_JOB: 'Premier emploi',
        };
        return labels[type] || type;
    };

    const hasRecentUpdate = (application: Application) => {
        if (application.statusHistory.length < 2) return false;
        const lastChange = new Date(application.statusHistory[application.statusHistory.length - 1].changedAt);
        const twoDaysAgo = new Date();
        twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
        return lastChange > twoDaysAgo;
    };

    const filteredApplications = applications.filter(app => {
        if (filter === 'ALL') return true;
        return app.status === filter;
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
                            <h1 className="text-2xl font-bold text-[#2d2d2d]">Mes candidatures</h1>
                            <p className="text-[#595959] mt-1">Suivez l'état de vos candidatures</p>
                        </div>
                        <Link
                            href="/offers"
                            className="px-6 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094]"
                        >
                            Rechercher des offres
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                {/* Filters */}
                <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-4 mb-6">
                    <div className="flex gap-2 flex-wrap">
                        <button
                            onClick={() => setFilter('ALL')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'ALL'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            Toutes ({applications.length})
                        </button>
                        <button
                            onClick={() => setFilter('RECEIVED')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'RECEIVED'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            Reçues ({applications.filter(a => a.status === 'RECEIVED').length})
                        </button>
                        <button
                            onClick={() => setFilter('UNDER_REVIEW')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'UNDER_REVIEW'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            En cours ({applications.filter(a => a.status === 'UNDER_REVIEW').length})
                        </button>
                        <button
                            onClick={() => setFilter('INTERVIEW_SCHEDULED')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'INTERVIEW_SCHEDULED'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            Entretiens ({applications.filter(a => a.status === 'INTERVIEW_SCHEDULED').length})
                        </button>
                        <button
                            onClick={() => setFilter('ACCEPTED')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'ACCEPTED'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            Acceptées ({applications.filter(a => a.status === 'ACCEPTED').length})
                        </button>
                        <button
                            onClick={() => setFilter('REJECTED')}
                            className={`px-4 py-2 font-bold rounded-lg ${filter === 'REJECTED'
                                    ? 'bg-[#2557a7] text-white'
                                    : 'bg-gray-100 text-[#595959] hover:bg-gray-200'
                                }`}
                        >
                            Refusées ({applications.filter(a => a.status === 'REJECTED').length})
                        </button>
                    </div>
                </div>

                {/* Applications List */}
                <div className="space-y-4">
                    {filteredApplications.map((application) => (
                        <div key={application.id} className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-[#2d2d2d]">
                                            {application.offer.title}
                                        </h3>
                                        {hasRecentUpdate(application) && (
                                            <span className="px-2 py-1 text-xs font-bold bg-orange-100 text-orange-700 rounded">
                                                Nouveau
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-[#595959] font-medium">
                                        {application.offer.company.companyName}
                                    </p>
                                    <div className="flex items-center gap-4 mt-3">
                                        {getStatusBadge(application.status)}
                                        <span className="px-2 py-1 text-xs font-bold bg-blue-50 text-blue-700 rounded">
                                            {getTypeLabel(application.offer.type)}
                                        </span>
                                        <span className="text-xs text-[#595959]">
                                            Postulé le {new Date(application.appliedAt).toLocaleDateString('fr-FR')}
                                        </span>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <Link
                                        href={`/dashboard/student/applications/${application.id}`}
                                        className="px-4 py-2 text-[#2557a7] font-bold hover:underline"
                                    >
                                        Voir détails
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {filteredApplications.length === 0 && (
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-12 text-center">
                            <p className="text-[#595959]">Aucune candidature trouvée</p>
                            <p className="text-sm text-[#595959] mt-2">
                                {filter === 'ALL'
                                    ? 'Commencez à postuler aux offres qui vous intéressent'
                                    : 'Aucune candidature dans cette catégorie'}
                            </p>
                            {filter === 'ALL' && (
                                <Link
                                    href="/offers"
                                    className="inline-block mt-4 px-6 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094]"
                                >
                                    Parcourir les offres
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
