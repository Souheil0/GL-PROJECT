/**
 * Get Establishments API Route
 * 
 * GET /api/data/establishments
 * Returns list of all Algerian universities and schools
 */

import { connectDB } from '@/lib/db';
import { successResponse, errorResponse } from '@/lib/api-response';
import { Establishment } from '@/models/Establishment';

export async function GET() {
    try {
        await connectDB();

        let establishments = await Establishment.find({}).sort({ wilaya: 1, name: 1 });

        // Auto-seed if database is empty
        if (establishments.length === 0) {
            const seedData = [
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
                { name: "Université de Boumerdès - M'Hamed Bougara", nameAr: "جامعة بومرداس", type: "UNIVERSITY", city: "Boumerdès", wilaya: "Boumerdès" },
                { name: "Université de Chlef - Hassiba Benbouali", nameAr: "جامعة الشلف", type: "UNIVERSITY", city: "Chlef", wilaya: "Chlef" },
                { name: "Université de Batna 1 - Hadj Lakhdar", nameAr: "جامعة باتنة 1", type: "UNIVERSITY", city: "Batna", wilaya: "Batna" },
                { name: "Université de Batna 2 - Mostefa Ben Boulaïd", nameAr: "جامعة باتنة 2", type: "UNIVERSITY", city: "Batna", wilaya: "Batna" },
                { name: "Université de Constantine 2 - Abdelhamid Mehri", nameAr: "جامعة قسنطينة 2 عبد الحميد مهري", type: "UNIVERSITY", city: "Constantine", wilaya: "Constantine" },
                { name: "Université de Constantine 3 - Salah Bounider", nameAr: "جامعة قسنطينة 3 صالح بونيدر", type: "UNIVERSITY", city: "Constantine", wilaya: "Constantine" },
                { name: "Université de Blida 2 - Lounici Ali", nameAr: "جامعة البليدة 2 لونيسي علي", type: "UNIVERSITY", city: "El Affroun", wilaya: "Blida" },
                { name: "École Supérieure en Sciences et Technologies de l'Informatique et du Numérique (ESTIN)", nameAr: "المدرسة العليا في علوم وتكنولوجيات الإعلام الآلي والرقمنة", type: "SCHOOL", city: "Amizour", wilaya: "Béjaïa" },
            ];

            await Establishment.insertMany(seedData);
            establishments = await Establishment.find({}).sort({ wilaya: 1, name: 1 });
        }

        return successResponse({
            establishments,
            total: establishments.length,
        });
    } catch (error) {
        console.error('Get establishments error:', error);
        return errorResponse('Failed to fetch establishments', 500);
    }
}
