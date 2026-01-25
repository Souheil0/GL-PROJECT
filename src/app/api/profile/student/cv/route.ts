/**
 * Student CV API Routes
 * 
 * Handles CV upload, retrieval, and deletion for student profiles
 * POST: Upload a new CV
 * GET: Retrieve current CV information
 * DELETE: Remove current CV
 */

import { NextRequest, NextResponse } from 'next/server';
import { writeFile, unlink, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { connectDB } from '@/lib/db';
import { StudentProfile } from '@/models/StudentProfile';

// Configure upload directory
const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads', 'cvs');

// Ensure upload directory exists
async function ensureUploadDir() {
    if (!existsSync(UPLOAD_DIR)) {
        await mkdir(UPLOAD_DIR, { recursive: true });
    }
}

/**
 * GET /api/profile/student/cv
 * Retrieve current CV information
 */
export async function GET(request: NextRequest) {
    try {
        // TODO: Get user ID from session/token
        // For now, using mock data
        const userId = 'mock-student-id';

        await connectDB();

        const profile = await StudentProfile.findOne({ userId });

        if (!profile || !profile.cvUrl) {
            return NextResponse.json(
                { cv: null },
                { status: 200 }
            );
        }

        return NextResponse.json({
            cv: {
                fileName: profile.cvFileName || 'CV.pdf',
                fileSize: profile.cvFileSize || 0,
                uploadedAt: profile.cvUploadedAt || new Date(),
                fileUrl: profile.cvUrl,
            }
        });
    } catch (error) {
        console.error('Error fetching CV:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la récupération du CV' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/profile/student/cv
 * Upload a new CV
 */
export async function POST(request: NextRequest) {
    try {
        // TODO: Get user ID from session/token
        const userId = 'mock-student-id';

        const formData = await request.formData();
        const file = formData.get('cv') as File;

        if (!file) {
            return NextResponse.json(
                { error: 'Aucun fichier fourni' },
                { status: 400 }
            );
        }

        // Validate file type
        const allowedTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];

        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json(
                { error: 'Format de fichier non supporté. Utilisez PDF, DOC ou DOCX.' },
                { status: 400 }
            );
        }

        // Validate file size (5MB max)
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            return NextResponse.json(
                { error: 'Le fichier est trop volumineux. Taille maximale: 5MB.' },
                { status: 400 }
            );
        }

        // Ensure upload directory exists
        await ensureUploadDir();

        // Generate unique filename
        const timestamp = Date.now();
        const fileExtension = path.extname(file.name);
        const fileName = `cv_${userId}_${timestamp}${fileExtension}`;
        const filePath = path.join(UPLOAD_DIR, fileName);

        // Convert file to buffer and save
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        await writeFile(filePath, buffer);

        // Update database
        await connectDB();

        let profile = await StudentProfile.findOne({ userId });

        // Delete old CV file if exists
        if (profile?.cvUrl) {
            const oldFilePath = path.join(process.cwd(), 'public', profile.cvUrl);
            try {
                if (existsSync(oldFilePath)) {
                    await unlink(oldFilePath);
                }
            } catch (error) {
                console.error('Error deleting old CV:', error);
            }
        }

        // Create or update profile
        if (!profile) {
            profile = new StudentProfile({
                userId,
                cvUrl: `/uploads/cvs/${fileName}`,
                cvFileName: file.name,
                cvFileSize: file.size,
                cvUploadedAt: new Date(),
            });
        } else {
            profile.cvUrl = `/uploads/cvs/${fileName}`;
            profile.cvFileName = file.name;
            profile.cvFileSize = file.size;
            profile.cvUploadedAt = new Date();
        }

        await profile.save();

        return NextResponse.json({
            message: 'CV téléchargé avec succès',
            cv: {
                fileName: file.name,
                fileSize: file.size,
                uploadedAt: new Date(),
                fileUrl: `/uploads/cvs/${fileName}`,
            }
        });
    } catch (error) {
        console.error('Error uploading CV:', error);
        return NextResponse.json(
            { error: 'Erreur lors du téléchargement du CV' },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/profile/student/cv
 * Delete current CV
 */
export async function DELETE(request: NextRequest) {
    try {
        // TODO: Get user ID from session/token
        const userId = 'mock-student-id';

        await connectDB();

        const profile = await StudentProfile.findOne({ userId });

        if (!profile || !profile.cvUrl) {
            return NextResponse.json(
                { error: 'Aucun CV à supprimer' },
                { status: 404 }
            );
        }

        // Delete file from filesystem
        const filePath = path.join(process.cwd(), 'public', profile.cvUrl);
        try {
            if (existsSync(filePath)) {
                await unlink(filePath);
            }
        } catch (error) {
            console.error('Error deleting CV file:', error);
        }

        // Update database
        profile.cvUrl = undefined;
        profile.cvFileName = undefined;
        profile.cvFileSize = undefined;
        profile.cvUploadedAt = undefined;
        await profile.save();

        return NextResponse.json({
            message: 'CV supprimé avec succès'
        });
    } catch (error) {
        console.error('Error deleting CV:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la suppression du CV' },
            { status: 500 }
        );
    }
}
