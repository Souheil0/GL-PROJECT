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
    { name: "Université de Constantine 2 - Abdelhamid Mehri", nameAr: "جامعة قسنطينة 2 عبد الحميد مهري", type: "UNIVERSITY", city: "Constantine", wilaya: "Constantine" },
    { name: "Université de Constantine 3 - Salah Bounider", nameAr: "جامعة قسنطينة 3 صالح بونيدر", type: "UNIVERSITY", city: "Constantine", wilaya: "Constantine" },
    { name: "Université de Blida 2 - Lounici Ali", nameAr: "جامعة البليدة 2 لونيسي علي", type: "UNIVERSITY", city: "El Affroun", wilaya: "Blida" },
    { name: "Université de Tipaza - Morsli Abdellah", nameAr: "جامعة تيبازة مرسلي عبد الله", type: "UNIVERSITY", city: "Tipaza", wilaya: "Tipaza" },
    { name: "Université de Bouira - Akli Mohand Oulhadj", nameAr: "جامعة البويرة أكلي محند أولحاج", type: "UNIVERSITY", city: "Bouira", wilaya: "Bouira" },
    { name: "Université de Djelfa - Ziane Achour", nameAr: "جامعة الجلفة زيان عاشور", type: "UNIVERSITY", city: "Djelfa", wilaya: "Djelfa" },
    { name: "Université de Laghouat - Amar Telidji", nameAr: "جامعة الأغواط عمار ثليجي", type: "UNIVERSITY", city: "Laghouat", wilaya: "Laghouat" },
    { name: "Université de M'sila - Mohamed Boudiaf", nameAr: "جامعة المسيلة محمد بوضياف", type: "UNIVERSITY", city: "M'sila", wilaya: "M'sila" },
    { name: "Université de Bordj Bou Arreridj - Mohamed Bachir El Ibrahimi", nameAr: "جامعة برج بوعريريج محمد بشير الإبراهيمي", type: "UNIVERSITY", city: "Bordj Bou Arreridj", wilaya: "Bordj Bou Arreridj" },
    { name: "Université de Sétif 2 - Mohamed Lamine Debaghine", nameAr: "جامعة سطيف 2 محمد لمين دباغين", type: "UNIVERSITY", city: "Sétif", wilaya: "Sétif" },
    { name: "Université de Skikda - 20 Août 1955", nameAr: "جامعة سكيكدة 20 أوت 1955", type: "UNIVERSITY", city: "Skikda", wilaya: "Skikda" },
    { name: "Université de Jijel - Mohammed Seddik Ben Yahia", nameAr: "جامعة جيجل محمد الصديق بن يحيى", type: "UNIVERSITY", city: "Jijel", wilaya: "Jijel" },
    { name: "Université de Guelma - 8 Mai 1945", nameAr: "جامعة قالمة 8 ماي 1945", type: "UNIVERSITY", city: "Guelma", wilaya: "Guelma" },
    { name: "Université de Souk Ahras - Mohamed-Chérif Messaadia", nameAr: "جامعة سوق أهراس محمد الشريف مساعدية", type: "UNIVERSITY", city: "Souk Ahras", wilaya: "Souk Ahras" },
    { name: "Université de Tébessa - Larbi Tébessi", nameAr: "جامعة تبسة العربي التبسي", type: "UNIVERSITY", city: "Tébessa", wilaya: "Tébessa" },
    { name: "Université d'El Oued - Hamma Lakhdar", nameAr: "جامعة الوادي حمة لخضر", type: "UNIVERSITY", city: "El Oued", wilaya: "El Oued" },
    { name: "Université d'Ouargla - Kasdi Merbah", nameAr: "جامعة ورقلة قاصدي مرباح", type: "UNIVERSITY", city: "Ouargla", wilaya: "Ouargla" },
    { name: "Université de Ghardaïa", nameAr: "جامعة غرداية", type: "UNIVERSITY", city: "Ghardaïa", wilaya: "Ghardaïa" },
    { name: "Université d'Adrar - Ahmed Draia", nameAr: "جامعة أدرار أحمد دراية", type: "UNIVERSITY", city: "Adrar", wilaya: "Adrar" },
    { name: "Université de Béchar - Mohamed Tahri", nameAr: "جامعة بشار محمد طاهري", type: "UNIVERSITY", city: "Béchar", wilaya: "Béchar" },
    { name: "Université de Mostaganem - Abdelhamid Ibn Badis", nameAr: "جامعة مستغانم عبد الحميد ابن باديس", type: "UNIVERSITY", city: "Mostaganem", wilaya: "Mostaganem" },
    { name: "Université de Mascara - Mustapha Stambouli", nameAr: "جامعة معسكر مصطفى اسطمبولي", type: "UNIVERSITY", city: "Mascara", wilaya: "Mascara" },
    { name: "Université de Tiaret - Ibn Khaldoun", nameAr: "جامعة تيارت ابن خلدون", type: "UNIVERSITY", city: "Tiaret", wilaya: "Tiaret" },
    { name: "Université d'Aïn Témouchent - Belhadj Bouchaib", nameAr: "جامعة عين تموشنت بلحاج بوشعيب", type: "UNIVERSITY", city: "Aïn Témouchent", wilaya: "Aïn Témouchent" },
    { name: "Université de Relizane - Ahmed Zabana", nameAr: "جامعة غليزان أحمد زبانة", type: "UNIVERSITY", city: "Relizane", wilaya: "Relizane" },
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
    {
        domain: { name: "Droit et Sciences Politiques", nameAr: "الحقوق والعلوم السياسية", code: "DSP" },
        specialties: [
            { name: "Droit Public", nameAr: "القانون العام", code: "DP" },
            { name: "Droit Privé", nameAr: "القانون الخاص", code: "DPR" },
            { name: "Sciences Politiques", nameAr: "العلوم السياسية", code: "SP" },
        ]
    },
    {
        domain: { name: "Sciences de la Nature et de la Vie", nameAr: "علوم الطبيعة والحياة", code: "SNV" },
        specialties: [
            { name: "Biologie", nameAr: "البيولوجيا", code: "BIO" },
            { name: "Agronomie", nameAr: "الفلاحة", code: "AGRO" },
            { name: "Biotechnologie", nameAr: "التكنولوجيا الحيوية", code: "BIOT" },
            { name: "Sciences Alimentaires", nameAr: "علوم الأغذية", code: "ALIM" },
        ]
    },
    {
        domain: { name: "Sciences de la Terre et de l'Univers", nameAr: "علوم الأرض والكون", code: "STU" },
        specialties: [
            { name: "Géologie", nameAr: "الجيولوجيا", code: "GEO" },
            { name: "Géophysique", nameAr: "الجيوفيزياء", code: "GEOP" },
            { name: "Aménagement du Territoire", nameAr: "تهيئة الإقليم", code: "AMEN" },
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
