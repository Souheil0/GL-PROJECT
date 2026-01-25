'use client';

/**
 * Student Experience Management Page
 * 
 * Allows students to add, edit, and delete their professional experiences
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Experience {
    _id?: string;
    title: string;
    company: string;
    description: string;
    startDate: string;
    endDate?: string;
    isCurrent: boolean;
    type: string;
}

export default function ExperiencePage() {
    const [experienceList, setExperienceList] = useState<Experience[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState<Experience>({
        title: '',
        company: '',
        description: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        type: 'INTERNSHIP',
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await fetch('/api/profile/student');
            if (response.ok) {
                const data = await response.json();
                setExperienceList(data.data.experiences || []);
            }
        } catch (err) {
            console.error('Failed to fetch profile:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
            ...(name === 'isCurrent' && (e.target as HTMLInputElement).checked ? { endDate: '' } : {})
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const response = await fetch('/api/profile/student', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    experiences: editingId
                        ? experienceList.map(exp => exp._id === editingId ? { ...formData, _id: editingId } : exp)
                        : [...experienceList, formData]
                }),
            });

            if (response.ok) {
                setSuccess(editingId ? 'Expérience mise à jour !' : 'Expérience ajoutée !');
                await fetchProfile();
                resetForm();
            } else {
                const data = await response.json();
                setError(data.error?.message || 'Erreur lors de la sauvegarde');
            }
        } catch (err) {
            setError('Erreur de connexion au serveur');
        }
    };

    const handleEdit = (experience: Experience) => {
        setFormData({
            title: experience.title,
            company: experience.company,
            description: experience.description,
            startDate: experience.startDate ? new Date(experience.startDate).toISOString().split('T')[0] : '',
            endDate: experience.endDate ? new Date(experience.endDate).toISOString().split('T')[0] : '',
            isCurrent: experience.isCurrent,
            type: experience.type,
        });
        setEditingId(experience._id || null);
        setIsFormOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette expérience ?')) return;

        try {
            const response = await fetch('/api/profile/student', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    experiences: experienceList.filter(exp => exp._id !== id)
                }),
            });

            if (response.ok) {
                setSuccess('Expérience supprimée !');
                await fetchProfile();
            } else {
                setError('Erreur lors de la suppression');
            }
        } catch (err) {
            setError('Erreur de connexion au serveur');
        }
    };

    const resetForm = () => {
        setFormData({
            title: '',
            company: '',
            description: '',
            startDate: '',
            endDate: '',
            isCurrent: false,
            type: 'INTERNSHIP',
        });
        setEditingId(null);
        setIsFormOpen(false);
    };

    const getTypeLabel = (type: string) => {
        const labels: Record<string, string> = {
            INTERNSHIP: 'Stage',
            PFE: 'PFE',
            JOB: 'Emploi',
            VOLUNTEER: 'Bénévolat',
            OTHER: 'Autre',
        };
        return labels[type] || type;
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
                    <h1 className="text-2xl font-bold text-[#2d2d2d]">Expériences</h1>
                    <p className="text-[#595959] mt-1">Gérez votre parcours professionnel</p>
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
                            className="px-6 py-4 font-bold text-[#2557a7] border-b-2 border-[#2557a7]"
                        >
                            Expériences ({experienceList.length})
                        </Link>
                        <Link
                            href="/dashboard/student/profile/competencies"
                            className="px-6 py-4 font-bold text-[#595959] hover:text-[#2557a7] border-b-2 border-transparent hover:border-[#2557a7]"
                        >
                            Compétences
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

                {/* Add Button */}
                {!isFormOpen && (
                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="mb-6 px-6 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094]"
                    >
                        + Ajouter une expérience
                    </button>
                )}

                {/* Form */}
                {isFormOpen && (
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-8 mb-6">
                        <h2 className="text-xl font-bold text-[#2d2d2d] mb-6">
                            {editingId ? 'Modifier l\'expérience' : 'Ajouter une expérience'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Titre du poste *
                                    </label>
                                    <input
                                        type="text"
                                        name="title"
                                        required
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="Ex: Développeur Web"
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Entreprise *
                                    </label>
                                    <input
                                        type="text"
                                        name="company"
                                        required
                                        value={formData.company}
                                        onChange={handleChange}
                                        placeholder="Ex: TechCorp Algeria"
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Type *
                                </label>
                                <select
                                    name="type"
                                    required
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] bg-white"
                                >
                                    <option value="INTERNSHIP">Stage</option>
                                    <option value="PFE">PFE</option>
                                    <option value="JOB">Emploi</option>
                                    <option value="VOLUNTEER">Bénévolat</option>
                                    <option value="OTHER">Autre</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Description *
                                </label>
                                <textarea
                                    name="description"
                                    required
                                    rows={4}
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Décrivez vos missions, responsabilités et réalisations..."
                                    className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Date de début *
                                    </label>
                                    <input
                                        type="date"
                                        name="startDate"
                                        required
                                        value={formData.startDate}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Date de fin
                                    </label>
                                    <input
                                        type="date"
                                        name="endDate"
                                        disabled={formData.isCurrent}
                                        value={formData.endDate || ''}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] disabled:bg-gray-100"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="isCurrent"
                                    name="isCurrent"
                                    checked={formData.isCurrent}
                                    onChange={handleChange}
                                    className="w-5 h-5 text-[#2557a7] border-[#d4d2d0] rounded focus:ring-2 focus:ring-[#2557a7]"
                                />
                                <label htmlFor="isCurrent" className="text-sm text-[#2d2d2d]">
                                    Poste actuel
                                </label>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button
                                    type="submit"
                                    className="px-8 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094]"
                                >
                                    {editingId ? 'Mettre à jour' : 'Ajouter'}
                                </button>
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="px-8 py-3 bg-gray-200 text-[#2d2d2d] font-bold rounded-lg hover:bg-gray-300"
                                >
                                    Annuler
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Experience List */}
                <div className="space-y-4">
                    {experienceList.map((experience) => (
                        <div key={experience._id} className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-lg font-bold text-[#2d2d2d]">
                                            {experience.title}
                                        </h3>
                                        <span className="px-2 py-1 text-xs font-bold bg-[#f3f2f1] text-[#595959] rounded">
                                            {getTypeLabel(experience.type)}
                                        </span>
                                    </div>
                                    <p className="text-[#595959] mt-1 font-medium">
                                        {experience.company}
                                    </p>
                                    <p className="text-sm text-[#595959] mt-2">
                                        {new Date(experience.startDate).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                                        {' - '}
                                        {experience.isCurrent
                                            ? 'Présent'
                                            : experience.endDate
                                                ? new Date(experience.endDate).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
                                                : 'Non spécifié'
                                        }
                                    </p>
                                    <p className="text-sm text-[#2d2d2d] mt-3">
                                        {experience.description}
                                    </p>
                                </div>
                                <div className="flex gap-2 ml-4">
                                    <button
                                        onClick={() => handleEdit(experience)}
                                        className="px-4 py-2 text-[#2557a7] font-bold hover:underline"
                                    >
                                        Modifier
                                    </button>
                                    <button
                                        onClick={() => handleDelete(experience._id!)}
                                        className="px-4 py-2 text-red-600 font-bold hover:underline"
                                    >
                                        Supprimer
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {experienceList.length === 0 && !isFormOpen && (
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-12 text-center">
                            <p className="text-[#595959]">Aucune expérience ajoutée pour le moment</p>
                            <p className="text-sm text-[#595959] mt-2">Cliquez sur "Ajouter une expérience" pour commencer</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
