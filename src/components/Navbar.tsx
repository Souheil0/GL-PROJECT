'use client';

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
    const { user, logout, isAuthenticated } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    return (
        <nav className="border-b border-[#e4e2e0] bg-white">
            <div className="max-w-[1100px] mx-auto px-4">
                <div className="flex justify-between h-20 items-center">
                    {/* Left Side: Logo + Main Nav */}
                    <div className="flex items-center gap-6">
                        <Link href="/" className="flex items-center gap-2 mr-4">
                            <Image
                                src="/logo.png"
                                alt="DZ-Stagiaire Logo"
                                width={240}
                                height={80}
                                className="object-contain h-20 w-auto bg-transparent"
                                priority
                            />
                        </Link>

                        <div className="hidden md:flex items-center gap-6">
                            <Link href="/offers" className="text-[14px] font-medium text-[#2d2d2d] border-b-[3px] border-transparent hover:border-[#2557a7] py-[21px]">
                                Rechercher des offres
                            </Link>
                        </div>
                    </div>

                    {/* Right Side: Actions */}
                    <div className="flex items-center gap-6">
                        {isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                {user?.role === 'STUDENT' && (
                                    <Link
                                        href="/dashboard/student/cv"
                                        className="text-[14px] font-bold text-[#2d2d2d] hover:text-[#2557a7]"
                                    >
                                        Mon CV
                                    </Link>
                                )}
                                <Link
                                    href={user?.role === 'STUDENT' ? '/dashboard/student' : user?.role === 'COMPANY' ? '/dashboard/company' : '/dashboard/admin'}
                                    className="text-[14px] font-bold text-[#2d2d2d] hover:text-[#2557a7]"
                                >
                                    {user?.email}
                                </Link>
                                <div className="h-6 w-px bg-[#d4d2d0]"></div>
                                <button
                                    onClick={handleLogout}
                                    className="text-[14px] font-bold text-[#2557a7] hover:underline"
                                >
                                    Déconnexion
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="bg-[#2557a7] text-white text-[15px] font-bold px-6 py-2.5 rounded hover:bg-[#1a3f7a] transition-colors"
                                >
                                    Connexion
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
