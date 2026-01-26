'use client';

/**
 * Admin Dashboard Page
 * 
 * Protected page for administrators.
 * Displays platform statistics and moderation tasks.
 */

import { useEffect, useState } from 'react';
// import { withAdminAuth } from '@/middleware/withAuth';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

interface AdminDashboardData {
    stats: {
        totalUsers: number;
        totalStudents: number;
        totalCompanies: number;
        totalOffers: number;
        activeOffers: number;
    };
    pendingValidations: Array<{
        id: string;
        companyName: string;
        sector: string;
        registeredAt: string;
    }>;
    recentActivity: Array<{
        id: string;
        type: string;
        description: string;
        date: string;
    }>;
}

function AdminDashboard() {
    const { user } = useAuth();
    const [data, setData] = useState<AdminDashboardData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await fetch('/api/dashboard/admin');
            if (response.ok) {
                const result = await response.json();
                setData(result.data);
            }
        } catch (error) {
            console.error('Failed to fetch admin data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleValidate = async (companyId: string) => {
        try {
            const response = await fetch(`/api/admin/companies/${companyId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'validate' }),
            });

            if (response.ok) {
                // Refresh data after validation
                await fetchData();
                alert('Entreprise validée avec succès !');
            } else {
                alert('Erreur lors de la validation');
            }
        } catch (error) {
            console.error('Validation error:', error);
            alert('Erreur lors de la validation');
        }
    };

    const handleReject = async (companyId: string) => {
        if (!confirm('Êtes-vous sûr de vouloir refuser cette entreprise ?')) {
            return;
        }

        try {
            const response = await fetch(`/api/admin/companies/${companyId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'reject' }),
            });

            if (response.ok) {
                // Refresh data after rejection
                await fetchData();
                alert('Entreprise refusée et supprimée');
            } else {
                alert('Erreur lors du refus');
            }
        } catch (error) {
            console.error('Rejection error:', error);
            alert('Erreur lors du refus');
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
        <div className="min-h-screen bg-[#f3f2f1] flex">
            {/* Sidebar - Simplified for Indeed style */}
            <aside className="w-64 bg-white border-r border-[#d4d2d0] hidden md:block">
                <div className="p-6">
                    <h2 className="text-lg font-bold text-[#2d2d2d] mb-6">Administration</h2>
                    <nav className="space-y-2">
                        <a href="#" className="flex items-center px-4 py-3 bg-[#f2f7ff] text-[#2557a7] font-bold rounded-lg">
                            Tableau de bord
                        </a>
                        <Link href="/dashboard/admin/users" className="flex items-center px-4 py-3 text-[#595959] hover:bg-gray-50 hover:text-[#2d2d2d] font-medium rounded-lg transition-colors">
                            Utilisateurs
                        </Link>
                        <Link href="/dashboard/admin/companies" className="flex items-center px-4 py-3 text-[#595959] hover:bg-gray-50 hover:text-[#2d2d2d] font-medium rounded-lg transition-colors">
                            Entreprises
                            {data?.pendingValidations.length ? (
                                <span className="ml-auto bg-[#d93025] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                    {data.pendingValidations.length}
                                </span>
                            ) : null}
                        </Link>
                        <Link href="/dashboard/admin/offers" className="flex items-center px-4 py-3 text-[#595959] hover:bg-gray-50 hover:text-[#2d2d2d] font-medium rounded-lg transition-colors">
                            Offres
                        </Link>
                    </nav>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 p-8">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-[#2d2d2d]">Vue d'ensemble</h1>
                        <p className="text-[#595959]">Bienvenue, Administrateur</p>
                    </div>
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
                </header>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-[#d4d2d0]">
                        <div>
                            <p className="text-sm font-bold text-[#595959] uppercase">Total Étudiants</p>
                            <h3 className="text-2xl font-bold text-[#2d2d2d] mt-2">{data?.stats.totalStudents}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-[#d4d2d0]">
                        <div>
                            <p className="text-sm font-bold text-[#595959] uppercase">Entreprises</p>
                            <h3 className="text-2xl font-bold text-[#2d2d2d] mt-2">{data?.stats.totalCompanies}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-[#d4d2d0]">
                        <div>
                            <p className="text-sm font-bold text-[#595959] uppercase">Offres Actives</p>
                            <h3 className="text-2xl font-bold text-[#2d2d2d] mt-2">{data?.stats.activeOffers}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-[#d4d2d0]">
                        <div>
                            <p className="text-sm font-bold text-[#595959] uppercase">Total Utilisateurs</p>
                            <h3 className="text-2xl font-bold text-[#2d2d2d] mt-2">{data?.stats.totalUsers}</h3>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Pending Validations */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] overflow-hidden">
                        <div className="p-6 border-b border-[#e4e2e0] flex justify-between items-center">
                            <h3 className="font-bold text-[#2d2d2d]">Entreprises à valider</h3>
                            <span className="bg-[#fef7e0] text-[#b06000] text-xs font-bold px-2.5 py-0.5 rounded">
                                En attente
                            </span>
                        </div>
                        <div className="divide-y divide-[#e4e2e0]">
                            {data?.pendingValidations.map((company) => (
                                <div key={company.id} className="p-6 flex items-center justify-between hover:bg-gray-50">
                                    <div>
                                        <p className="font-bold text-[#2d2d2d]">{company.companyName}</p>
                                        <p className="text-sm text-[#595959]">{company.sector}</p>
                                        <p className="text-xs text-[#595959] mt-1">
                                            Inscrit le {new Date(company.registeredAt).toLocaleDateString('fr-FR')}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleValidate(company.id)}
                                            className="px-3 py-1 bg-[#e6f4ea] text-[#137333] rounded-lg text-sm font-bold hover:bg-[#ceead6]"
                                        >
                                            Valider
                                        </button>
                                        <button
                                            onClick={() => handleReject(company.id)}
                                            className="px-3 py-1 bg-[#fce8e6] text-[#c5221f] rounded-lg text-sm font-bold hover:bg-[#fad2cf]"
                                        >
                                            Refuser
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {(!data?.pendingValidations || data.pendingValidations.length === 0) && (
                                <div className="p-6 text-center text-[#595959]">Aucune validation en attente</div>
                            )}
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] overflow-hidden">
                        <div className="p-6 border-b border-[#e4e2e0]">
                            <h3 className="font-bold text-[#2d2d2d]">Activité Récente</h3>
                        </div>
                        <div className="divide-y divide-[#e4e2e0]">
                            {data?.recentActivity.map((activity) => (
                                <div key={activity.id} className="p-6 flex items-start gap-4 hover:bg-gray-50">
                                    <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${activity.type === 'NEW_USER' ? 'bg-[#2557a7]' : 'bg-[#9334e6]'
                                        }`} />
                                    <div>
                                        <p className="text-sm text-[#2d2d2d] font-medium">{activity.description}</p>
                                        <p className="text-xs text-[#595959] mt-1">
                                            {new Date(activity.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// TEMPORAIRE: Protection désactivée pour voir la page sans login
// export default withAdminAuth(AdminDashboard);
export default AdminDashboard;
