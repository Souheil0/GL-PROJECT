'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center pt-16 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-[800px] text-center mb-12">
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
                <h1 className="text-3xl font-bold text-[#2d2d2d] mb-4">
                    Créer un compte
                </h1>
                <p className="text-[#595959] text-lg">
                    Choisissez le type de compte qui vous correspond.
                </p>
            </div>

            <div className="w-full max-w-[800px] grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Student Card */}
                <Link
                    href="/register/student"
                    className="group relative flex flex-col items-center p-8 border border-[#d4d2d0] rounded-xl hover:border-[#2557a7] hover:shadow-md transition-all bg-white text-center"
                >
                    <div className="w-16 h-16 bg-[#f2f7ff] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#2557a7] transition-colors">
                        <svg className="w-8 h-8 text-[#2557a7] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-[#2d2d2d] mb-2">Je suis Étudiant</h3>
                    <p className="text-[#595959]">
                        Trouvez votre stage, PFE ou premier emploi parmi des milliers d'offres.
                    </p>
                    <span className="mt-6 px-6 py-2 border border-[#2557a7] text-[#2557a7] font-bold rounded-full group-hover:bg-[#2557a7] group-hover:text-white transition-colors">
                        S'inscrire
                    </span>
                </Link>

                {/* Company Card */}
                <Link
                    href="/register/company"
                    className="group relative flex flex-col items-center p-8 border border-[#d4d2d0] rounded-xl hover:border-[#2557a7] hover:shadow-md transition-all bg-white text-center"
                >
                    <div className="w-16 h-16 bg-[#f2f7ff] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#2557a7] transition-colors">
                        <svg className="w-8 h-8 text-[#2557a7] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-[#2d2d2d] mb-2">Je suis Recruteur</h3>
                    <p className="text-[#595959]">
                        Publiez vos offres et trouvez les meilleurs talents pour votre entreprise.
                    </p>
                    <span className="mt-6 px-6 py-2 border border-[#2557a7] text-[#2557a7] font-bold rounded-full group-hover:bg-[#2557a7] group-hover:text-white transition-colors">
                        Publier une offre
                    </span>
                </Link>
            </div>

            <div className="mt-12 text-center">
                <p className="text-[#595959]">
                    Vous avez déjà un compte ?{' '}
                    <Link href="/login" className="font-bold text-[#2557a7] hover:underline">
                        Connectez-vous
                    </Link>
                </p>
            </div>
        </div>
    );
}
