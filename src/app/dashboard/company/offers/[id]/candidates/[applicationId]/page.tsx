'use client';

/**
 * Application Detail Page
 * 
 * Detailed view of a candidate's application with status management
 */

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface Application {
    id: string;
    student: {
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        bio?: string;
        currentEstablishment?: { name: string };
        currentDomain?: { name: string };
        currentSpecialty?: { name: string };
        currentLevel: string;
        education: any[];
        experiences: any[];
        competencies: any[];
        portfolioUrl?: string;
        githubUrl?: string;
        linkedinUrl?: string;
    };
    status: string;
    coverLetter?: string;
    statusHistory: Array<{
        status: string;
        changedAt: string;
        note?: string;
    }>;
    appliedAt: string;
}

export default function ApplicationDetailPage() {
    const params = useParams();
    const router = useRouter();
    const applicationId = params.applicationId as string;
    const offerId = params.id as string;

    const [application, setApplication] = useState<Application | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);
    const [newStatus, setNewStatus] = useState('');
    const [note, setNote] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchApplication();
    }, [applicationId]);

    const fetchApplication = async () => {
        try {
            const response = await fetch(`/api/applications/${applicationId}`);
            if (response.ok) {
                const data = await response.json();
                setApplication(data.data);
                setNewStatus(data.data.status);
            }
        } catch (err) {
            console.error('Failed to fetch application:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleStatusChange = async () => {
        if (!newStatus) return;

        setError('');
        setSuccess('');
        setIsUpdating(true);

        try {
            const response = await fetch(`/api/applications/${applicationId}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus, note }),
            });

            if (response.ok) {
                setSuccess('Statut mis à jour avec succès !');
                setNote('');
                await fetchApplication();
            } else {
                const data = await response.json();
                setError(data.error?.message || 'Erreur lors de la mise à jour');
            }
        } catch (err) {
            setError('Erreur de connexion au serveur');
        } finally {
            setIsUpdating(false);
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
                        href={`/dashboard/company/offers/${offerId}/candidates`}
                        className="text-[#2557a7] font-bold hover:underline mb-4 inline-block"
                    >
                        ← Retour aux candidatures
                    </Link>
                    <h1 className="text-2xl font-bold text-[#2d2d2d]">
                        {application.student.firstName} {application.student.lastName}
                    </h1>
                    <p className="text-[#595959] mt-1">
                        Candidature reçue le {new Date(application.appliedAt).toLocaleDateString('fr-FR')}
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Profile */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Contact Info */}
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Informations de contact</h2>
                            <div className="space-y-2">
                                <p className="text-sm">
                                    <strong>Email:</strong> {application.student.email}
                                </p>
                                <p className="text-sm">
                                    <strong>Téléphone:</strong> {application.student.phone}
                                </p>
                                {application.student.portfolioUrl && (
                                    <p className="text-sm">
                                        <strong>Portfolio:</strong>{' '}
                                        <a href={application.student.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-[#2557a7] hover:underline">
                                            {application.student.portfolioUrl}
                                        </a>
                                    </p>
                                )}
                                {application.student.githubUrl && (
                                    <p className="text-sm">
                                        <strong>GitHub:</strong>{' '}
                                        <a href={application.student.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#2557a7] hover:underline">
                                            {application.student.githubUrl}
                                        </a>
                                    </p>
                                )}
                                {application.student.linkedinUrl && (
                                    <p className="text-sm">
                                        <strong>LinkedIn:</strong>{' '}
                                        <a href={application.student.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-[#2557a7] hover:underline">
                                            {application.student.linkedinUrl}
                                        </a>
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Education */}
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Formation actuelle</h2>
                            <p className="text-sm">
                                <strong>Établissement:</strong> {application.student.currentEstablishment?.name || 'Non spécifié'}
                            </p>
                            <p className="text-sm mt-2">
                                <strong>Domaine:</strong> {application.student.currentDomain?.name || 'Non spécifié'}
                            </p>
                            <p className="text-sm mt-2">
                                <strong>Spécialité:</strong> {application.student.currentSpecialty?.name || 'Non spécifié'}
                            </p>
                            <p className="text-sm mt-2">
                                <strong>Niveau:</strong> {application.student.currentLevel}
                            </p>
                        </div>

                        {/* Cover Letter */}
                        {application.coverLetter && (
                            <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                                <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Lettre de motivation</h2>
                                <p className="text-sm text-[#2d2d2d] whitespace-pre-wrap">{application.coverLetter}</p>
                            </div>
                        )}

                        {/* Bio */}
                        {application.student.bio && (
                            <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                                <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">À propos</h2>
                                <p className="text-sm text-[#2d2d2d]">{application.student.bio}</p>
                            </div>
                        )}

                        {/* Experiences */}
                        {application.student.experiences && application.student.experiences.length > 0 && (
                            <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                                <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Expériences</h2>
                                <div className="space-y-4">
                                    {application.student.experiences.map((exp: any, index: number) => (
                                        <div key={index} className="border-l-2 border-[#2557a7] pl-4">
                                            <h3 className="font-bold text-[#2d2d2d]">{exp.title}</h3>
                                            <p className="text-sm text-[#595959]">{exp.company}</p>
                                            <p className="text-xs text-[#595959] mt-1">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Competencies */}
                        {application.student.competencies && application.student.competencies.length > 0 && (
                            <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                                <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Compétences</h2>
                                <div className="flex flex-wrap gap-2">
                                    {application.student.competencies.map((comp: any, index: number) => (
                                        <span key={index} className="px-3 py-1 bg-[#f3f2f1] text-[#2d2d2d] text-sm font-bold rounded">
                                            {comp.competency?.name || 'Compétence'} - {comp.level}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Status Management */}
                    <div className="space-y-6">
                        {/* Status Change */}
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Gérer la candidature</h2>

                            {error && (
                                <div className="mb-4 bg-red-50 border border-red-200 p-3 rounded-md">
                                    <p className="text-sm text-red-700">{error}</p>
                                </div>
                            )}

                            {success && (
                                <div className="mb-4 bg-green-50 border border-green-200 p-3 rounded-md">
                                    <p className="text-sm text-green-700">{success}</p>
                                </div>
                            )}

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Statut actuel
                                    </label>
                                    <select
                                        value={newStatus}
                                        onChange={(e) => setNewStatus(e.target.value)}
                                        className="w-full px-3 py-2 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] bg-white"
                                    >
                                        <option value="RECEIVED">Reçue</option>
                                        <option value="UNDER_REVIEW">En cours d'étude</option>
                                        <option value="INTERVIEW_SCHEDULED">Entretien planifié</option>
                                        <option value="ACCEPTED">Acceptée</option>
                                        <option value="REJECTED">Refusée</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Note (optionnel)
                                    </label>
                                    <textarea
                                        value={note}
                                        onChange={(e) => setNote(e.target.value)}
                                        rows={3}
                                        placeholder="Ex: Entretien prévu le 15/12 à 10h"
                                        className="w-full px-3 py-2 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <button
                                    onClick={handleStatusChange}
                                    disabled={isUpdating || newStatus === application.status}
                                    className="w-full px-4 py-2 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isUpdating ? 'Mise à jour...' : 'Mettre à jour le statut'}
                                </button>
                            </div>
                        </div>

                        {/* Status History */}
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Historique</h2>
                            <div className="space-y-3">
                                {application.statusHistory.map((history, index) => (
                                    <div key={index} className="border-l-2 border-[#d4d2d0] pl-3">
                                        <p className="text-sm font-bold text-[#2d2d2d]">
                                            {getStatusLabel(history.status)}
                                        </p>
                                        <p className="text-xs text-[#595959]">
                                            {new Date(history.changedAt).toLocaleDateString('fr-FR')} à{' '}
                                            {new Date(history.changedAt).toLocaleTimeString('fr-FR')}
                                        </p>
                                        {history.note && (
                                            <p className="text-xs text-[#2d2d2d] mt-1">{history.note}</p>
                                        )}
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
