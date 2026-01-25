'use client';

/**
 * Offer Candidates Page
 * 
 * Displays all candidates/applications for a specific offer
 */

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface Application {
    id: string;
    student: {
        firstName: string;
        lastName: string;
        currentSpecialty?: { name: string };
        currentLevel: string;
    };
    status: string;
    appliedAt: string;
}

export default function OfferCandidatesPage() {
    const params = useParams();
    const router = useRouter();
    const offerId = params.id as string;

    const [applications, setApplications] = useState<Application[]>([]);
    const [offerTitle, setOfferTitle] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
    }, [offerId]);

    const fetchApplications = async () => {
        try {
            const response = await fetch(`/api/applications?offerId=${offerId}`);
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
            <span className={`px-2 py-1 text-xs font-bold rounded ${styles[status] || 'bg-gray-100 text-gray-700'}`}>
                {labels[status] || status}
            </span>
        );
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
            {/* Header */}
            <div className="bg-white border-b border-[#e4e2e0] mb-8">
                <div className="max-w-[1100px] mx-auto px-4 py-8">
                    <Link
                        href="/dashboard/company/offers"
                        className="text-[#2557a7] font-bold hover:underline mb-4 inline-block"
                    >
                        ← Retour aux offres
                    </Link>
                    <h1 className="text-2xl font-bold text-[#2d2d2d]">Candidatures</h1>
                    <p className="text-[#595959] mt-1">{applications.length} candidature{applications.length !== 1 ? 's' : ''} reçue{applications.length !== 1 ? 's' : ''}</p>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                <div className="space-y-4">
                    {applications.map((application) => (
                        <div key={application.id} className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-[#2d2d2d]">
                                        {application.student.firstName} {application.student.lastName}
                                    </h3>
                                    <p className="text-sm text-[#595959] mt-1">
                                        {application.student.currentSpecialty?.name || 'Spécialité non spécifiée'} - {application.student.currentLevel}
                                    </p>
                                    <div className="flex items-center gap-4 mt-3">
                                        {getStatusBadge(application.status)}
                                        <span className="text-xs text-[#595959]">
                                            Postulé le {new Date(application.appliedAt).toLocaleDateString('fr-FR')}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-2 ml-4">
                                    <Link
                                        href={`/dashboard/company/offers/${offerId}/candidates/${application.id}`}
                                        className="px-4 py-2 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094]"
                                    >
                                        Voir le profil
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {applications.length === 0 && (
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-12 text-center">
                            <p className="text-[#595959]">Aucune candidature pour le moment</p>
                            <p className="text-sm text-[#595959] mt-2">Les candidatures apparaîtront ici dès qu'un étudiant postulera</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
