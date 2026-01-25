/**
 * Seed Data Script for DZ-Stagiaire
 * 
 * Populates the database with:
 * - Algerian universities and schools (Establishments)
 * - Academic domains and specialties
 * - Technical competencies/skills
 * 
 * Run with: npx tsx scripts/seed-data.ts
 */

import mongoose from 'mongoose';
import { config } from 'dotenv';
import { resolve } from 'path';

// Load environment variables
config({ path: resolve(__dirname, '../.env.local') });

// Import models
import { Establishment } from '../src/models/Establishment';
import { Domain } from '../src/models/Domain';
import { Specialty } from '../src/models/Specialty';
import { Competency } from '../src/models/Competency';

// ============================================================================
// ETABLISSEMENTS ALGÉRIENS
// ============================================================================

const establishments = [
    // Universités - Alger
    { name: "Université des Sciences et de la Technologie Houari Boumediene (USTHB)", nameAr: "جامعة العلوم والتكنولوجيا هواري بومدين", type: "UNIVERSITY", city: "Bab Ezzouar", wilaya: "Alger" },
    { name: "Université d'Alger 1 - Benyoucef Benkhedda", nameAr: "جامعة الجزائر 1", type: "UNIVERSITY", city: "Alger Centre", wilaya: "Alger" },
    { name: "Université d'Alger 2 - Abou El Kacem Saâdallah", nameAr: "جامعة الجزائر 2", type: "UNIVERSITY", city: "Bouzareah", wilaya: "Alger" },
    { name: "Université d'Alger 3", nameAr: "جامعة الجزائر 3", type: "UNIVERSITY", city: "Dely Brahim", wilaya: "Alger" },

    // Écoles Supérieures - Alger
    { name: "École Nationale Supérieure d'Informatique (ESI)", nameAr: "المدرسة الوطنية العليا للإعلام الآلي", type: "SCHOOL", city: "Oued Smar", wilaya: "Alger" },
    { name: "École Supérieure d'Informatique (ESI-SBA)", nameAr: "المدرسة العليا للإعلام الآلي", type: "SCHOOL", city: "Sidi Bel Abbès", wilaya: "Sidi Bel Abbès" },
    { name: "École Nationale Polytechnique (ENP)", nameAr: "المدرسة الوطنية المتعددة التقنيات", type: "SCHOOL", city: "El Harrach", wilaya: "Alger" },
    { name: "École des Hautes Études Commerciales (HEC Alger)", nameAr: "المدرسة العليا للتجارة", type: "SCHOOL", city: "Kouba", wilaya: "Alger" },

    // Universités - Est
    { name: "Université Ferhat Abbas - Sétif 1", nameAr: "جامعة فرحات عباس سطيف 1", type: "UNIVERSITY", city: "Sétif", wilaya: "Sétif" },
    { name: "Université des Frères Mentouri - Constantine 1", nameAr: "جامعة الإخوة منتوري قسنطينة 1", type: "UNIVERSITY", city: "Constantine", wilaya: "Constantine" },
    { name: "Université Mohamed Khider - Biskra", nameAr: "جامعة محمد خيضر بسكرة", type: "UNIVERSITY", city: "Biskra", wilaya: "Biskra" },
    { name: "Université Badji Mokhtar - Annaba", nameAr: "جامعة باجي مختار عنابة", type: "UNIVERSITY", city: "Annaba", wilaya: "Annaba" },

    // Universités - Ouest
    { name: "Université Abou Bekr Belkaïd - Tlemcen", nameAr: "جامعة أبو بكر بلقايد تلمسان", type: "UNIVERSITY", city: "Tlemcen", wilaya: "Tlemcen" },
    { name: "Université d'Oran 1 - Ahmed Ben Bella", nameAr: "جامعة وهران 1", type: "UNIVERSITY", city: "Oran", wilaya: "Oran" },
    { name: "Université d'Oran 2 - Mohamed Benahmed", nameAr: "جامعة وهران 2", type: "UNIVERSITY", city: "Oran", wilaya: "Oran" },
    { name: "Université de Béjaïa - Abderrahmane Mira", nameAr: "جامعة بجاية", type: "UNIVERSITY", city: "Béjaïa", wilaya: "Béjaïa" },
    { name: "Université Mouloud Mammeri - Tizi Ouzou", nameAr: "جامعة مولود معمري تيزي وزو", type: "UNIVERSITY", city: "Tizi Ouzou", wilaya: "Tizi Ouzou" },

    // Universités - Centre
    { name: "Université Djillali Liabes - Sidi Bel Abbès", nameAr: "جامعة جيلالي ليابس سيدي بلعباس", type: "UNIVERSITY", city: "Sidi Bel Abbès", wilaya: "Sidi Bel Abbès" },
    { name: "Université Dr. Moulay Tahar - Saïda", nameAr: "جامعة الدكتور مولاي الطاهر سعيدة", type: "UNIVERSITY", city: "Saïda", wilaya: "Saïda" },
    { name: "Université de Médéa - Yahia Farès", nameAr: "جامعة المدية", type: "UNIVERSITY", city: "Médéa", wilaya: "Médéa" },
    { name: "Université de Blida 1 - Saad Dahlab", nameAr: "جامعة البليدة 1", type: "UNIVERSITY", city: "Blida", wilaya: "Blida" },

    // Écoles/Instituts
    { name: "Institut National de Formation en Informatique (INFI)", nameAr: "المعهد الوطني للتكوين في الإعلام الآلي", type: "INSTITUTE", city: "Alger", wilaya: "Alger" },
    { name: "École Supérieure de Commerce (ESTIN)", nameAr: "المدرسة العليا للتجارة", type: "SCHOOL", city: "Alger", wilaya: "Alger" },
];

// ============================================================================
// DOMAINES ET SPÉCIALITÉS (d'après le système LMD algérien)
// ============================================================================

const domainsAndSpecialties = [
    {
        domain: { name: "Sciences et Technologies", nameAr: "العلوم والتكنولوجيا", code: "ST" },
        specialties: [
            { name: "Génie Logiciel", nameAr: "هندسة البرمجيات", code: "GL" },
            { name: "Systèmes d'Information", nameAr: "أنظمة المعلومات", code: "SI" },
            { name: "Intelligence Artificielle", nameAr: "الذكاء الاصطناعي", code: "IA" },
            { name: "Réseaux et Systèmes Distribués", nameAr: "الشبكات والأنظمة الموزعة", code: "RSD" },
            { name: "Sécurité Informatique", nameAr: "الأمن المعلوماتي", code: "SEC" },
            { name: "Informatique Générale", nameAr: "الإعلام الآلي العام", code: "INFO" },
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
    {
        domain: { name: "Mathématiques", nameAr: "الرياضيات", code: "MATH" },
        specialties: [
            { name: "Mathématiques Appliquées", nameAr: "الرياضيات التطبيقية", code: "MA" },
            { name: "Recherche Opérationnelle", nameAr: "بحوث العمليات", code: "RO" },
            { name: "Statistiques", nameAr: "الإحصاء", code: "STAT" },
        ]
    },
    {
        domain: { name: "Génie Mécanique", nameAr: "الهندسة الميكانيكية", code: "GM" },
        specialties: [
            { name: "Génie Industriel", nameAr: "الهندسة الصناعية", code: "GI" },
            { name: "Énergétique", nameAr: "الطاقوية", code: "EN" },
            { name: "Construction Mécanique", nameAr: "البناء الميكانيكي", code: "CM" },
        ]
    },
    {
        domain: { name: "Architecture et Urbanisme", nameAr: "الهندسة المعمارية والتعمير", code: "ARCH" },
        specialties: [
            { name: "Architecture", nameAr: "الهندسة المعمارية", code: "ARCH" },
            { name: "Urbanisme", nameAr: "التعمير", code: "URB" },
        ]
    },
];

// ============================================================================
// COMPÉTENCES TECHNIQUES
// ============================================================================

const competencies = [
    // Programming Languages
    { name: "Python", category: "TECHNICAL" },
    { name: "JavaScript", category: "TECHNICAL" },
    { name: "TypeScript", category: "TECHNICAL" },
    { name: "Java", category: "TECHNICAL" },
    { name: "C++", category: "TECHNICAL" },
    { name: "C#", category: "TECHNICAL" },
    { name: "PHP", category: "TECHNICAL" },
    { name: "Ruby", category: "TECHNICAL" },
    { name: "Go", category: "TECHNICAL" },
    { name: "Rust", category: "TECHNICAL" },

    // Frontend
    { name: "React", category: "TECHNICAL" },
    { name: "Vue.js", category: "TECHNICAL" },
    { name: "Angular", category: "TECHNICAL" },
    { name: "Next.js", category: "TECHNICAL" },
    { name: "HTML/CSS", category: "TECHNICAL" },
    { name: "Tailwind CSS", category: "TECHNICAL" },
    { name: "Bootstrap", category: "TECHNICAL" },

    // Backend
    { name: "Node.js", category: "TECHNICAL" },
    { name: "Express.js", category: "TECHNICAL" },
    { name: "Django", category: "TECHNICAL" },
    { name: "Flask", category: "TECHNICAL" },
    { name: "Spring Boot", category: "TECHNICAL" },
    { name: "Laravel", category: "TECHNICAL" },
    { name: ".NET Core", category: "TECHNICAL" },

    // Databases
    { name: "MongoDB", category: "TECHNICAL" },
    { name: "PostgreSQL", category: "TECHNICAL" },
    { name: "MySQL", category: "TECHNICAL" },
    { name: "Redis", category: "TECHNICAL" },
    { name: "Oracle", category: "TECHNICAL" },

    // DevOps & Tools
    { name: "Git", category: "TOOL" },
    { name: "Docker", category: "TOOL" },
    { name: "Kubernetes", category: "TOOL" },
    { name: "Linux", category: "TOOL" },
    { name: "AWS", category: "TOOL" },
    { name: "Azure", category: "TOOL" },
    { name: "CI/CD", category: "TOOL" },

    // Data & AI
    { name: "Machine Learning", category: "TECHNICAL" },
    { name: "Deep Learning", category: "TECHNICAL" },
    { name: "TensorFlow", category: "TECHNICAL" },
    { name: "PyTorch", category: "TECHNICAL" },
    { name: "Data Analysis", category: "TECHNICAL" },
    { name: "Pandas", category: "TECHNICAL" },
    { name: "NumPy", category: "TECHNICAL" },

    // Soft Skills
    { name: "Communication", category: "SOFT_SKILL" },
    { name: "Travail d'équipe", category: "SOFT_SKILL" },
    { name: "Résolution de problèmes", category: "SOFT_SKILL" },
    { name: "Gestion du temps", category: "SOFT_SKILL" },
    { name: "Leadership", category: "SOFT_SKILL" },
    { name: "Créativité", category: "SOFT_SKILL" },

    // Languages
    { name: "Français", category: "LANGUAGE" },
    { name: "Arabe", category: "LANGUAGE" },
    { name: "Anglais", category: "LANGUAGE" },
    { name: "Espagnol", category: "LANGUAGE" },
    { name: "Allemand", category: "LANGUAGE" },
];

// ============================================================================
// MAIN SEED FUNCTION
// ============================================================================

async function seedDatabase() {
    try {
        console.log('🌱 Starting database seeding...\n');

        // Connect to MongoDB
        const DATABASE_URL = process.env.DATABASE_URL || 'mongodb://localhost:27017/dz-stagiaire';
        console.log(`📡 Connecting to MongoDB: ${DATABASE_URL}`);
        await mongoose.connect(DATABASE_URL);
        console.log('✅ Connected to MongoDB\n');

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Establishment.deleteMany({});
        await Domain.deleteMany({});
        await Specialty.deleteMany({});
        await Competency.deleteMany({});
        console.log('✅ Existing data cleared\n');

        // Seed Establishments
        console.log('🏫 Seeding Establishments...');
        const insertedEstablishments = await Establishment.insertMany(establishments);
        console.log(`✅ Inserted ${insertedEstablishments.length} establishments\n`);

        // Seed Domains and Specialties
        console.log('📚 Seeding Domains and Specialties...');
        let totalDomains = 0;
        let totalSpecialties = 0;

        for (const item of domainsAndSpecialties) {
            // Insert domain
            const domain = await Domain.create(item.domain);
            totalDomains++;

            // Insert specialties for this domain
            const specialtiesWithDomain = item.specialties.map(spec => ({
                ...spec,
                domainId: domain._id,
            }));
            await Specialty.insertMany(specialtiesWithDomain);
            totalSpecialties += specialtiesWithDomain.length;
        }

        console.log(`✅ Inserted ${totalDomains} domains`);
        console.log(`✅ Inserted ${totalSpecialties} specialties\n`);

        // Seed Competencies
        console.log('💡 Seeding Competencies...');
        const insertedCompetencies = await Competency.insertMany(competencies);
        console.log(`✅ Inserted ${insertedCompetencies.length} competencies\n`);

        // Summary
        console.log('═══════════════════════════════════════');
        console.log('🎉 Database seeding completed successfully!');
        console.log('═══════════════════════════════════════');
        console.log(`📊 Summary:`);
        console.log(`   - Establishments: ${insertedEstablishments.length}`);
        console.log(`   - Domains: ${totalDomains}`);
        console.log(`   - Specialties: ${totalSpecialties}`);
        console.log(`   - Competencies: ${insertedCompetencies.length}`);
        console.log('═══════════════════════════════════════\n');

    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    } finally {
        await mongoose.disconnect();
        console.log('👋 Disconnected from MongoDB');
        process.exit(0);
    }
}

// Run the seed function
seedDatabase();
