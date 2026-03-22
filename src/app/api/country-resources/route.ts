import { NextRequest, NextResponse } from 'next/server';

// Countries database
const countriesData: Record<string, {
  name: string;
  nameEn: string;
  flag: string;
  language: string;
  databases: Array<{ name: string; url: string }>;
  universities: string[];
  researchCenters: string[];
}> = {
  EG: {
    name: 'مصر',
    nameEn: 'Egypt',
    flag: '🇪🇬',
    language: 'ar',
    databases: [
      { name: 'اتحاد مكتبات الجامعات المصرية', url: 'https://srv3.eulc.edu.eg' },
      { name: 'دار الكتب والوثائق القومية', url: 'https://www.darelkutub.gov.eg' },
      { name: 'المكتبة الرقمية المصرية', url: 'https://www.eulc.edu.eg' },
    ],
    universities: ['جامعة القاهرة', 'جامعة الإسكندرية', 'جامعة عين شمس', 'جامعة أسيوط'],
    researchCenters: ['المركز القومي للبحوث', 'مركز البحوث الزراعية'],
  },
  SA: {
    name: 'السعودية',
    nameEn: 'Saudi Arabia',
    flag: '🇸🇦',
    language: 'ar',
    databases: [
      { name: 'مكتبة الملك فهد الوطنية', url: 'https://www.kfnl.gov.sa' },
      { name: 'الرباط السعودي للمعلومات', url: 'https://www.sri.edu.sa' },
    ],
    universities: ['جامعة الملك سعود', 'جامعة الملك عبدالعزيز', 'جامعة الإمام محمد بن سعود'],
    researchCenters: ['مدينة الملك عبدالعزيز للعلوم والتقنية'],
  },
  AE: {
    name: 'الإمارات',
    nameEn: 'UAE',
    flag: '🇦🇪',
    language: 'ar',
    databases: [
      { name: 'مكتبة جامعة الإمارات', url: 'https://www.uaeu.ac.ae/library' },
    ],
    universities: ['جامعة الإمارات', 'جامعة خليفة', 'جامعة نيويورك أبوظبي'],
    researchCenters: ['مركز أبحاث الطاقة'],
  },
  QA: {
    name: 'قطر',
    nameEn: 'Qatar',
    flag: '🇶🇦',
    language: 'ar',
    databases: [
      { name: 'مكتبة قطر الوطنية', url: 'https://www.qnl.qa' },
    ],
    universities: ['جامعة قطر', 'جامعة حمد بن خليفة'],
    researchCenters: ['مركز قطر للبحوث الاجتماعية'],
  },
  JO: {
    name: 'الأردن',
    nameEn: 'Jordan',
    flag: '🇯🇴',
    language: 'ar',
    databases: [
      { name: 'المكتبة الوطنية الأردنية', url: 'https://www.nl.gov.jo' },
    ],
    universities: ['جامعة الأردن', 'جامعة اليرموك', 'جامعة العلوم والتكنولوجيا'],
    researchCenters: ['المجلس الأعلى للعلوم والتكنولوجيا'],
  },
  US: {
    name: 'الولايات المتحدة',
    nameEn: 'United States',
    flag: '🇺🇸',
    language: 'en',
    databases: [
      { name: 'Library of Congress', url: 'https://www.loc.gov' },
      { name: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov' },
      { name: 'Google Scholar', url: 'https://scholar.google.com' },
      { name: 'JSTOR', url: 'https://www.jstor.org' },
    ],
    universities: ['Harvard University', 'MIT', 'Stanford University'],
    researchCenters: ['NASA', 'NIH', 'NSF'],
  },
  GB: {
    name: 'المملكة المتحدة',
    nameEn: 'United Kingdom',
    flag: '🇬🇧',
    language: 'en',
    databases: [
      { name: 'British Library', url: 'https://www.bl.uk' },
      { name: 'Oxford University Research Archive', url: 'https://ora.ox.ac.uk' },
    ],
    universities: ['University of Oxford', 'University of Cambridge', 'Imperial College London'],
    researchCenters: ['The Royal Society', 'British Academy'],
  },
  FR: {
    name: 'فرنسا',
    nameEn: 'France',
    flag: '🇫🇷',
    language: 'fr',
    databases: [
      { name: 'Bibliothèque nationale de France', url: 'https://www.bnf.fr' },
      { name: 'CAIRN', url: 'https://www.cairn.info' },
    ],
    universities: ['Sorbonne University', 'École Normale Supérieure'],
    researchCenters: ['CNRS', 'INSERM'],
  },
  DE: {
    name: 'ألمانيا',
    nameEn: 'Germany',
    flag: '🇩🇪',
    language: 'de',
    databases: [
      { name: 'Deutsche Nationalbibliothek', url: 'https://www.dnb.de' },
    ],
    universities: ['Ludwig Maximilian University', 'Heidelberg University'],
    researchCenters: ['Max Planck Society', 'Fraunhofer Society'],
  },
  JP: {
    name: 'اليابان',
    nameEn: 'Japan',
    flag: '🇯🇵',
    language: 'ja',
    databases: [
      { name: 'National Diet Library', url: 'https://www.ndl.go.jp' },
      { name: 'CiNii', url: 'https://cir.nii.ac.jp' },
    ],
    universities: ['University of Tokyo', 'Kyoto University'],
    researchCenters: ['RIKEN', 'JST'],
  },
  CN: {
    name: 'الصين',
    nameEn: 'China',
    flag: '🇨🇳',
    language: 'zh',
    databases: [
      { name: 'National Library of China', url: 'https://www.nlc.cn' },
      { name: 'CNKI', url: 'https://www.cnki.net' },
    ],
    universities: ['Peking University', 'Tsinghua University'],
    researchCenters: ['Chinese Academy of Sciences'],
  },
};

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const countryCode = searchParams.get('country');
    
    if (!countryCode) {
      const summary = Object.entries(countriesData).map(([code, data]) => ({
        code,
        name: data.name,
        nameEn: data.nameEn,
        flag: data.flag,
        databasesCount: data.databases.length,
        universitiesCount: data.universities.length,
      }));
      
      return NextResponse.json({ countries: summary });
    }
    
    const countryData = countriesData[countryCode];
    
    if (!countryData) {
      return NextResponse.json({ 
        error: 'Country not found' 
      }, { status: 404 });
    }
    
    return NextResponse.json({
      country: {
        code: countryCode,
        ...countryData,
      },
    });
  } catch (error) {
    console.error('Country resources error:', error);
    return NextResponse.json(
      { error: 'Failed to get country resources' },
      { status: 500 }
    );
  }
}
