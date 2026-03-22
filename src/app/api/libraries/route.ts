import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// Global libraries database
const globalLibraries = [
  // Egypt
  {
    id: 'bibalex',
    name: 'مكتبة الإسكندرية',
    nameEn: 'Bibliotheca Alexandrina',
    type: 'library',
    address: 'شاطئ الشدي، الإسكندرية',
    city: 'الإسكندرية',
    country: 'مصر',
    rating: 4.9,
    website: 'https://www.bibalex.org',
    specializations: ['علوم', 'آداب', 'تاريخ', 'تراث'],
    description: 'من أهم المكتبات في العالم ومركز ثقافي عالمي',
    lat: 31.2089,
    lng: 29.9092,
  },
  {
    id: 'daralkotob',
    name: 'دار الكتب والوثائق القومية',
    nameEn: 'National Library and Archives of Egypt',
    type: 'library',
    address: 'القرية الذكية، الجيزة',
    city: 'القاهرة',
    country: 'مصر',
    rating: 4.5,
    website: 'https://www.darelkutub.gov.eg',
    specializations: ['تراث', 'وثائق', 'مخطوطات', 'تاريخ'],
    lat: 30.0444,
    lng: 31.2357,
  },
  {
    id: 'cu-lib',
    name: 'مكتبة جامعة القاهرة',
    nameEn: 'Cairo University Library',
    type: 'university',
    address: 'جامعة القاهرة، الجيزة',
    city: 'الجيزة',
    country: 'مصر',
    rating: 4.3,
    website: 'https://cu.edu.eg',
    specializations: ['طب', 'هندسة', 'علوم', 'آداب', 'حقوق'],
    lat: 30.0261,
    lng: 31.2006,
  },
  {
    id: 'mrc',
    name: 'المركز القومي للبحوث',
    nameEn: 'National Research Centre',
    type: 'research_center',
    address: 'الدقي، الجيزة',
    city: 'الجيزة',
    country: 'مصر',
    rating: 4.4,
    website: 'https://www.nrc.sci.eg',
    specializations: ['علوم', 'طب', 'صيدلة', 'زراعة', 'هندسة'],
    lat: 30.0478,
    lng: 31.2103,
  },
  {
    id: 'aast',
    name: 'مكتبة جامعة الإسكندرية',
    nameEn: 'Alexandria University Library',
    type: 'university',
    address: 'الشاطبي، الإسكندرية',
    city: 'الإسكندرية',
    country: 'مصر',
    rating: 4.2,
    specializations: ['طب', 'هندسة', 'علوم', 'صيدلة'],
    lat: 31.2009,
    lng: 29.9187,
  },
  {
    id: 'ainshams',
    name: 'مكتبة جامعة عين شمس',
    nameEn: 'Ain Shams University Library',
    type: 'university',
    address: 'العباسية، القاهرة',
    city: 'القاهرة',
    country: 'مصر',
    rating: 4.1,
    specializations: ['طب', 'هندسة', 'علوم', 'آداب', 'تربية'],
    lat: 30.0747,
    lng: 31.2791,
  },
  // Saudi Arabia
  {
    id: 'kfnl',
    name: 'مكتبة الملك فهد الوطنية',
    nameEn: 'King Fahd National Library',
    type: 'library',
    address: 'طريق الملك فهد، الرياض',
    city: 'الرياض',
    country: 'السعودية',
    rating: 4.7,
    website: 'https://www.kfnl.gov.sa',
    specializations: ['تراث', 'وثائق', 'تاريخ إسلامي', 'تربية'],
    lat: 24.6877,
    lng: 46.7219,
  },
  {
    id: 'kaust',
    name: 'جامعة الملك عبدالله للعلوم والتقنية',
    nameEn: 'KAUST',
    type: 'research_center',
    address: 'ثول، جدة',
    city: 'جدة',
    country: 'السعودية',
    rating: 4.8,
    website: 'https://www.kaust.edu.sa',
    specializations: ['علوم', 'هندسة', 'تكنولوجيا', 'طاقة', 'مياه'],
    lat: 22.3077,
    lng: 39.1025,
  },
  {
    id: 'ksu',
    name: 'مكتبة جامعة الملك سعود',
    nameEn: 'King Saud University Library',
    type: 'university',
    address: 'الرياض',
    city: 'الرياض',
    country: 'السعودية',
    rating: 4.4,
    specializations: ['طب', 'هندسة', 'علوم', 'آداب', 'إدارة'],
    lat: 24.7255,
    lng: 46.6380,
  },
  // UAE
  {
    id: 'qnl',
    name: 'مكتبة قطر الوطنية',
    nameEn: 'Qatar National Library',
    type: 'library',
    address: 'التعليم، الدوحة',
    city: 'الدوحة',
    country: 'قطر',
    rating: 4.8,
    website: 'https://www.qnl.qa',
    specializations: ['تراث عربي', 'تراث إسلامي', 'علوم'],
    lat: 25.3176,
    lng: 51.4360,
  },
  // USA
  {
    id: 'loc',
    name: 'مكتبة الكونغرس',
    nameEn: 'Library of Congress',
    type: 'library',
    address: '101 Independence Ave SE, Washington, DC',
    city: 'Washington',
    country: 'الولايات المتحدة',
    rating: 4.8,
    website: 'https://www.loc.gov',
    specializations: ['جميع التخصصات', 'تاريخ', 'قانون', 'علوم سياسية'],
    lat: 38.8887,
    lng: -77.0048,
  },
  {
    id: 'harvard-lib',
    name: 'مكتبة جامعة هارفارد',
    nameEn: 'Harvard University Library',
    type: 'university',
    address: 'Cambridge, Massachusetts',
    city: 'Cambridge',
    country: 'الولايات المتحدة',
    rating: 4.9,
    website: 'https://library.harvard.edu',
    specializations: ['طب', 'قانون', 'أعمال', 'علوم', 'آداب'],
    lat: 42.3745,
    lng: -71.1170,
  },
  // UK
  {
    id: 'bl',
    name: 'المكتبة البريطانية',
    nameEn: 'British Library',
    type: 'library',
    address: '96 Euston Road, London',
    city: 'لندن',
    country: 'المملكة المتحدة',
    rating: 4.7,
    website: 'https://www.bl.uk',
    specializations: ['جميع التخصصات', 'مخطوطات', 'خرائط'],
    lat: 51.5299,
    lng: -0.1277,
  },
  {
    id: 'oxford',
    name: 'مكتبة بودليان - أكسفورد',
    nameEn: 'Bodleian Library',
    type: 'university',
    address: 'Broad Street, Oxford',
    city: 'أكسفورد',
    country: 'المملكة المتحدة',
    rating: 4.8,
    website: 'https://www.bodleian.ox.ac.uk',
    specializations: ['جميع التخصصات', 'مخطوطات', 'تراث'],
    lat: 51.7532,
    lng: -1.2540,
  },
  // France
  {
    id: 'bnf',
    name: 'المكتبة الوطنية الفرنسية',
    nameEn: 'Bibliothèque nationale de France',
    type: 'library',
    address: 'Quai François-Mauriac, Paris',
    city: 'باريس',
    country: 'فرنسا',
    rating: 4.6,
    website: 'https://www.bnf.fr',
    specializations: ['جميع التخصصات', 'مخطوطات', 'خرائط'],
    lat: 48.8336,
    lng: 2.3760,
  },
  // Germany
  {
    id: 'staatsbibliothek',
    name: 'مكتبة برلين الحكومية',
    nameEn: 'Berlin State Library',
    type: 'library',
    address: 'Unter den Linden 8, Berlin',
    city: 'برلين',
    country: 'ألمانيا',
    rating: 4.5,
    website: 'https://www.sbb.spk-berlin.de',
    specializations: ['جميع التخصصات', 'تراث', 'مخطوطات شرقية'],
    lat: 52.5163,
    lng: 13.3923,
  },
  // Japan
  {
    id: 'ndl',
    name: 'المكتبة الوطنية اليابانية',
    nameEn: 'National Diet Library',
    type: 'library',
    address: 'Chiyoda City, Tokyo',
    city: 'طوكيو',
    country: 'اليابان',
    rating: 4.5,
    website: 'https://www.ndl.go.jp',
    specializations: ['جميع التخصصات', 'تراث ياباني'],
    lat: 35.6762,
    lng: 139.7448,
  },
  // China
  {
    id: 'nlc',
    name: 'المكتبة الوطنية الصينية',
    nameEn: 'National Library of China',
    type: 'library',
    address: 'Haidian District, Beijing',
    city: 'بكين',
    country: 'الصين',
    rating: 4.6,
    website: 'https://www.nlc.cn',
    specializations: ['جميع التخصصات', 'تراث صيني'],
    lat: 39.9391,
    lng: 116.3225,
  },
];

// Calculate distance between two points
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export async function POST(request: NextRequest) {
  try {
    const { lat, lng, query, country, specialization, type } = await request.json();

    let libraries = [...globalLibraries];

    // Filter by country
    if (country && country !== 'all') {
      const countryName = {
        'EG': 'مصر',
        'SA': 'السعودية',
        'AE': 'الإمارات',
        'QA': 'قطر',
        'JO': 'الأردن',
        'MA': 'المغرب',
        'TN': 'تونس',
        'US': 'الولايات المتحدة',
        'GB': 'المملكة المتحدة',
        'FR': 'فرنسا',
        'DE': 'ألمانيا',
        'JP': 'اليابان',
        'CN': 'الصين',
      }[country] || country;
      
      libraries = libraries.filter(lib => lib.country.includes(countryName));
    }

    // Filter by type
    if (type && type !== 'all') {
      libraries = libraries.filter(lib => lib.type === type);
    }

    // Filter by specialization
    if (specialization && specialization !== 'all') {
      const specNames: Record<string, string[]> = {
        'medicine': ['طب', 'صحة', 'صيدلة'],
        'engineering': ['هندسة', 'تكنولوجيا'],
        'science': ['علوم', 'فيزياء', 'كيمياء'],
        'humanities': ['آداب', 'تاريخ', 'تراث'],
        'law': ['قانون', 'علوم سياسية'],
        'business': ['إدارة', 'أعمال', 'اقتصاد'],
        'education': ['تربية', 'تعليم'],
        'it': ['حاسب', 'تقنية', 'برمجة'],
        'agriculture': ['زراعة', 'بيئة'],
        'heritage': ['تراث', 'مخطوطات', 'وثائق'],
      };
      
      const keywords = specNames[specialization] || [specialization];
      libraries = libraries.filter(lib => 
        lib.specializations.some(s => 
          keywords.some(k => s.toLowerCase().includes(k.toLowerCase()))
        )
      );
    }

    // Filter by search query
    if (query && query.trim()) {
      const searchLower = query.toLowerCase();
      libraries = libraries.filter(lib =>
        lib.name.toLowerCase().includes(searchLower) ||
        lib.nameEn?.toLowerCase().includes(searchLower) ||
        lib.city.toLowerCase().includes(searchLower) ||
        lib.country.toLowerCase().includes(searchLower)
      );
    }

    // Calculate distances and sort if location provided
    if (lat && lng) {
      libraries = libraries.map(lib => ({
        ...lib,
        distance: `${calculateDistance(lat, lng, lib.lat, lib.lng).toFixed(1)} كم`,
      })).sort((a, b) => {
        const distA = parseFloat(a.distance?.replace(' كم', '') || '999');
        const distB = parseFloat(b.distance?.replace(' كم', '') || '999');
        return distA - distB;
      });
    }

    // If web search is needed for more results
    if (query && query.trim() && libraries.length < 5) {
      try {
        const zai = await ZAI.create();
        const searchResult = await zai.functions.invoke('web_search', {
          query: `${query} library research center university`,
          num: 10,
        });

        if (Array.isArray(searchResult)) {
          searchResult.forEach((item: any, index: number) => {
            libraries.push({
              id: `search-${Date.now()}-${index}`,
              name: item.name || query,
              type: 'library',
              address: item.snippet?.substring(0, 100) || '',
              city: item.host_name || '',
              country: '',
              website: item.url,
              specializations: [],
              lat: 0,
              lng: 0,
            });
          });
        }
      } catch (searchError) {
        console.error('Web search error:', searchError);
      }
    }

    return NextResponse.json({ 
      libraries: libraries.slice(0, 20),
      total: libraries.length,
    });
  } catch (error) {
    console.error('Libraries fetch error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء البحث عن المكتبات' },
      { status: 500 }
    );
  }
}
