/**
 * Get Domains API Route
 * 
 * GET /api/data/domains
 * Returns list of all academic domains
 */

import { connectDB } from '@/lib/db';
import { successResponse, errorResponse } from '@/lib/api-response';
import { Domain } from '@/models/Domain';

export async function GET() {
    try {
        await connectDB();

        let domains = await Domain.find({}).sort({ name: 1 });

        // Auto-seed if database is empty
        if (domains.length === 0) {
            const seedData = [
                { name: "Sciences et Technologies", nameAr: "العلوم والتكنولوجيا", code: "ST" },
                { name: "Génie Électrique", nameAr: "الهندسة الكهربائية", code: "GE" },
                { name: "Sciences Économiques, Commerciales et de Gestion", nameAr: "العلوم الاقتصادية والتجارية وعلوم التسيير", code: "SECG" },
                { name: "Mathématiques", nameAr: "الرياضيات", code: "MATH" },
                { name: "Génie Mécanique", nameAr: "الهندسة الميكانيكية", code: "GM" },
                { name: "Architecture et Urbanisme", nameAr: "الهندسة المعمارية والتعمير", code: "ARCH" },
                { name: "Droit et Sciences Politiques", nameAr: "الحقوق والعلوم السياسية", code: "DSP" },
                { name: "Sciences de la Nature et de la Vie", nameAr: "علوم الطبيعة والحياة", code: "SNV" },
            ];

            await Domain.insertMany(seedData);
            domains = await Domain.find({}).sort({ name: 1 });
        }

        return successResponse({
            domains,
            total: domains.length,
        });
    } catch (error) {
        console.error('Get domains error:', error);
        return errorResponse('Failed to fetch domains', 500);
    }
}
