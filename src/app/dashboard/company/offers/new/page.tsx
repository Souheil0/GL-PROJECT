'use client';

/**
 * Create New Offer Page
 * 
 * Page for companies to create new job/internship offers.
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NewOfferPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        type: 'STAGE',
        domain: '',
        specialty: '',
        description: '',
        requirements: '',
        duration: '',
        location: '',
        wilaya: '',
        salary: '',
        startDate: '',
        applicationDeadline: '',
        requiredCompetencies: [] as string[],
        targetedEstablishments: [] as string[],
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            // Prepare data with defaults for optional fields
            const offerData = {
                ...formData,
                city: formData.location, // Use location as city if not provided separately
                isRemote: false,
                isTargeted: false,
                requiredSpecialtyIds: [],
                requiredCompetencyIds: [],
                targetEstablishmentIds: [],
            };

            const response = await fetch('/api/offers', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(offerData),
            });

            if (response.ok) {
                alert('Offre publiée avec succès !');
                router.push('/dashboard/company');
            } else {
                const data = await response.json();
                setError(data.error?.message || 'Erreur lors de la création de l\'offre');
            }
        } catch (err) {
            setError('Une erreur est survenue');
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="min-h-screen bg-[#f3f2f1]">
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/dashboard/company"
                        className="text-[#2557a7] hover:underline font-bold mb-4 inline-block"
                    >
                        ← Retour au tableau de bord
                    </Link>
                    <h1 className="text-3xl font-bold text-[#2d2d2d]">Publier une nouvelle offre</h1>
                    <p className="text-[#595959] mt-2">Remplissez les informations ci-dessous pour créer votre offre</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-8">
                    {error && (
                        <div className="mb-6 bg-red-50 border border-red-200 p-4 rounded-lg">
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    )}

                    {/* Basic Information */}
                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Informations générales</h2>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="title" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Titre de l'offre *
                                </label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    required
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                    placeholder="Ex: Stage en développement web"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="type" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Type d'offre *
                                    </label>
                                    <select
                                        id="type"
                                        name="type"
                                        required
                                        value={formData.type}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                    >
                                        <option value="STAGE">Stage</option>
                                        <option value="PFE">PFE</option>
                                        <option value="EMPLOI">Emploi</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="duration" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Durée
                                    </label>
                                    <input
                                        type="text"
                                        id="duration"
                                        name="duration"
                                        value={formData.duration}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                        placeholder="Ex: 6 mois"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="domain" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Domaine *
                                    </label>
                                    <input
                                        type="text"
                                        id="domain"
                                        name="domain"
                                        required
                                        value={formData.domain}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                        placeholder="Ex: Informatique"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="specialty" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Spécialité
                                    </label>
                                    <input
                                        type="text"
                                        id="specialty"
                                        name="specialty"
                                        value={formData.specialty}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                        placeholder="Ex: Développement web"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Description</h2>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="description" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Description de l'offre *
                                </label>
                                <textarea
                                    id="description"
                                    name="description"
                                    required
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={6}
                                    className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                    placeholder="Décrivez les missions et responsabilités..."
                                />
                            </div>

                            <div>
                                <label htmlFor="requirements" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Profil recherché *
                                </label>
                                <textarea
                                    id="requirements"
                                    name="requirements"
                                    required
                                    value={formData.requirements}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                    placeholder="Compétences requises, niveau d'études..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Location & Dates */}
                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Localisation et dates</h2>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="location" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Lieu *
                                    </label>
                                    <input
                                        type="text"
                                        id="location"
                                        name="location"
                                        required
                                        value={formData.location}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                        placeholder="Ex: Alger Centre"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="wilaya" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Wilaya *
                                    </label>
                                    <input
                                        type="text"
                                        id="wilaya"
                                        name="wilaya"
                                        required
                                        value={formData.wilaya}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                        placeholder="Ex: Alger"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="startDate" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Date de début
                                    </label>
                                    <input
                                        type="date"
                                        id="startDate"
                                        name="startDate"
                                        value={formData.startDate}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="applicationDeadline" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Date limite de candidature
                                    </label>
                                    <input
                                        type="date"
                                        id="applicationDeadline"
                                        name="applicationDeadline"
                                        value={formData.applicationDeadline}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="salary" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Rémunération (optionnel)
                                </label>
                                <input
                                    type="text"
                                    id="salary"
                                    name="salary"
                                    value={formData.salary}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent"
                                    placeholder="Ex: 30 000 DA/mois"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 pt-6 border-t border-[#d4d2d0]">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 py-3 px-6 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2557a7] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {isLoading ? 'Publication en cours...' : 'Publier l\'offre'}
                        </button>
                        <Link
                            href="/dashboard/company"
                            className="px-6 py-3 border border-[#d4d2d0] text-[#2d2d2d] font-bold rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d2d2d] transition-colors text-center"
                        >
                            Annuler
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
