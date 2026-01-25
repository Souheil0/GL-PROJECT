'use client';

/**
 * Student Profile Page
 * 
 * Main profile editing page for students
 * Allows editing personal information, bio, and social links
 */

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface StudentProfile {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    dateOfBirth?: string;
    city?: string;
    wilaya?: string;
    bio?: string;
    portfolioUrl?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    isPublic: boolean;
    currentEstablishment?: { name: string };
    currentDomain?: { name: string };
    currentSpecialty?: { name: string };
    currentLevel: string;
    education: any[];
    experiences: any[];
    competencies: any[];
}

export default function StudentProfilePage() {
    const { user } = useAuth();
    const router = useRouter();
    const [profile, setProfile] = useState<StudentProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        dateOfBirth: '',
        city: '',
        wilaya: '',
        bio: '',
        portfolioUrl: '',
        githubUrl: '',
        linkedinUrl: '',
        isPublic: true,
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await fetch('/api/profile/student');
            if (response.ok) {
                const data = await response.json();
                const profileData = data.data;
                setProfile(profileData);

                // Populate form
                setFormData({
                    firstName: profileData.firstName || '',
                    lastName: profileData.lastName || '',
                    phone: profileData.phone || '',
                    dateOfBirth: profileData.dateOfBirth ? new Date(profileData.dateOfBirth).toISOString().split('T')[0] : '',
                    city: profileData.city || '',
                    wilaya: profileData.wilaya || '',
                    bio: profileData.bio || '',
                    portfolioUrl: profileData.portfolioUrl || '',
                    githubUrl: profileData.githubUrl || '',
                    linkedinUrl: profileData.linkedinUrl || '',
                    isPublic: profileData.isPublic ?? true,
                });
            }
        } catch (err) {
            console.error('Failed to fetch profile:', err);
            setError('Impossible de charger le profil');
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsSaving(true);

        try {
            const response = await fetch('/api/profile/student', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setSuccess('Profil mis à jour avec succès !');
                await fetchProfile();
            } else {
                const data = await response.json();
                setError(data.error?.message || 'Erreur lors de la mise à jour');
            }
        } catch (err) {
            setError('Erreur de connexion au serveur');
        } finally {
            setIsSaving(false);
        }
    };

    const calculateCompleteness = () => {
        if (!profile) return 0;

        let completed = 0;
        const total = 10;

        if (profile.firstName && profile.lastName) completed++;
        if (profile.phone) completed++;
        if (profile.bio) completed++;
        if (profile.city && profile.wilaya) completed++;
        if (profile.portfolioUrl || profile.githubUrl || profile.linkedinUrl) completed++;
        if (profile.education && profile.education.length > 0) completed += 2;
        if (profile.experiences && profile.experiences.length > 0) completed += 2;
        if (profile.competencies && profile.competencies.length > 0) completed++;

        return Math.round((completed / total) * 100);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2557a7]"></div>
            </div>
        );
    }

    const completeness = calculateCompleteness();

    return (
        <div className="min-h-screen bg-[#f3f2f1] pb-12">
            {/* Header */}
            <div className="bg-white border-b border-[#e4e2e0] mb-8">
                <div className="max-w-[1100px] mx-auto px-4 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-[#2d2d2d]">Mon Profil</h1>
                            <p className="text-[#595959] mt-1">Gérez vos informations personnelles et votre CV</p>
                        </div>
                        <Link
                            href="/dashboard/student"
                            className="px-4 py-2 text-[#2557a7] font-bold hover:underline"
                        >
                            ← Retour au tableau de bord
                        </Link>
                    </div>

                    {/* Completeness Indicator */}
                    <div className="mt-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-bold text-[#2d2d2d]">Complétude du profil</span>
                            <span className="text-sm font-bold text-[#2557a7]">{completeness}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-[#2557a7] h-2 rounded-full transition-all duration-300"
                                style={{ width: `${completeness}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                {/* Navigation Tabs */}
                <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] mb-6">
                    <div className="flex border-b border-[#e4e2e0]">
                        <Link
                            href="/dashboard/student/profile"
                            className="px-6 py-4 font-bold text-[#2557a7] border-b-2 border-[#2557a7]"
                        >
                            Informations personnelles
                        </Link>
                        <Link
                            href="/dashboard/student/profile/education"
                            className="px-6 py-4 font-bold text-[#595959] hover:text-[#2557a7] border-b-2 border-transparent hover:border-[#2557a7]"
                        >
                            Formation ({profile?.education?.length || 0})
                        </Link>
                        <Link
                            href="/dashboard/student/profile/experience"
                            className="px-6 py-4 font-bold text-[#595959] hover:text-[#2557a7] border-b-2 border-transparent hover:border-[#2557a7]"
                        >
                            Expériences ({profile?.experiences?.length || 0})
                        </Link>
                        <Link
                            href="/dashboard/student/profile/competencies"
                            className="px-6 py-4 font-bold text-[#595959] hover:text-[#2557a7] border-b-2 border-transparent hover:border-[#2557a7]"
                        >
                            Compétences ({profile?.competencies?.length || 0})
                        </Link>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-8">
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

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Personal Information */}
                        <div>
                            <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Informations personnelles</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Prénom *
                                    </label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        required
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Nom *
                                    </label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        required
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Téléphone *
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="dateOfBirth" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Date de naissance
                                    </label>
                                    <input
                                        type="date"
                                        id="dateOfBirth"
                                        name="dateOfBirth"
                                        value={formData.dateOfBirth}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="wilaya" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Wilaya
                                    </label>
                                    <input
                                        type="text"
                                        id="wilaya"
                                        name="wilaya"
                                        value={formData.wilaya}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="city" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Ville
                                    </label>
                                    <input
                                        type="text"
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Bio */}
                        <div>
                            <label htmlFor="bio" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                Biographie
                            </label>
                            <textarea
                                id="bio"
                                name="bio"
                                rows={4}
                                value={formData.bio}
                                onChange={handleChange}
                                placeholder="Parlez de vous, vos objectifs de carrière, vos passions..."
                                className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                            />
                        </div>

                        {/* Links */}
                        <div>
                            <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Liens professionnels</h2>

                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="portfolioUrl" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        Portfolio
                                    </label>
                                    <input
                                        type="url"
                                        id="portfolioUrl"
                                        name="portfolioUrl"
                                        value={formData.portfolioUrl}
                                        onChange={handleChange}
                                        placeholder="https://monportfolio.com"
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="githubUrl" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        GitHub
                                    </label>
                                    <input
                                        type="url"
                                        id="githubUrl"
                                        name="githubUrl"
                                        value={formData.githubUrl}
                                        onChange={handleChange}
                                        placeholder="https://github.com/username"
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="linkedinUrl" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                        LinkedIn
                                    </label>
                                    <input
                                        type="url"
                                        id="linkedinUrl"
                                        name="linkedinUrl"
                                        value={formData.linkedinUrl}
                                        onChange={handleChange}
                                        placeholder="https://linkedin.com/in/username"
                                        className="w-full px-3 py-3 border border-[#d4d2d0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2557a7]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Privacy */}
                        <div className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                id="isPublic"
                                name="isPublic"
                                checked={formData.isPublic}
                                onChange={handleChange}
                                className="w-5 h-5 text-[#2557a7] border-[#d4d2d0] rounded focus:ring-2 focus:ring-[#2557a7]"
                            />
                            <label htmlFor="isPublic" className="text-sm text-[#2d2d2d]">
                                Rendre mon profil visible aux recruteurs
                            </label>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={isSaving}
                                className="w-full md:w-auto px-8 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#0f4094] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSaving ? 'Enregistrement...' : 'Enregistrer les modifications'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}
