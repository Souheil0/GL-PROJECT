'use client';

/**
 * Company Dashboard Page
 * 
 * Protected page for company users.
 * Displays company statistics, active offers, and recent applications.
 */

import { useEffect, useState } from 'react';
// import { withCompanyAuth } from '@/middleware/withAuth';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

interface DashboardData {
    stats: {
        totalOffers: number;
        activeOffers: number;
        totalApplications: number;
        newApplications: number;
    };
    recentOffers: Array<{
        id: string;
        title: string;
        type: string;
        status: string;
        applicationCount: number;
        viewCount: number;
        createdAt: Date;
    }>;
    recentApplications: Array<{
        id: string;
        studentName: string;
        offerTitle: string;
        status: string;
        appliedAt: Date;
    }>;
}

function CompanyDashboard() {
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
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2557a7]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f3f2f1] pb-12">
            {/* Header Section */}
            <div className="bg-white border-b border-[#e4e2e0] mb-8">
                <div className="max-w-[1100px] mx-auto px-4 py-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-[#2d2d2d]">Tableau de bord entreprise</h1>
                        <p className="text-[#595959] mt-1">Gérez vos offres et recrutements</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => {
                                if (confirm('Voulez-vous vous déconnecter ?')) {
                                    window.location.href = '/login';
                                }
                            }}
                            className="px-4 py-2 bg-white border border-[#d4d2d0] text-[#2d2d2d] rounded-lg hover:bg-gray-50 font-medium"
                        >
                            Déconnexion
                        </button>
                        <Link
                            href="/dashboard/company/offers/new"
                            className="px-4 py-2 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094] transition-colors flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Nouvelle Offre
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <p className="text-sm font-bold text-[#595959] uppercase tracking-wide">Offres Actives</p>
                        <p className="text-3xl font-bold text-[#2557a7] mt-2">
                            {dashboardData?.stats.activeOffers || 0}
                        </p>
                        <p className="text-xs text-[#595959] mt-1">
                            Sur {dashboardData?.stats.totalOffers || 0} offres totales
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <p className="text-sm font-bold text-[#595959] uppercase tracking-wide">Candidatures Reçues</p>
                        <p className="text-3xl font-bold text-[#2d2d2d] mt-2">
                            {dashboardData?.stats.totalApplications || 0}
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <p className="text-sm font-bold text-[#595959] uppercase tracking-wide">Nouvelles Candidatures</p>
                        <p className="text-3xl font-bold text-[#058527] mt-2">
                            {dashboardData?.stats.newApplications || 0}
                        </p>
                        <p className="text-xs text-[#595959] mt-1">À traiter</p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <p className="text-sm font-bold text-[#595959] uppercase tracking-wide">Vues Totales</p>
                        <p className="text-3xl font-bold text-[#2d2d2d] mt-2">
                            {dashboardData?.recentOffers.reduce((acc, curr) => acc + curr.viewCount, 0) || 0}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Offers List */}
                    <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-[#d4d2d0]">
                        <div className="p-6 border-b border-[#e4e2e0] flex justify-between items-center">
                            <h2 className="text-xl font-bold text-[#2d2d2d]">Vos Offres Récentes</h2>
                            <a href="#" className="text-sm font-bold text-[#2557a7] hover:underline">Voir tout</a>
                        </div>
                        <div className="divide-y divide-[#e4e2e0]">
                            {dashboardData?.recentOffers.map((offer) => (
                                <div key={offer.id} className="p-6 hover:bg-gray-50 transition-colors">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-[#2d2d2d] text-lg">{offer.title}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="px-2 py-0.5 text-xs font-bold bg-[#f3f2f1] text-[#2557a7] rounded">
                                                    {offer.type}
                                                </span>
                                                <span className="text-xs text-[#595959]">
                                                    Publiée le {new Date(offer.createdAt).toLocaleDateString('fr-FR')}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-[#595959]">
                                            <div className="flex items-center gap-1">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                                {offer.viewCount}
                                            </div>
                                            <div className="flex items-center gap-1 font-bold text-[#2557a7]">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                                </svg>
                                                {offer.applicationCount}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Applications List */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0]">
                        <div className="p-6 border-b border-[#e4e2e0]">
                            <h2 className="text-xl font-bold text-[#2d2d2d]">Derniers Candidats</h2>
                        </div>
                        <div className="divide-y divide-[#e4e2e0]">
                            {dashboardData?.recentApplications.map((app) => (
                                <div key={app.id} className="p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-[#f3f2f1] rounded-full flex items-center justify-center text-[#595959] font-bold">
                                            {app.studentName.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-[#2d2d2d]">{app.studentName}</p>
                                            <p className="text-xs text-[#595959] line-clamp-1">Pour: {app.offerTitle}</p>
                                            <div className="mt-2 flex items-center justify-between gap-4">
                                                <span className="text-xs text-[#595959]">
                                                    {new Date(app.appliedAt).toLocaleDateString('fr-FR')}
                                                </span>
                                                <button className="text-xs font-bold text-[#2557a7] hover:underline">
                                                    Voir le profil
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {(!dashboardData?.recentApplications || dashboardData.recentApplications.length === 0) && (
                                <p className="text-center text-[#595959] py-8">Aucune candidature</p>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

// TEMPORAIRE: Protection désactivée pour voir la page sans login
// export default withCompanyAuth(CompanyDashboard);
export default CompanyDashboard;
