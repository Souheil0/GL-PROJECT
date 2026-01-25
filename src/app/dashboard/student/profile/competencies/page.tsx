'use client';

/**
 * Student Competencies Management Page
 * 
 * Allows students to add and remove their competencies with skill levels
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Competency {
    _id: string;
    name: string;
    category: string;
}

interface StudentCompetency {
    competencyId: string;
    level: string;
    competency?: Competency;
}

export default function CompetenciesPage() {
    const [competenciesList, setCompetenciesList] = useState<StudentCompetency[]>([]);
    const [availableCompetencies, setAvailableCompetencies] = useState<Competency[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [selectedCompetency, setSelectedCompetency] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('INTERMEDIATE');

    useEffect(() => {
        fetchProfile();
        fetchCompetencies();
    }, []);

    useEffect(() => {
        if (searchTerm) {
            const delayDebounceFn = setTimeout(() => {
                fetchCompetencies(searchTerm);
            }, 300);
            return () => clearTimeout(delayDebounceFn);
        } else {
            fetchCompetencies();
        }
    }, [searchTerm]);

    const fetchProfile = async () => {
        try {
            const response = await fetch('/api/profile/student');
            if (response.ok) {
                const data = await response.json();
                setCompetenciesList(data.data.competencies || []);
            }
        } catch (err) {
            console.error('Failed to fetch profile:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchCompetencies = async (search = '') => {
        try {
            const url = search
                ? `/api/data/competencies?search=${encodeURIComponent(search)}`
                : '/api/data/competencies';
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                setAvailableCompetencies(data.data.competencies || []);
            }
        } catch (err) {
            console.error('Failed to fetch competencies:', err);
        }
    };

    const handleAdd = async () => {
        if (!selectedCompetency) {
            setError('Veuillez sélectionner une compétence');
            return;
        }

        // Check if already added
        if (competenciesList.some(c => c.competencyId === selectedCompetency)) {
            setError('Cette compétence est déjà ajoutée');
            return;
        }

        setError('');
        setSuccess('');

        try {
            const response = await fetch('/api/profile/student', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    competencies: [
                        ...competenciesList,
                        { competencyId: selectedCompetency, level: selectedLevel }
                    ]
                }),
            });

            if (response.ok) {
                setSuccess('Compétence ajoutée !');
                await fetchProfile();
                setSelectedCompetency('');
                setSelectedLevel('INTERMEDIATE');
                setSearchTerm('');
            } else {
                const data = await response.json();
                setError(data.error?.message || 'Erreur lors de l\'ajout');
            }
        } catch (err) {
            setError('Erreur de connexion au serveur');
        }
    };

    const handleDelete = async (competencyId: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette compétence ?')) return;

        try {
            const response = await fetch('/api/profile/student', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    competencies: competenciesList.filter(c => c.competencyId !== competencyId)
                }),
            });

            if (response.ok) {
                setSuccess('Compétence supprimée !');
                await fetchProfile();
            } else {
                setError('Erreur lors de la suppression');
            }
        } catch (err) {
            setError('Erreur de connexion au serveur');
        }
    };

    const getLevelLabel = (level: string) => {
        const labels: Record<string, string> = {
            BEGINNER: 'Débutant',
            INTERMEDIATE: 'Intermédiaire',
            ADVANCED: 'Avancé',
            EXPERT: 'Expert',
        };
        return labels[level] || level;
    };

    const getLevelColor = (level: string) => {
        const colors: Record<string, string> = {
            BEGINNER: 'bg-blue-100 text-blue-700',
            INTERMEDIATE: 'bg-green-100 text-green-700',
            ADVANCED: 'bg-orange-100 text-orange-700',
            EXPERT: 'bg-purple-100 text-purple-700',
        };
        return colors[level] || 'bg-gray-100 text-gray-700';
    };

    const getCategoryLabel = (category: string) => {
        const labels: Record<string, string> = {
            TECHNICAL: 'Technique',
            SOFT_SKILL: 'Soft Skill',
            LANGUAGE: 'Langue',
            TOOL: 'Outil',
            OTHER: 'Autre',
        };
        return labels[category] || category;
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
                    <h1 className="text-2xl font-bold text-[#2d2d2d]">Compétences</h1>
                    <p className="text-[#595959] mt-1">Gérez vos compétences techniques et soft skills</p>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                {/* Navigation Tabs */}
                <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] mb-6">
                    <div className="flex border-b border-[#e4e2e0]">
                        <Link
                            href="/dashboard/student/profile"
                            className="px-6 py-4 font-bold text-[#595959] hover:text-[#2557a7] border-b-2 border-transparent hover:border-[#2557a7]"
                        >
                            Informations personnelles
                        </Link>
                        <Link
                            href="/dashboard/student/profile/education"
                            className="px-6 py-4 font-bold text-[#595959] hover:text-[#2557a7] border-b-2 border-transparent hover:border-[#2557a7]"
                        >
                            Formation
                        </Link>
                        <Link
                            href="/dashboard/student/profile/experience"
                            className="px-6 py-4 font-bold text-[#595959] hover:text-[#2557a7] border-b-2 border-transparent hover:border-[#2557a7]"
                        >
                            Expériences
                        </Link>
                        <Link
                            href="/dashboard/student/profile/competencies"
                            className="px-6 py-4 font-bold text-[#2557a7] border-b-2 border-[#2557a7]"
                        >
                            Compétences ({competenciesList.length})
                        </Link>
                    </div>
                </div>

                {/* Messages */}
                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 p-4 rounded-md">
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                )}

                {success && (
                    <div className="mb-6 bg-green-50 border border-green-200 p-4 rounded-md">
                        <p className="text-sm text-green-700">{success}</p>
                    </div>
                )}

                {/* Add Form */}
                <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-8 mb-6">
                    <h2 className="text-xl font-bold text-[#2d2d2d] mb-6">Ajouter une compétence</h2>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                Rechercher une compétence
                            </label>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Ex: React, Python, Communication..."
                                className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Compétence *
                                </label>
                                <select
                                    value={selectedCompetency}
                                    onChange={(e) => setSelectedCompetency(e.target.value)}
                                    className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] bg-white"
                                >
                                    <option value="">Sélectionner une compétence</option>
                                    {availableCompetencies.map(comp => (
                                        <option key={comp._id} value={comp._id}>
                                            {comp.name} ({getCategoryLabel(comp.category)})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Niveau *
                                </label>
                                <select
                                    value={selectedLevel}
                                    onChange={(e) => setSelectedLevel(e.target.value)}
                                    className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] bg-white"
                                >
                                    <option value="BEGINNER">Débutant</option>
                                    <option value="INTERMEDIATE">Intermédiaire</option>
                                    <option value="ADVANCED">Avancé</option>
                                    <option value="EXPERT">Expert</option>
                                </select>
                            </div>
                        </div>

                        <button
                            onClick={handleAdd}
                            className="px-8 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094]"
                        >
                            Ajouter
                        </button>
                    </div>
                </div>

                {/* Competencies List */}
                <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-8">
                    <h2 className="text-xl font-bold text-[#2d2d2d] mb-6">Mes compétences</h2>

                    {competenciesList.length > 0 ? (
                        <div className="flex flex-wrap gap-3">
                            {competenciesList.map((comp) => (
                                <div
                                    key={comp.competencyId}
                                    className="flex items-center gap-2 px-4 py-2 bg-[#f3f2f1] border border-[#d4d2d0] rounded-lg"
                                >
                                    <div className="flex-1">
                                        <span className="font-bold text-[#2d2d2d]">
                                            {comp.competency?.name || 'Compétence'}
                                        </span>
                                        <span className={`ml-2 px-2 py-1 text-xs font-bold rounded ${getLevelColor(comp.level)}`}>
                                            {getLevelLabel(comp.level)}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(comp.competencyId)}
                                        className="text-red-600 hover:text-red-800"
                                        title="Supprimer"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-[#595959]">Aucune compétence ajoutée pour le moment</p>
                            <p className="text-sm text-[#595959] mt-2">Utilisez le formulaire ci-dessus pour ajouter vos compétences</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
