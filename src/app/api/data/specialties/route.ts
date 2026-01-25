/**
 * Get Specialties API Route
 * 
 * GET /api/data/specialties?domainId=xxx
 * Returns list of specialties, optionally filtered by domain
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { successResponse, errorResponse } from '@/lib/api-response';
import { Specialty } from '@/models/Specialty';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const searchParams = request.nextUrl.searchParams;
        const domainId = searchParams.get('domainId');

        // Auto-seed if database is empty
        const count = await Specialty.countDocuments();
        if (count === 0 && domainId) {
            const { Domain } = await import('@/models/Domain');
            const domain = await Domain.findById(domainId);

            if (domain) {
                let seedData: any[] = [];

                if (domain.code === 'ST') {
                    seedData = [
                        { name: "Génie Logiciel", nameAr: "هندسة البرمجيات", code: "GL", domainId },
                        { name: "Systèmes d'Information", nameAr: "أنظمة المعلومات", code: "SI", domainId },
                        { name: "Intelligence Artificielle", nameAr: "الذكاء الاصطناعي", code: "IA", domainId },
                        { name: "Réseaux et Systèmes Distribués", nameAr: "الشبكات والأنظمة الموزعة", code: "RSD", domainId },
                        { name: "Sécurité Informatique", nameAr: "الأمن المعلوماتي", code: "SEC", domainId },
                        { name: "Informatique Générale", nameAr: "الإعلام الآلي العام", code: "INFO", domainId },
                        { name: "Systèmes Embarqués", nameAr: "الأنظمة المدمجة", code: "SE", domainId },
                        { name: "Science des Données", nameAr: "علم البيانات", code: "DS", domainId },
                        { name: "Cloud Computing", nameAr: "الحوسبة السحابية", code: "CLOUD", domainId },
                        { name: "Développement Web et Mobile", nameAr: "تطوير الويب والموبايل", code: "WEB", domainId },
                    ];
                } else if (domain.code === 'GE') {
                    seedData = [
                        { name: "Automatique", nameAr: "الأوتوماتيك", code: "AUTO", domainId },
                        { name: "Électronique", nameAr: "الإلكترونيك", code: "ELEC", domainId },
                        { name: "Électrotechnique", nameAr: "الكهروتقنية", code: "ELTR", domainId },
                        { name: "Télécommunications", nameAr: "الاتصالات", code: "TELEC", domainId },
                    ];
                } else if (domain.code === 'SECG') {
                    seedData = [
                        { name: "Finance et Comptabilité", nameAr: "المالية والمحاسبة", code: "FC", domainId },
                        { name: "Management", nameAr: "التسيير", code: "MNG", domainId },
                        { name: "Marketing", nameAr: "التسويق", code: "MKT", domainId },
                        { name: "Économie", nameAr: "الاقتصاد", code: "ECO", domainId },
                    ];
                }

                if (seedData.length > 0) {
                    await Specialty.insertMany(seedData);
                }
            }
        }

        const query = domainId ? { domainId } : {};
        const specialties = await Specialty.find(query).populate('domainId').sort({ name: 1 });

        return successResponse({
            specialties,
            total: specialties.length,
        });
    } catch (error) {
        console.error('Get specialties error:', error);
        return errorResponse('Failed to fetch specialties', 500);
    }
}
