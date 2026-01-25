'use client';

/**
 * Student Application Detail Page
 * 
 * Detailed view of a single application with status history
 */

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface Application {
    id: string;
    offer: {
        title: string;
        description: string;
        type: string;
        duration: string;
        location: string;
        company: {
            companyName: string;
            sector: string;
        };
    };
    status: string;
    coverLetter?: string;
    appliedAt: string;
    statusHistory: Array<{
        status: string;
        changedAt: string;
        note?: string;
    }>;
}

export default function ApplicationDetailPage() {
    const params = useParams();
    const applicationId = params.id as string;

    const [application, setApplication] = useState<Application | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchApplication();
    }, [applicationId]);

    const fetchApplication = async () => {
        try {
            const response = await fetch(`/api/applications/${applicationId}`);
            if (response.ok) {
                const data = await response.json();
                setApplication(data.data);
            }
        } catch (err) {
            console.error('Failed to fetch application:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusLabel = (status: string) => {
        const labels: Record<string, string> = {
            RECEIVED: 'Reçue',
            UNDER_REVIEW: 'En cours d\'étude',
            INTERVIEW_SCHEDULED: 'Entretien planifié',
            ACCEPTED: 'Acceptée',
            REJECTED: 'Refusée',
        };
        return labels[status] || status;
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            RECEIVED: 'text-blue-700',
            UNDER_REVIEW: 'text-yellow-700',
            INTERVIEW_SCHEDULED: 'text-purple-700',
            ACCEPTED: 'text-green-700',
            REJECTED: 'text-red-700',
        };
        return colors[status] || 'text-gray-700';
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2557a7]"></div>
            </div>
        );
    }

    if (!application) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <p className="text-[#595959]">Candidature non trouvée</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f3f2f1] pb-12">
            {/* Header */}
            <div className="bg-white border-b border-[#e4e2e0] mb-8">
                <div className="max-w-[1100px] mx-auto px-4 py-8">
                    <Link
                        href="/dashboard/student/applications"
                        className="text-[#2557a7] font-bold hover:underline mb-4 inline-block"
                    >
                        ← Retour aux candidatures
                    </Link>
                    <h1 className="text-2xl font-bold text-[#2d2d2d]">{application.offer.title}</h1>
                    <p className="text-[#595959] mt-1">{application.offer.company.companyName}</p>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Offer Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Current Status */}
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Statut actuel</h2>
                            <p className={`text-2xl font-bold ${getStatusColor(application.status)}`}>
                                {getStatusLabel(application.status)}
                            </p>
                            <p className="text-sm text-[#595959] mt-2">
                                Candidature envoyée le {new Date(application.appliedAt).toLocaleDateString('fr-FR')}
                            </p>
                        </div>

                        {/* Offer Details */}
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Détails de l'offre</h2>
                            <div className="space-y-3">
                                <p className="text-sm">
                                    <strong>Type:</strong> {application.offer.type}
                                </p>
                                <p className="text-sm">
                                    <strong>Durée:</strong> {application.offer.duration}
                                </p>
                                <p className="text-sm">
                                    <strong>Localisation:</strong> {application.offer.location}
                                </p>
                                <p className="text-sm">
                                    <strong>Secteur:</strong> {application.offer.company.sector}
                                </p>
                            </div>
                            <div className="mt-4 pt-4 border-t border-[#e4e2e0]">
                                <h3 className="font-bold text-[#2d2d2d] mb-2">Description</h3>
                                <p className="text-sm text-[#2d2d2d] whitespace-pre-wrap">
                                    {application.offer.description}
                                </p>
                            </div>
                        </div>

                        {/* Cover Letter */}
                        {application.coverLetter && (
                            <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                                <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Ma lettre de motivation</h2>
                                <p className="text-sm text-[#2d2d2d] whitespace-pre-wrap">
                                    {application.coverLetter}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Status History */}
                    <div>
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6 sticky top-4">
                            <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Historique</h2>
                            <div className="space-y-4">
                                {application.statusHistory.map((history, index) => (
                                    <div key={index} className="relative pl-6">
                                        {/* Timeline dot */}
                                        <div className="absolute left-0 top-1 w-3 h-3 bg-[#2557a7] rounded-full"></div>
                                        {/* Timeline line */}
                                        {index < application.statusHistory.length - 1 && (
                                            <div className="absolute left-[5px] top-4 w-0.5 h-full bg-[#d4d2d0]"></div>
                                        )}

                                        <div>
                                            <p className="text-sm font-bold text-[#2d2d2d]">
                                                {getStatusLabel(history.status)}
                                            </p>
                                            <p className="text-xs text-[#595959] mt-1">
                                                {new Date(history.changedAt).toLocaleDateString('fr-FR')} à{' '}
                                                {new Date(history.changedAt).toLocaleTimeString('fr-FR', {
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </p>
                                            {history.note && (
                                                <p className="text-xs text-[#2d2d2d] mt-2 p-2 bg-[#f3f2f1] rounded">
                                                    {history.note}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
