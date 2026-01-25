'use client';

/**
 * Company Registration Page
 * 
 * Form for company account creation.
 */

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';
import Link from 'next/link';
import { ALGERIAN_WILAYAS } from '@/lib/validation';

export default function CompanyRegisterPage() {
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        companyName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        sector: '',
        city: '',
        wilaya: '',
    });

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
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
            await register(formData, UserRole.COMPANY);
        } catch (err: any) {
            setError(err.message || 'Une erreur est survenue lors de l\'inscription');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center pt-12 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="w-full max-w-[600px] space-y-8">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-[#2d2d2d]">
                        Créer un compte entreprise
                    </h2>
                    <p className="mt-2 text-base text-[#595959]">
                        Trouvez vos futurs talents dès aujourd'hui
                    </p>
                </div>

                <div className="bg-white mt-8">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 border border-red-200 p-4 rounded-md">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        )}

                        <div>
                            <label htmlFor="companyName" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                Nom de l'entreprise *
                            </label>
                            <input
                                id="companyName"
                                name="companyName"
                                type="text"
                                required
                                value={formData.companyName}
                                onChange={handleChange}
                                className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                Email professionnel *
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
                            <label htmlFor="sector" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                Secteur d'activité *
                            </label>
                            <input
                                id="sector"
                                name="sector"
                                type="text"
                                required
                                placeholder="Ex: Informatique, Industrie, Services..."
                                value={formData.sector}
                                onChange={handleChange}
                                className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="wilaya" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Wilaya *
                                </label>
                                <select
                                    id="wilaya"
                                    name="wilaya"
                                    required
                                    value={formData.wilaya}
                                    onChange={handleChange}
                                    className="block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base bg-white"
                                >
                                    <option value="">Sélectionner une wilaya</option>
                                    {ALGERIAN_WILAYAS.map((wilaya) => (
                                        <option key={wilaya} value={wilaya}>
                                            {wilaya}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="city" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Commune / Ville *
                                </label>
                                <input
                                    id="city"
                                    name="city"
                                    type="text"
                                    required
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                                />
                            </div>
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
