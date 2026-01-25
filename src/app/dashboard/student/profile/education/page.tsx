'use client';

/**
 * Student Education Management Page
 * 
 * Allows students to add, edit, and delete their education history
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Education {
    _id?: string;
    establishmentId: string;
    domainId: string;
    specialtyId: string;
    degree: string;
    startDate: string;
    endDate?: string;
    isCurrent: boolean;
    gpa?: number;
    establishment?: { name: string };
    domain?: { name: string };
    specialty?: { name: string };
}

interface Establishment {
    _id: string;
    name: string;
    city: string;
}

interface Domain {
    _id: string;
    name: string;
}

interface Specialty {
    _id: string;
    name: string;
}

export default function EducationPage() {
    const [educationList, setEducationList] = useState<Education[]>([]);
    const [establishments, setEstablishments] = useState<Establishment[]>([]);
    const [domains, setDomains] = useState<Domain[]>([]);
    const [specialties, setSpecialties] = useState<Specialty[]>([]);

    const [isLoading, setIsLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState<Education>({
        establishmentId: '',
        domainId: '',
        specialtyId: '',
        degree: 'LICENSE',
        startDate: '',
        endDate: '',
        isCurrent: false,
        gpa: undefined,
    });

    useEffect(() => {
        fetchProfile();
        fetchEstablishments();
        fetchDomains();
    }, []);

    useEffect(() => {
        if (formData.domainId) {
            fetchSpecialties(formData.domainId);
        }
    }, [formData.domainId]);

    const fetchProfile = async () => {
        try {
            const response = await fetch('/api/profile/student');
            if (response.ok) {
                const data = await response.json();
                setEducationList(data.data.education || []);
            }
        } catch (err) {
            console.error('Failed to fetch profile:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchEstablishments = async () => {
        try {
            const response = await fetch('/api/data/establishments');
            if (response.ok) {
                const data = await response.json();
                setEstablishments(data.data.establishments);
            }
        } catch (err) {
            console.error('Failed to fetch establishments:', err);
        }
    };

    const fetchDomains = async () => {
        try {
            const response = await fetch('/api/data/domains');
            if (response.ok) {
                const data = await response.json();
                setDomains(data.data.domains);
            }
        } catch (err) {
            console.error('Failed to fetch domains:', err);
        }
    };

    const fetchSpecialties = async (domainId: string) => {
        try {
            const response = await fetch(`/api/data/specialties?domainId=${domainId}`);
            if (response.ok) {
                const data = await response.json();
                setSpecialties(data.data.specialties);
            }
        } catch (err) {
            console.error('Failed to fetch specialties:', err);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
            ...(name === 'domainId' ? { specialtyId: '' } : {}),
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
                    education: editingId
                        ? educationList.map(edu => edu._id === editingId ? { ...formData, _id: editingId } : edu)
                        : [...educationList, formData]
                }),
            });

            if (response.ok) {
                setSuccess(editingId ? 'Formation mise à jour !' : 'Formation ajoutée !');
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

    const handleEdit = (education: Education) => {
        setFormData({
            establishmentId: education.establishmentId,
            domainId: education.domainId,
            specialtyId: education.specialtyId,
            degree: education.degree,
            startDate: education.startDate ? new Date(education.startDate).toISOString().split('T')[0] : '',
            endDate: education.endDate ? new Date(education.endDate).toISOString().split('T')[0] : '',
            isCurrent: education.isCurrent,
            gpa: education.gpa,
        });
        setEditingId(education._id || null);
        setIsFormOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette formation ?')) return;

        try {
            const response = await fetch('/api/profile/student', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    education: educationList.filter(edu => edu._id !== id)
                }),
            });

            if (response.ok) {
                setSuccess('Formation supprimée !');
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
            establishmentId: '',
            domainId: '',
            specialtyId: '',
            degree: 'LICENSE',
            startDate: '',
            endDate: '',
            isCurrent: false,
            gpa: undefined,
        });
        setEditingId(null);
        setIsFormOpen(false);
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
                    <h1 className="text-2xl font-bold text-[#2d2d2d]">Formation</h1>
                    <p className="text-[#595959] mt-1">Gérez votre parcours académique</p>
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
                            className="px-6 py-4 font-bold text-[#2557a7] border-b-2 border-[#2557a7]"
                        >
                            Formation ({educationList.length})
                        </Link>
                        <Link
                            href="/dashboard/student/profile/experience"
                            className="px-6 py-4 font-bold text-[#595959] hover:text-[#2557a7] border-b-2 border-transparent hover:border-[#2557a7]"
                        >
                            Expériences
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
                        + Ajouter une formation
                    </button>
                )}

                {/* Form */}
                {isFormOpen && (
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-8 mb-6">
                        <h2 className="text-xl font-bold text-[#2d2d2d] mb-6">
                            {editingId ? 'Modifier la formation' : 'Ajouter une formation'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Établissement *
                                </label>
                                <select
                                    name="establishmentId"
                                    required
                                    value={formData.establishmentId}
                                    onChange={handleChange}
                                    className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] bg-white"
                                >
                                    <option value="">Sélectionner un établissement</option>
                                    {establishments.map(est => (
                                        <option key={est._id} value={est._id}>
                                            {est.name} ({est.city})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Domaine *
                                    </label>
                                    <select
                                        name="domainId"
                                        required
                                        value={formData.domainId}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] bg-white"
                                    >
                                        <option value="">Sélectionner un domaine</option>
                                        {domains.map(domain => (
                                            <option key={domain._id} value={domain._id}>
                                                {domain.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Spécialité *
                                    </label>
                                    <select
                                        name="specialtyId"
                                        required
                                        disabled={!formData.domainId}
                                        value={formData.specialtyId}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] bg-white disabled:bg-gray-100"
                                    >
                                        <option value="">
                                            {formData.domainId ? 'Sélectionner une spécialité' : 'Choisir un domaine d\'abord'}
                                        </option>
                                        {specialties.map(specialty => (
                                            <option key={specialty._id} value={specialty._id}>
                                                {specialty.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Diplôme *
                                    </label>
                                    <select
                                        name="degree"
                                        required
                                        value={formData.degree}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] bg-white"
                                    >
                                        <option value="LICENSE">Licence</option>
                                        <option value="MASTER">Master</option>
                                        <option value="ENGINEER">Ingénieur</option>
                                        <option value="DOCTORATE">Doctorat</option>
                                        <option value="OTHER">Autre</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Moyenne (GPA)
                                    </label>
                                    <input
                                        type="number"
                                        name="gpa"
                                        step="0.01"
                                        min="0"
                                        max="20"
                                        value={formData.gpa || ''}
                                        onChange={handleChange}
                                        placeholder="Ex: 14.5"
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>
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
                                    Formation en cours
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

                {/* Education List */}
                <div className="space-y-4">
                    {educationList.map((education) => (
                        <div key={education._id} className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-[#2d2d2d]">
                                        {education.degree} - {education.specialty?.name || 'Spécialité'}
                                    </h3>
                                    <p className="text-[#595959] mt-1">
                                        {education.establishment?.name || 'Établissement'}
                                    </p>
                                    <p className="text-sm text-[#595959] mt-1">
                                        {education.domain?.name || 'Domaine'}
                                    </p>
                                    <p className="text-sm text-[#595959] mt-2">
                                        {new Date(education.startDate).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                                        {' - '}
                                        {education.isCurrent
                                            ? 'En cours'
                                            : education.endDate
                                                ? new Date(education.endDate).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
                                                : 'Non spécifié'
                                        }
                                    </p>
                                    {education.gpa && (
                                        <p className="text-sm text-[#595959] mt-1">
                                            Moyenne: {education.gpa}/20
                                        </p>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEdit(education)}
                                        className="px-4 py-2 text-[#2557a7] font-bold hover:underline"
                                    >
                                        Modifier
                                    </button>
                                    <button
                                        onClick={() => handleDelete(education._id!)}
                                        className="px-4 py-2 text-red-600 font-bold hover:underline"
                                    >
                                        Supprimer
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {educationList.length === 0 && !isFormOpen && (
                        <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-12 text-center">
                            <p className="text-[#595959]">Aucune formation ajoutée pour le moment</p>
                            <p className="text-sm text-[#595959] mt-2">Cliquez sur "Ajouter une formation" pour commencer</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
