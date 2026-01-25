'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await login(email, password);
        } catch (err: any) {
            setError(err.message || 'Une erreur est survenue lors de la connexion');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center pt-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-[400px] space-y-8">
                <div className="text-center">
                    <Link href="/" className="flex justify-center mb-6">
                        <Image
                            src="/logo.png"
                            alt="DZ-Stagiaire Logo"
                            width={400}
                            height={140}
                            className="object-contain h-[140px] w-auto"
                            priority
                        />
                    </Link>
                    <h2 className="text-2xl font-bold text-[#2d2d2d]">
                        Prêt pour la prochaine étape ?
                    </h2>
                    <p className="mt-2 text-base text-[#595959]">
                        Créez un compte ou connectez-vous.
                    </p>
                </div>

                <div className="bg-white mt-8">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 border border-red-200 p-4 rounded-md">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-sm text-red-700">{error}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="space-y-4">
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
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-bold text-[#2d2d2d] mb-1">
                                    Mot de passe *
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full px-3 py-3 border border-[#d4d2d0] rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2557a7] focus:border-transparent sm:text-base"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-[#2557a7] focus:ring-[#2557a7] border-gray-300 rounded"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-[#2d2d2d]">
                                    Se souvenir de moi
                                </label>
                            </div>

                            <div className="text-sm">
                                <a href="#" className="font-bold text-[#2557a7] hover:underline">
                                    Mot de passe oublié ?
                                </a>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-bold text-white bg-[#2557a7] hover:bg-[#0f4094] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2557a7] ${isLoading ? 'opacity-75 cursor-not-allowed' : ''
                                    }`}
                            >
                                {isLoading ? 'Connexion...' : 'Se connecter'}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">
                                    Nouveau sur DZ-Stagiaire ?
                                </span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <Link
                                href="/register"
                                className="w-full flex justify-center py-3 px-4 border border-[#2d2d2d] rounded-lg shadow-sm text-base font-bold text-[#2d2d2d] bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d2d2d]"
                            >
                                Créer un compte
                            </Link>
                        </div>
                    </div>

                    {/* Demo Accounts - Kept for convenience but styled simply */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <p className="text-xs text-center text-gray-400 mb-4">Comptes de démonstration</p>
                        <div className="flex gap-2 justify-center">
                            <button
                                onClick={() => { setEmail('etudiant@estin.dz'); setPassword('password123'); }}
                                className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded hover:bg-gray-200"
                            >
                                Étudiant
                            </button>
                            <button
                                onClick={() => { setEmail('recruteur@company.com'); setPassword('password123'); }}
                                className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded hover:bg-gray-200"
                            >
                                Entreprise
                            </button>
                            <button
                                onClick={() => { setEmail('admin@dz-stagiaire.com'); setPassword('password123'); }}
                                className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded hover:bg-gray-200"
                            >
                                Admin
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
