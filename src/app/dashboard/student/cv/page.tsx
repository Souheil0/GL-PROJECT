'use client';

/**
 * CV Upload Page for Students
 * 
 * Allows students to upload their CV (PDF format)
 * Features: drag & drop, file preview, CV parsing, and profile update
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface CVData {
    fileName: string;
    fileSize: number;
    uploadedAt: Date;
    fileUrl: string;
}

export default function CVUploadPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [currentCV, setCurrentCV] = useState<CVData | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    useEffect(() => {
        // Fetch current CV if exists
        fetchCurrentCV();
    }, []);

    const fetchCurrentCV = async () => {
        try {
            const response = await fetch('/api/profile/student/cv');
            if (response.ok) {
                const data = await response.json();
                if (data.cv) {
                    setCurrentCV(data.cv);
                }
            }
        } catch (error) {
            console.error('Failed to fetch CV:', error);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelection(files[0]);
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            handleFileSelection(files[0]);
        }
    };

    const handleFileSelection = (file: File) => {
        setError(null);
        setSuccess(null);

        // Validate file type
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!allowedTypes.includes(file.type)) {
            setError('Format de fichier non supporté. Veuillez utiliser PDF, DOC ou DOCX.');
            return;
        }

        // Validate file size (max 5MB)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            setError('Le fichier est trop volumineux. Taille maximale: 5MB.');
            return;
        }

        setSelectedFile(file);
    };

    const handleUpload = async () => {
        if (!selectedFile) return;

        setIsUploading(true);
        setError(null);
        setSuccess(null);
        setUploadProgress(0);

        try {
            const formData = new FormData();
            formData.append('cv', selectedFile);

            // Simulate upload progress
            const progressInterval = setInterval(() => {
                setUploadProgress(prev => {
                    if (prev >= 90) {
                        clearInterval(progressInterval);
                        return 90;
                    }
                    return prev + 10;
                });
            }, 200);

            const response = await fetch('/api/profile/student/cv', {
                method: 'POST',
                body: formData,
            });

            clearInterval(progressInterval);
            setUploadProgress(100);

            if (response.ok) {
                const data = await response.json();
                setSuccess('CV téléchargé avec succès !');
                setCurrentCV(data.cv);
                setSelectedFile(null);

                // Refresh after 2 seconds
                setTimeout(() => {
                    fetchCurrentCV();
                }, 2000);
            } else {
                const errorData = await response.json();
                setError(errorData.error || 'Échec du téléchargement du CV');
            }
        } catch (error) {
            console.error('Upload error:', error);
            setError('Une erreur est survenue lors du téléchargement');
        } finally {
            setIsUploading(false);
            setTimeout(() => setUploadProgress(0), 1000);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer votre CV ?')) {
            return;
        }

        try {
            const response = await fetch('/api/profile/student/cv', {
                method: 'DELETE',
            });

            if (response.ok) {
                setSuccess('CV supprimé avec succès');
                setCurrentCV(null);
            } else {
                setError('Échec de la suppression du CV');
            }
        } catch (error) {
            console.error('Delete error:', error);
            setError('Une erreur est survenue lors de la suppression');
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    return (
        <div className="min-h-screen bg-[#f3f2f1] pb-12">
            {/* Header Section */}
            <div className="bg-white border-b border-[#e4e2e0] mb-8">
                <div className="max-w-[1100px] mx-auto px-4 py-8">
                    <div className="flex items-center gap-4 mb-4">
                        <button
                            onClick={() => router.back()}
                            className="text-[#2557a7] hover:text-[#1a3f7a] font-medium flex items-center gap-2 transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                            Retour
                        </button>
                    </div>
                    <h1 className="text-2xl font-bold text-[#2d2d2d]">Mon CV</h1>
                    <p className="text-[#595959] mt-1">Importez ou mettez à jour votre CV</p>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-[1100px] mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Upload Section */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <h2 className="text-xl font-bold text-[#2d2d2d] mb-6">Télécharger un nouveau CV</h2>

                        {/* Drag & Drop Zone */}
                        <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${isDragging
                                    ? 'border-[#2557a7] bg-blue-50'
                                    : 'border-[#d4d2d0] hover:border-[#2557a7]'
                                }`}
                        >
                            <div className="flex flex-col items-center gap-4">
                                <svg
                                    className={`w-16 h-16 ${isDragging ? 'text-[#2557a7]' : 'text-[#595959]'}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                    />
                                </svg>

                                <div>
                                    <p className="text-[#2d2d2d] font-medium mb-2">
                                        Glissez-déposez votre CV ici
                                    </p>
                                    <p className="text-sm text-[#595959] mb-4">ou</p>
                                    <label className="inline-block px-6 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#1a3f7a] transition-colors cursor-pointer">
                                        Parcourir les fichiers
                                        <input
                                            type="file"
                                            accept=".pdf,.doc,.docx"
                                            onChange={handleFileInput}
                                            className="hidden"
                                        />
                                    </label>
                                </div>

                                <p className="text-xs text-[#595959]">
                                    Formats acceptés: PDF, DOC, DOCX (max 5MB)
                                </p>
                            </div>
                        </div>

                        {/* Selected File Preview */}
                        {selectedFile && (
                            <div className="mt-6 p-4 bg-[#f3f2f1] rounded-lg border border-[#d4d2d0]">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <svg className="w-8 h-8 text-[#2557a7]" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                                        </svg>
                                        <div>
                                            <p className="font-medium text-[#2d2d2d]">{selectedFile.name}</p>
                                            <p className="text-sm text-[#595959]">{formatFileSize(selectedFile.size)}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setSelectedFile(null)}
                                        className="text-[#a40000] hover:text-[#7a0000] transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Upload Progress */}
                                {isUploading && (
                                    <div className="mb-4">
                                        <div className="w-full bg-[#e4e2e0] rounded-full h-2">
                                            <div
                                                className="bg-[#2557a7] h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${uploadProgress}%` }}
                                            />
                                        </div>
                                        <p className="text-sm text-[#595959] mt-2 text-center">
                                            Téléchargement en cours... {uploadProgress}%
                                        </p>
                                    </div>
                                )}

                                <button
                                    onClick={handleUpload}
                                    disabled={isUploading}
                                    className="w-full px-6 py-3 bg-[#058527] text-white font-bold rounded-lg hover:bg-[#046b1f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isUploading ? 'Téléchargement...' : 'Télécharger le CV'}
                                </button>
                            </div>
                        )}

                        {/* Error/Success Messages */}
                        {error && (
                            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-[#a40000] text-sm font-medium">{error}</p>
                            </div>
                        )}

                        {success && (
                            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                                <p className="text-[#058527] text-sm font-medium">{success}</p>
                            </div>
                        )}
                    </div>

                    {/* Current CV Section */}
                    <div className="bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                        <h2 className="text-xl font-bold text-[#2d2d2d] mb-6">CV actuel</h2>

                        {currentCV ? (
                            <div className="space-y-6">
                                <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-[#2557a7]">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-white rounded-lg shadow-sm">
                                            <svg className="w-10 h-10 text-[#2557a7]" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-[#2d2d2d] text-lg mb-2">{currentCV.fileName}</h3>
                                            <div className="space-y-1 text-sm text-[#595959]">
                                                <p>Taille: {formatFileSize(currentCV.fileSize)}</p>
                                                <p>Téléchargé le: {new Date(currentCV.uploadedAt).toLocaleDateString('fr-FR', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric'
                                                })}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <a
                                        href={currentCV.fileUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 px-6 py-3 bg-[#2557a7] text-white font-bold rounded-lg hover:bg-[#1a3f7a] transition-colors text-center"
                                    >
                                        Voir le CV
                                    </a>
                                    <button
                                        onClick={handleDelete}
                                        className="px-6 py-3 bg-white text-[#a40000] font-bold rounded-lg border-2 border-[#a40000] hover:bg-red-50 transition-colors"
                                    >
                                        Supprimer
                                    </button>
                                </div>

                                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                    <div className="flex gap-3">
                                        <svg className="w-5 h-5 text-[#2557a7] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                        </svg>
                                        <div className="text-sm text-[#2d2d2d]">
                                            <p className="font-medium mb-1">Conseil</p>
                                            <p className="text-[#595959]">
                                                Assurez-vous que votre CV est à jour et met en valeur vos compétences et expériences pertinentes.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <svg className="w-20 h-20 text-[#d4d2d0] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <p className="text-[#595959] font-medium mb-2">Aucun CV téléchargé</p>
                                <p className="text-sm text-[#595959]">
                                    Téléchargez votre CV pour postuler aux offres de stage
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Tips Section */}
                <div className="mt-8 bg-white rounded-lg shadow-sm border border-[#d4d2d0] p-6">
                    <h2 className="text-xl font-bold text-[#2d2d2d] mb-4">Conseils pour un bon CV</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex gap-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-[#2557a7] text-white rounded-full flex items-center justify-center font-bold">
                                1
                            </div>
                            <div>
                                <h3 className="font-bold text-[#2d2d2d] mb-1">Soyez concis</h3>
                                <p className="text-sm text-[#595959]">Limitez votre CV à 1-2 pages maximum</p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-[#2557a7] text-white rounded-full flex items-center justify-center font-bold">
                                2
                            </div>
                            <div>
                                <h3 className="font-bold text-[#2d2d2d] mb-1">Mettez en avant vos compétences</h3>
                                <p className="text-sm text-[#595959]">Listez vos compétences techniques et soft skills</p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-[#2557a7] text-white rounded-full flex items-center justify-center font-bold">
                                3
                            </div>
                            <div>
                                <h3 className="font-bold text-[#2d2d2d] mb-1">Personnalisez</h3>
                                <p className="text-sm text-[#595959]">Adaptez votre CV selon le poste visé</p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-[#2557a7] text-white rounded-full flex items-center justify-center font-bold">
                                4
                            </div>
                            <div>
                                <h3 className="font-bold text-[#2d2d2d] mb-1">Vérifiez l'orthographe</h3>
                                <p className="text-sm text-[#595959]">Relisez attentivement pour éviter les fautes</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
