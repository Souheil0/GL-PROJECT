'use client';

/**
 * Student Dashboard Page
 * 
 * Protected page that displays student-specific dashboard
 * Shows applications, recommended offers, and profile summary
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';
// import { withStudentAuth } from '@/middleware/withAuth';
import { useAuth } from '@/contexts/AuthContext';

interface DashboardData {
    stats: {
        totalApplications: number;
        pendingApplications: number;
        acceptedApplications: number;
        rejectedApplications: number;
    };
    recentApplications: Array<{
        id: string;
        offerTitle: string;
        companyName: string;
        status: string;
        appliedAt: Date;
    }>;
    recommendedOffers: Array<{
        id: string;
        title: string;
        company: string;
        type: string;
        location: string;
    }>;
}

function StudentDashboard() {
    const { user } = useAuth();
    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await fetch('/api/dashboard');
            if (response.ok) {
                const data = await response.json();
                setDashboardData(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2557a7] mx-auto"></div>
                    <p className="mt-4 text-[#595959]">Chargement...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f3f2f1] pb-12">
            {/* Header Section */}
            <div className="bg-white border-b border-[#e4e2e0] mb-8">
                <div className="max-w-[1100px] mx-auto px-4 py-8">
                    <h1 className="text-2xl font-bold text-[#2d2d2d]">Tableau de bord étudiant</h1>
                    <p className="text-[#595959] mt-1">Bienvenue, {user?.email}</p>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <p className="text-sm font-bold text-[#595959] uppercase tracking-wide">Total Candidatures</p>
                        <p className="text-3xl font-bold text-[#2d2d2d] mt-2">
                            {dashboardData?.stats.totalApplications || 0}
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <p className="text-sm font-bold text-[#595959] uppercase tracking-wide">En attente</p>
                        <p className="text-3xl font-bold text-[#e6a700] mt-2">
                            {dashboardData?.stats.pendingApplications || 0}
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <p className="text-sm font-bold text-[#595959] uppercase tracking-wide">Acceptées</p>
                        <p className="text-3xl font-bold text-[#058527] mt-2">
                            {dashboardData?.stats.acceptedApplications || 0}
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <p className="text-sm font-bold text-[#595959] uppercase tracking-wide">Refusées</p>
                        <p className="text-3xl font-bold text-[#a40000] mt-2">
                            {dashboardData?.stats.rejectedApplications || 0}
                        </p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Actions rapides</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link href="/dashboard/student/profile" className="bg-white p-6 rounded-lg shadow-sm border border-[#d4d2d0] hover:border-[#2557a7] transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                                    <svg className="w-6 h-6 text-[#2557a7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#2d2d2d] group-hover:text-[#2557a7] transition-colors">Compléter mon profil</h3>
                                    <p className="text-sm text-[#595959]">Formations, expériences, compétences</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/dashboard/student/cv" className="bg-white p-6 rounded-lg shadow-sm border border-[#d4d2d0] hover:border-[#2557a7] transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                                    <svg className="w-6 h-6 text-[#2557a7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#2d2d2d] group-hover:text-[#2557a7] transition-colors">Gérer mon CV</h3>
                                    <p className="text-sm text-[#595959]">Importer ou mettre à jour</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/offers" className="bg-white p-6 rounded-lg shadow-sm border border-[#d4d2d0] hover:border-[#2557a7] transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                                    <svg className="w-6 h-6 text-[#2557a7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#2d2d2d] group-hover:text-[#2557a7] transition-colors">Rechercher des offres</h3>
                                    <p className="text-sm text-[#595959]">Parcourir les opportunités</p>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Applications */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <h2 className="text-xl font-bold text-[#2d2d2d] mb-6">Candidatures récentes</h2>
                        <div className="space-y-4">
                            {dashboardData?.recentApplications.map((app) => (
                                <div key={app.id} className="flex items-start justify-between p-4 border border-[#e4e2e0] rounded-lg hover:bg-gray-50 transition-colors">
                                    <div>
                                        <h3 className="font-bold text-[#2557a7]">{app.offerTitle}</h3>
                                        <p className="text-sm text-[#2d2d2d] font-medium">{app.companyName}</p>
                                        <p className="text-xs text-[#595959] mt-1">
                                            Postulé le {new Date(app.appliedAt).toLocaleDateString('fr-FR')}
                                        </p>
                                    </div>
                                    <span className="px-3 py-1 text-xs font-bold bg-[#f3f2f1] text-[#2d2d2d] rounded-full border border-[#d4d2d0]">
                                        {app.status}
                                    </span>
                                </div>
                            ))}
                            {(!dashboardData?.recentApplications || dashboardData.recentApplications.length === 0) && (
                                <p className="text-center text-[#595959] py-8">Aucune candidature pour le moment</p>
                            )}
                        </div>
                    </div>

                    {/* Recommended Offers */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <h2 className="text-xl font-bold text-[#2d2d2d] mb-6">Offres recommandées</h2>
                        <div className="space-y-4">
                            {dashboardData?.recommendedOffers.map((offer) => (
                                <div key={offer.id} className="p-4 border border-[#e4e2e0] rounded-lg hover:border-[#2557a7] transition-colors cursor-pointer">
                                    <h3 className="font-bold text-[#2d2d2d]">{offer.title}</h3>
                                    <p className="text-sm text-[#2d2d2d]">{offer.company}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="px-2 py-1 text-xs font-bold bg-[#f3f2f1] text-[#595959] rounded">
                                            {offer.type}
                                        </span>
                                        <span className="text-xs text-[#595959]">{offer.location}</span>
                                    </div>
                                </div>
                            ))}
                            {(!dashboardData?.recommendedOffers || dashboardData.recommendedOffers.length === 0) && (
                                <p className="text-center text-[#595959] py-8">Aucune offre recommandée</p>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

// TEMPORAIRE: Protection désactivée pour voir la page sans login
// export default withStudentAuth(StudentDashboard);
export default StudentDashboard;
