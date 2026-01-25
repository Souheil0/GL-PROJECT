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

    // Hardcoded establishments
    const [establishments] = useState<Establishment[]>([
        { _id: '1', name: "Université des Sciences et de la Technologie Houari Boumediene (USTHB)", city: "Bab Ezzouar" },
        { _id: '2', name: "Université d'Alger 1 - Benyoucef Benkhedda", city: "Alger Centre" },
        { _id: '3', name: "Université d'Alger 2 - Abou El Kacem Saâdallah", city: "Bouzareah" },
        { _id: '4', name: "Université d'Alger 3", city: "Dely Brahim" },
        { _id: '5', name: "École Nationale Supérieure d'Informatique (ESI)", city: "Oued Smar" },
        { _id: '6', name: "École Supérieure d'Informatique (ESI-SBA)", city: "Sidi Bel Abbès" },
        { _id: '7', name: "École Nationale Polytechnique (ENP)", city: "El Harrach" },
        { _id: '8', name: "École des Hautes Études Commerciales (HEC Alger)", city: "Kouba" },
        { _id: '9', name: "Université Ferhat Abbas - Sétif 1", city: "Sétif" },
        { _id: '10', name: "Université des Frères Mentouri - Constantine 1", city: "Constantine" },
        { _id: '11', name: "Université Mohamed Khider - Biskra", city: "Biskra" },
        { _id: '12', name: "Université Badji Mokhtar - Annaba", city: "Annaba" },
        { _id: '13', name: "Université Abou Bekr Belkaïd - Tlemcen", city: "Tlemcen" },
        { _id: '14', name: "Université d'Oran 1 - Ahmed Ben Bella", city: "Oran" },
        { _id: '15', name: "Université d'Oran 2 - Mohamed Benahmed", city: "Oran" },
        { _id: '16', name: "Université de Béjaïa - Abderrahmane Mira", city: "Béjaïa" },
        { _id: '17', name: "Université Mouloud Mammeri - Tizi Ouzou", city: "Tizi Ouzou" },
        { _id: '18', name: "Université Djillali Liabes - Sidi Bel Abbès", city: "Sidi Bel Abbès" },
        { _id: '19', name: "Université Dr. Moulay Tahar - Saïda", city: "Saïda" },
        { _id: '20', name: "Université de Médéa - Yahia Farès", city: "Médéa" },
        { _id: '21', name: "Université de Blida 1 - Saad Dahlab", city: "Blida" },
        { _id: '22', name: "Université de Boumerdès - M'Hamed Bougara", city: "Boumerdès" },
        { _id: '23', name: "Université de Chlef - Hassiba Benbouali", city: "Chlef" },
        { _id: '24', name: "Université de Batna 1 - Hadj Lakhdar", city: "Batna" },
        { _id: '25', name: "Université de Batna 2 - Mostefa Ben Boulaïd", city: "Batna" },
        { _id: '26', name: "Université de Constantine 2 - Abdelhamid Mehri", city: "Constantine" },
        { _id: '27', name: "Université de Constantine 3 - Salah Bounider", city: "Constantine" },
        { _id: '28', name: "Université de Blida 2 - Lounici Ali", city: "El Affroun" },
        { _id: '29', name: "École Supérieure en Sciences et Technologies de l'Informatique et du Numérique (ESTIN)", city: "Amizour" },
    ]);

    // Hardcoded domains
    const [domains] = useState<Domain[]>([
        { _id: 'ST', name: "Sciences et Technologies" },
        { _id: 'GE', name: "Génie Électrique" },
        { _id: 'SECG', name: "Sciences Économiques, Commerciales et de Gestion" },
        { _id: 'MATH', name: "Mathématiques" },
        { _id: 'GM', name: "Génie Mécanique" },
        { _id: 'ARCH', name: "Architecture et Urbanisme" },
        { _id: 'DSP', name: "Droit et Sciences Politiques" },
        { _id: 'SNV', name: "Sciences de la Nature et de la Vie" },
    ]);

    // Hardcoded specialties by domain
    const allSpecialties: Record<string, Specialty[]> = {
        'ST': [
            { _id: 'GL', name: "Génie Logiciel" },
            { _id: 'SI', name: "Systèmes d'Information" },
            { _id: 'IA', name: "Intelligence Artificielle" },
            { _id: 'RSD', name: "Réseaux et Systèmes Distribués" },
            { _id: 'SEC', name: "Sécurité Informatique" },
            { _id: 'INFO', name: "Informatique Générale" },
            { _id: 'SE', name: "Systèmes Embarqués" },
            { _id: 'DS', name: "Science des Données" },
            { _id: 'CLOUD', name: "Cloud Computing" },
            { _id: 'WEB', name: "Développement Web et Mobile" },
        ],
        'GE': [
            { _id: 'AUTO', name: "Automatique" },
            { _id: 'ELEC', name: "Électronique" },
            { _id: 'ELTR', name: "Électrotechnique" },
            { _id: 'TELEC', name: "Télécommunications" },
        ],
        'SECG': [
            { _id: 'FC', name: "Finance et Comptabilité" },
            { _id: 'MNG', name: "Management" },
            { _id: 'MKT', name: "Marketing" },
            { _id: 'ECO', name: "Économie" },
        ],
        'MATH': [
            { _id: 'MA', name: "Mathématiques Appliquées" },
            { _id: 'RO', name: "Recherche Opérationnelle" },
            { _id: 'STAT', name: "Statistiques" },
        ],
        'GM': [
            { _id: 'GI', name: "Génie Industriel" },
            { _id: 'EN', name: "Énergétique" },
            { _id: 'CM', name: "Construction Mécanique" },
        ],
        'ARCH': [
            { _id: 'ARCH', name: "Architecture" },
            { _id: 'URB', name: "Urbanisme" },
        ],
        'DSP': [
            { _id: 'DP', name: "Droit Public" },
            { _id: 'DPR', name: "Droit Privé" },
            { _id: 'SP', name: "Sciences Politiques" },
        ],
        'SNV': [
            { _id: 'BIO', name: "Biologie" },
            { _id: 'AGRO', name: "Agronomie" },
            { _id: 'BIOT', name: "Biotechnologie" },
            { _id: 'ALIM', name: "Sciences Alimentaires" },
        ],
    };

    const [specialties, setSpecialties] = useState<Specialty[]>([]);

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Update specialties when domain changes
    useEffect(() => {
        if (formData.currentDomainId) {
            setSpecialties(allSpecialties[formData.currentDomainId] || []);
        } else {
            setSpecialties([]);
        }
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
