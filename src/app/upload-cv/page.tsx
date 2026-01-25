'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function UploadCVLandingPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="bg-[#f3f2f1] py-16">
                <div className="max-w-[1100px] mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <h1 className="text-4xl md:text-5xl font-bold text-[#2d2d2d] mb-6">
                                Déposez votre CV et faites-vous repérer
                            </h1>
                            <p className="text-xl text-[#595959] mb-8">
                                Créez votre profil, téléchargez votre CV et laissez les recruteurs venir à vous.
                                Plus de 500 entreprises recrutent sur DZ-Stagiaire.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="/register?type=student"
                                    className="px-8 py-4 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#1a3f7a] transition-colors text-center"
                                >
                                    Créer un compte étudiant
                                </Link>
                                <Link
                                    href="/login"
                                    className="px-8 py-4 bg-white text-[#2557a7] font-bold rounded-lg border border-[#2557a7] hover:bg-blue-50 transition-colors text-center"
                                >
                                    Déjà inscrit ? Connexion
                                </Link>
                            </div>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <div className="relative w-full max-w-[400px] aspect-[3/4] bg-white rounded-xl shadow-xl p-6 border border-[#e4e2e0] rotate-3 hover:rotate-0 transition-transform duration-500">
                                {/* Mock CV Preview */}
                                <div className="space-y-4">
                                    <div className="flex gap-4">
                                        <div className="w-16 h-16 bg-[#f3f2f1] rounded-full"></div>
                                        <div className="flex-1 space-y-2">
                                            <div className="h-4 bg-[#2d2d2d] rounded w-3/4"></div>
                                            <div className="h-3 bg-[#595959] rounded w-1/2"></div>
                                        </div>
                                    </div>
                                    <div className="h-px bg-[#e4e2e0] my-4"></div>
                                    <div className="space-y-2">
                                        <div className="h-3 bg-[#f3f2f1] rounded w-full"></div>
                                        <div className="h-3 bg-[#f3f2f1] rounded w-full"></div>
                                        <div className="h-3 bg-[#f3f2f1] rounded w-5/6"></div>
                                    </div>
                                    <div className="space-y-2 mt-6">
                                        <div className="h-4 bg-[#2557a7] rounded w-1/3 mb-2"></div>
                                        <div className="h-3 bg-[#f3f2f1] rounded w-full"></div>
                                        <div className="h-3 bg-[#f3f2f1] rounded w-full"></div>
                                    </div>
                                    <div className="space-y-2 mt-6">
                                        <div className="h-4 bg-[#2557a7] rounded w-1/3 mb-2"></div>
                                        <div className="h-3 bg-[#f3f2f1] rounded w-full"></div>
                                        <div className="h-3 bg-[#f3f2f1] rounded w-full"></div>
                                    </div>
                                </div>

                                <div className="absolute -right-4 -bottom-4 bg-[#058527] text-white px-4 py-2 rounded-lg font-bold shadow-lg flex items-center gap-2 animate-bounce">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    CV Vérifié
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-16 max-w-[1100px] mx-auto px-4">
                <h2 className="text-3xl font-bold text-[#2d2d2d] text-center mb-12">Pourquoi déposer votre CV ?</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center p-6">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-[#2557a7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-[#2d2d2d] mb-3">Visibilité maximale</h3>
                        <p className="text-[#595959]">
                            Votre profil devient visible pour des centaines de recruteurs à la recherche de talents comme vous.
                        </p>
                    </div>

                    <div className="text-center p-6">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-[#2557a7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-[#2d2d2d] mb-3">Candidature en 1 clic</h3>
                        <p className="text-[#595959]">
                            Plus besoin de remplir des formulaires interminables. Postulez aux offres directement avec votre CV.
                        </p>
                    </div>

                    <div className="text-center p-6">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-[#2557a7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-[#2d2d2d] mb-3">Matching intelligent</h3>
                        <p className="text-[#595959]">
                            Recevez des recommandations d'offres qui correspondent parfaitement à vos compétences et votre profil.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
