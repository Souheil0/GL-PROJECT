/**
 * Seed Database API Route
 * 
 * POST /api/seed
 * Seeds the database with initial data (establishments, domains, specialties, competencies)
 */

import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { successResponse, errorResponse } from '@/lib/api-response';
import { Establishment } from '@/models/Establishment';
import { Domain } from '@/models/Domain';
import { Specialty } from '@/models/Specialty';
import { Competency } from '@/models/Competency';

export async function POST(request: NextRequest) {
    try {
        await connectDB();

        // Clear existing data
        await Establishment.deleteMany({});
        await Domain.deleteMany({});
        await Specialty.deleteMany({});
        await Competency.deleteMany({});

        // Seed Establishments
        const establishments = [
            { name: "Université des Sciences et de la Technologie Houari Boumediene (USTHB)", nameAr: "جامعة العلوم والتكنولوجيا هواري بومدين", type: "UNIVERSITY", city: "Bab Ezzouar", wilaya: "Alger" },
            { name: "Université d'Alger 1 - Benyoucef Benkhedda", nameAr: "جامعة الجزائر 1", type: "UNIVERSITY", city: "Alger Centre", wilaya: "Alger" },
            { name: "Université d'Alger 2 - Abou El Kacem Saâdallah", nameAr: "جامعة الجزائر 2", type: "UNIVERSITY", city: "Bouzareah", wilaya: "Alger" },
            { name: "Université d'Alger 3", nameAr: "جامعة الجزائر 3", type: "UNIVERSITY", city: "Dely Brahim", wilaya: "Alger" },
            { name: "École Nationale Supérieure d'Informatique (ESI)", nameAr: "المدرسة الوطنية العليا للإعلام الآلي", type: "SCHOOL", city: "Oued Smar", wilaya: "Alger" },
            { name: "École Supérieure d'Informatique (ESI-SBA)", nameAr: "المدرسة العليا للإعلام الآلي", type: "SCHOOL", city: "Sidi Bel Abbès", wilaya: "Sidi Bel Abbès" },
            { name: "École Nationale Polytechnique (ENP)", nameAr: "المدرسة الوطنية المتعددة التقنيات", type: "SCHOOL", city: "El Harrach", wilaya: "Alger" },
            { name: "École des Hautes Études Commerciales (HEC Alger)", nameAr: "المدرسة العليا للتجارة", type: "SCHOOL", city: "Kouba", wilaya: "Alger" },
            { name: "Université Ferhat Abbas - Sétif 1", nameAr: "جامعة فرحات عباس سطيف 1", type: "UNIVERSITY", city: "Sétif", wilaya: "Sétif" },
            { name: "Université des Frères Mentouri - Constantine 1", nameAr: "جامعة الإخوة منتوري قسنطينة 1", type: "UNIVERSITY", city: "Constantine", wilaya: "Constantine" },
            { name: "Université Mohamed Khider - Biskra", nameAr: "جامعة محمد خيضر بسكرة", type: "UNIVERSITY", city: "Biskra", wilaya: "Biskra" },
            { name: "Université Badji Mokhtar - Annaba", nameAr: "جامعة باجي مختار عنابة", type: "UNIVERSITY", city: "Annaba", wilaya: "Annaba" },
            { name: "Université Abou Bekr Belkaïd - Tlemcen", nameAr: "جامعة أبو بكر بلقايد تلمسان", type: "UNIVERSITY", city: "Tlemcen", wilaya: "Tlemcen" },
            { name: "Université d'Oran 1 - Ahmed Ben Bella", nameAr: "جامعة وهران 1", type: "UNIVERSITY", city: "Oran", wilaya: "Oran" },
            { name: "Université d'Oran 2 - Mohamed Benahmed", nameAr: "جامعة وهران 2", type: "UNIVERSITY", city: "Oran", wilaya: "Oran" },
            { name: "Université de Béjaïa - Abderrahmane Mira", nameAr: "جامعة بجاية", type: "UNIVERSITY", city: "Béjaïa", wilaya: "Béjaïa" },
            { name: "Université Mouloud Mammeri - Tizi Ouzou", nameAr: "جامعة مولود معمري تيزي وزو", type: "UNIVERSITY", city: "Tizi Ouzou", wilaya: "Tizi Ouzou" },
            { name: "Université Djillali Liabes - Sidi Bel Abbès", nameAr: "جامعة جيلالي ليابس سيدي بلعباس", type: "UNIVERSITY", city: "Sidi Bel Abbès", wilaya: "Sidi Bel Abbès" },
            { name: "Université Dr. Moulay Tahar - Saïda", nameAr: "جامعة الدكتور مولاي الطاهر سعيدة", type: "UNIVERSITY", city: "Saïda", wilaya: "Saïda" },
            { name: "Université de Médéa - Yahia Farès", nameAr: "جامعة المدية", type: "UNIVERSITY", city: "Médéa", wilaya: "Médéa" },
            { name: "Université de Blida 1 - Saad Dahlab", nameAr: "جامعة البليدة 1", type: "UNIVERSITY", city: "Blida", wilaya: "Blida" },
            { name: "Institut National de Formation en Informatique (INFI)", nameAr: "المعهد الوطني للتكوين في الإعلام الآلي", type: "INSTITUTE", city: "Alger", wilaya: "Alger" },
            { name: "École Supérieure en Sciences et Technologies de l'Informatique et du Numérique (ESTIN)", nameAr: "المدرسة العليا في علوم وتكنولوجيات الإعلام الآلي والرقمنة", type: "SCHOOL", city: "Amizour", wilaya: "Béjaïa" },
            { name: "École Nationale Supérieure de Technologie (ENST)", nameAr: "المدرسة الوطنية العليا للتكنولوجيا", type: "SCHOOL", city: "Alger", wilaya: "Alger" },
            { name: "École Nationale Supérieure d'Hydraulique (ENSH)", nameAr: "المدرسة الوطنية العليا للري", type: "SCHOOL", city: "Blida", wilaya: "Blida" },
            { name: "École Nationale Supérieure des Travaux Publics (ENSTP)", nameAr: "المدرسة الوطنية العليا للأشغال العمومية", type: "SCHOOL", city: "Alger", wilaya: "Alger" },
            { name: "École Polytechnique d'Architecture et d'Urbanisme (EPAU)", nameAr: "المدرسة المتعددة التقنيات للهندسة المعمارية والعمران", type: "SCHOOL", city: "Alger", wilaya: "Alger" },
            { name: "École Supérieure de Commerce (ESC)", nameAr: "المدرسة العليا للتجارة", type: "SCHOOL", city: "Kolea", wilaya: "Tipaza" },
            { name: "École Supérieure de Banque (ESB)", nameAr: "المدرسة العليا للمصرفة", type: "SCHOOL", city: "Alger", wilaya: "Alger" },
            { name: "Université de Boumerdès - M'Hamed Bougara", nameAr: "جامعة بومرداس", type: "UNIVERSITY", city: "Boumerdès", wilaya: "Boumerdès" },
            { name: "Université de Chlef - Hassiba Benbouali", nameAr: "جامعة الشلف", type: "UNIVERSITY", city: "Chlef", wilaya: "Chlef" },
            { name: "Université de Batna 1 - Hadj Lakhdar", nameAr: "جامعة باتنة 1", type: "UNIVERSITY", city: "Batna", wilaya: "Batna" },
            { name: "Université de Batna 2 - Mostefa Ben Boulaïd", nameAr: "جامعة باتنة 2", type: "UNIVERSITY", city: "Batna", wilaya: "Batna" },
        ];

        await Establishment.insertMany(establishments);

        // Seed Domains and Specialties
        const domainsData = [
            {
                domain: { name: "Sciences et Technologies", nameAr: "العلوم والتكنولوجيا", code: "ST" },
                specialties: [
                    { name: "Génie Logiciel", nameAr: "هندسة البرمجيات", code: "GL" },
                    { name: "Systèmes d'Information", nameAr: "أنظمة المعلومات", code: "SI" },
                    { name: "Intelligence Artificielle", nameAr: "الذكاء الاصطناعي", code: "IA" },
                    { name: "Réseaux et Systèmes Distribués", nameAr: "الشبكات والأنظمة الموزعة", code: "RSD" },
                    { name: "Sécurité Informatique", nameAr: "الأمن المعلوماتي", code: "SEC" },
                    { name: "Informatique Générale", nameAr: "الإعلام الآلي العام", code: "INFO" },
                    { name: "Systèmes Embarqués", nameAr: "الأنظمة المدمجة", code: "SE" },
                    { name: "Science des Données", nameAr: "علم البيانات", code: "DS" },
                    { name: "Cloud Computing", nameAr: "الحوسبة السحابية", code: "CLOUD" },
                    { name: "Développement Web et Mobile", nameAr: "تطوير الويب والموبايل", code: "WEB" },
                ]
            },
            {
                domain: { name: "Génie Électrique", nameAr: "الهندسة الكهربائية", code: "GE" },
                specialties: [
                    { name: "Automatique", nameAr: "الأوتوماتيك", code: "AUTO" },
                    { name: "Électronique", nameAr: "الإلكترونيك", code: "ELEC" },
                    { name: "Électrotechnique", nameAr: "الكهروتقنية", code: "ELTR" },
                    { name: "Télécommunications", nameAr: "الاتصالات", code: "TELEC" },
                ]
            },
            {
                domain: { name: "Sciences Économiques, Commerciales et de Gestion", nameAr: "العلوم الاقتصادية والتجارية وعلوم التسيير", code: "SECG" },
                specialties: [
                    { name: "Finance et Comptabilité", nameAr: "المالية والمحاسبة", code: "FC" },
                    { name: "Management", nameAr: "التسيير", code: "MNG" },
                    { name: "Marketing", nameAr: "التسويق", code: "MKT" },
                    { name: "Économie", nameAr: "الاقتصاد", code: "ECO" },
                ]
            },
        ];

        for (const item of domainsData) {
            const domain = await Domain.create(item.domain);
            const specialtiesWithDomain = item.specialties.map(spec => ({
                ...spec,
                domainId: domain._id,
            }));
            await Specialty.insertMany(specialtiesWithDomain);
        }

        // Seed Competencies
        const competencies = [
            { name: "Python", category: "TECHNICAL" },
            { name: "JavaScript", category: "TECHNICAL" },
            { name: "TypeScript", category: "TECHNICAL" },
            { name: "Java", category: "TECHNICAL" },
            { name: "React", category: "TECHNICAL" },
            { name: "Node.js", category: "TECHNICAL" },
            { name: "MongoDB", category: "TECHNICAL" },
            { name: "PostgreSQL", category: "TECHNICAL" },
            { name: "Git", category: "TOOL" },
            { name: "Docker", category: "TOOL" },
            { name: "Communication", category: "SOFT_SKILL" },
            { name: "Travail d'équipe", category: "SOFT_SKILL" },
            { name: "Français", category: "LANGUAGE" },
            { name: "Arabe", category: "LANGUAGE" },
            { name: "Anglais", category: "LANGUAGE" },
        ];

        await Competency.insertMany(competencies);

        return successResponse({
            message: 'Database seeded successfully',
            establishments: establishments.length,
            domains: domainsData.length,
            specialties: domainsData.reduce((acc, d) => acc + d.specialties.length, 0),
            competencies: competencies.length,
        });
    } catch (error) {
        console.error('Seed error:', error);
        return errorResponse('Failed to seed database', 500);
    }
}
