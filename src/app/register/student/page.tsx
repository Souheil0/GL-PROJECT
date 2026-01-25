'use client';

/**
 * Student Registration Page
 * 
 * Form for student account creation.
 */

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';
import Link from 'next/link';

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

export default function StudentRegisterPage() {
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        currentEstablishmentId: '',
        currentDomainId: '',
        currentSpecialtyId: '',
        currentLevel: 'L1',
    });

    const [establishments, setEstablishments] = useState<Establishment[]>([]);
    const [domains, setDomains] = useState<Domain[]>([]);
    const [specialties, setSpecialties] = useState<Specialty[]>([]);

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(true);

    // Fetch initial data (Establishments and Domains)
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [estRes, domRes] = await Promise.all([
                    fetch('/api/data/establishments'),
                    fetch('/api/data/domains')
                ]);

                const estData = await estRes.json();
                const domData = await domRes.json();

                if (estData.success) setEstablishments(estData.data.establishments);
                if (domData.success) setDomains(domData.data.domains);
            } catch (err) {
                console.error('Failed to fetch registration data', err);
                setError('Impossible de charger les données du formulaire. Veuillez rafraîchir la page.');
            } finally {
                setIsLoadingData(false);
            }
        };

        fetchData();
    }, []);

    // Fetch specialties when domain changes
    useEffect(() => {
        const fetchSpecialties = async () => {
            if (!formData.currentDomainId) {
                setSpecialties([]);
                return;
            }

            try {
                const res = await fetch(`/api/data/specialties?domainId=${formData.currentDomainId}`);
                const data = await res.json();
                if (data.success) {
                    setSpecialties(data.data.specialties);
                }
            } catch (err) {
                console.error('Failed to fetch specialties', err);
            }
        };

        fetchSpecialties();
    }, [formData.currentDomainId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
            // Reset specialty if domain changes
            ...(name === 'currentDomainId' ? { currentSpecialtyId: '' } : {})
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Les mots de passe ne correspondent pas');
            return;
        }

        setIsLoading(true);

        try {
            await register(formData, UserRole.STUDENT);
        } catch (err: any) {
            setError(err.message || 'Une erreur est survenue lors de l\'inscription');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoadingData) {
        return (
            <div className="min-h-screen bg-white flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2557a7]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white flex flex-col items-center pt-12 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="w-full max-w-[600px] space-y-8">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-[#2d2d2d]">
                        Créer un compte étudiant
                    </h2>
                    <p className="mt-2 text-base text-[#595959]">
                        Rejoignez la communauté des talents de demain
                    </p>
                </div>

                <div className="bg-white mt-8">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 border border-red-200 p-4 rounded-md">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Prénom *
                                </label>
                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    required
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                                />
                            </div>
                            <div>
                                <label htmlFor="lastName" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Nom *
                                </label>
                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    required
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                Adresse email *
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                Téléphone *
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                required
                                placeholder="0555..."
                                value={formData.phone}
                                onChange={handleChange}
                                className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                            />
                        </div>

                        <div>
                            <label htmlFor="currentEstablishmentId" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                Université / École *
                            </label>
                            <select
                                id="currentEstablishmentId"
                                name="currentEstablishmentId"
                                required
                                value={formData.currentEstablishmentId}
                                onChange={handleChange}
                                className="block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base bg-white"
                            >
                                <option value="">Sélectionner votre établissement</option>
                                {establishments.map((est) => (
                                    <option key={est._id} value={est._id}>
                                        {est.name} ({est.city})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="currentDomainId" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Domaine d'étude *
                                </label>
                                <select
                                    id="currentDomainId"
                                    name="currentDomainId"
                                    required
                                    value={formData.currentDomainId}
                                    onChange={handleChange}
                                    className="block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base bg-white"
                                >
                                    <option value="">Sélectionner un domaine</option>
                                    {domains.map((domain) => (
                                        <option key={domain._id} value={domain._id}>
                                            {domain.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="currentSpecialtyId" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Spécialité *
                                </label>
                                <select
                                    id="currentSpecialtyId"
                                    name="currentSpecialtyId"
                                    required
                                    disabled={!formData.currentDomainId}
                                    value={formData.currentSpecialtyId}
                                    onChange={handleChange}
                                    className="block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base bg-white disabled:bg-gray-100 disabled:text-gray-500"
                                >
                                    <option value="">
                                        {formData.currentDomainId ? 'Sélectionner une spécialité' : 'Choisir un domaine d\'abord'}
                                    </option>
                                    {specialties.map((specialty) => (
                                        <option key={specialty._id} value={specialty._id}>
                                            {specialty.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="currentLevel" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                Niveau d'étude actuel *
                            </label>
                            <select
                                id="currentLevel"
                                name="currentLevel"
                                required
                                value={formData.currentLevel}
                                onChange={handleChange}
                                className="block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base bg-white"
                            >
                                <option value="L1">Licence 1 (L1)</option>
                                <option value="L2">Licence 2 (L2)</option>
                                <option value="L3">Licence 3 (L3)</option>
                                <option value="M1">Master 1 (M1)</option>
                                <option value="M2">Master 2 (M2)</option>
                                <option value="DOCTORATE">Doctorat</option>
                                <option value="OTHER">Autre</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="password" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Mot de passe *
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                                />
                                <p className="mt-1 text-xs text-gray-500">
                                    Min. 8 caractères, 1 majuscule, 1 chiffre
                                </p>
                            </div>
                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Confirmer le mot de passe *
                                </label>
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-bold text-white bg-[#2557a7] hover:bg-[#0f4094] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2557a7] ${isLoading ? 'opacity-75 cursor-not-allowed' : ''
                                    }`}
                            >
                                {isLoading ? 'Inscription...' : 'S\'inscrire'}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-[#595959]">
                            Déjà inscrit ?{' '}
                            <Link href="/login" className="font-bold text-[#2557a7] hover:underline">
                                Se connecter
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
