import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// روابط بنك المعرفة المصري
const EKB_URLS = {
  main: 'https://journals.ekb.eg',
  search: 'https://journals.ekb.eg/index.php/journals/search',
  journals: 'https://journals.ekb.eg/list_0.html',
  advancedSearch: 'https://journals.ekb.eg/index.php/journals/advanced_search',
  springer: 'https://link.springer.com',
  proquest: 'https://www.proquest.com',
  elsevier: 'https://www.sciencedirect.com',
  ebsco: 'https://www.ebsco.com',
  jstor: 'https://www.jstor.org',
};

// قواعد البيانات المتاحة في بنك المعرفة
const DATABASES = [
  {
    id: 'ekb-journals',
    name: 'المجلات العلمية المصرية',
    nameEn: 'Egyptian Journals',
    url: 'https://journals.ekb.eg',
    description: 'أكثر من 788 مجلة علمية مصرية محكمة',
    type: 'journals',
    count: '216,000+ مقال',
  },
  {
    id: 'springer',
    name: 'Springer Nature',
    nameEn: 'Springer Nature',
    url: 'https://link.springer.com',
    description: 'دوريات وكتب علمية في جميع المجالات',
    type: 'publisher',
    count: '12 مليون+ مقال',
  },
  {
    id: 'sciencedirect',
    name: 'Science Direct - Elsevier',
    nameEn: 'Science Direct',
    url: 'https://www.sciencedirect.com',
    description: 'أكبر قاعدة بيانات علمية في العالم',
    type: 'publisher',
    count: '18 مليون+ مقال',
  },
  {
    id: 'proquest',
    name: 'ProQuest',
    nameEn: 'ProQuest',
    url: 'https://www.proquest.com',
    description: 'قاعدة بيانات شاملة للأبحاث والرسائل',
    type: 'database',
    count: '47 مليون+ سجل',
  },
  {
    id: 'jstor',
    name: 'JSTOR',
    nameEn: 'JSTOR',
    url: 'https://www.jstor.org',
    description: 'أرشيف رقمي للمجلات الأكاديمية',
    type: 'archive',
    count: '12 مليون+ مقال',
  },
  {
    id: 'ebsco',
    name: 'EBSCO',
    nameEn: 'EBSCO',
    url: 'https://www.ebsco.com',
    description: 'قواعد بيانات أكاديمية متخصصة',
    type: 'database',
    count: 'ملايين المقالات',
  },
  {
    id: 'ieee',
    name: 'IEEE Xplore',
    nameEn: 'IEEE Xplore',
    url: 'https://ieeexplore.ieee.org',
    description: 'أبحاث الهندسة والتكنولوجيا',
    type: 'publisher',
    count: '5 مليون+ مقال',
  },
  {
    id: 'clarivate',
    name: 'Web of Science',
    nameEn: 'Web of Science',
    url: 'https://www.webofscience.com',
    description: 'قاعدة البيانات العالمية للاستشهادات',
    type: 'database',
    count: '1.9 مليار+ استشهاد',
  },
];

// التخصصات العلمية
const DISCIPLINES = [
  { id: 'all', name: 'جميع التخصصات', nameEn: 'All Disciplines' },
  { id: 'medicine', name: 'الطب والعلوم الصحية', nameEn: 'Medicine & Health Sciences' },
  { id: 'engineering', name: 'الهندسة والتكنولوجيا', nameEn: 'Engineering & Technology' },
  { id: 'science', name: 'العلوم الطبيعية', nameEn: 'Natural Sciences' },
  { id: 'agriculture', name: 'العلوم الزراعية', nameEn: 'Agricultural Sciences' },
  { id: 'social', name: 'العلوم الاجتماعية', nameEn: 'Social Sciences' },
  { id: 'humanities', name: 'العلوم الإنسانية', nameEn: 'Humanities' },
  { id: 'education', name: 'التربية والتعليم', nameEn: 'Education' },
  { id: 'economics', name: 'الاقتصاد والأعمال', nameEn: 'Economics & Business' },
  { id: 'law', name: 'القانون والشريعة', nameEn: 'Law & Sharia' },
  { id: 'arts', name: 'الفنون والآداب', nameEn: 'Arts & Literature' },
  { id: 'it', name: 'تكنولوجيا المعلومات', nameEn: 'Information Technology' },
  { id: 'environment', name: 'العلوم البيئية', nameEn: 'Environmental Sciences' },
  { id: 'pharmacy', name: 'الصيدلة والعلوم الصيدلانية', nameEn: 'Pharmacy' },
  { id: 'veterinary', name: 'الطب البيطري', nameEn: 'Veterinary Medicine' },
];

interface SearchResult {
  title: string;
  authors: string[];
  abstract: string;
  journal: string;
  year: string;
  volume: string;
  issue: string;
  pages: string;
  doi: string;
  url: string;
  pdfUrl: string | null;
  source: string;
  keywords: string[];
  type: 'article' | 'thesis' | 'book' | 'conference';
}

// البحث في بنك المعرفة باستخدام البحث على الويب
async function searchEKB(query: string, discipline?: string, source?: string): Promise<SearchResult[]> {
  try {
    const zai = await ZAI.create();
    
    // بناء استعلام البحث
    let searchQuery = query;
    if (discipline && discipline !== 'all') {
      const disciplineObj = DISCIPLINES.find(d => d.id === discipline);
      if (disciplineObj) {
        searchQuery += ` ${disciplineObj.nameEn}`;
      }
    }
    
    // إضافة موقع بنك المعرفة
    searchQuery += ` site:journals.ekb.eg OR site:ekb.eg`;
    
    const results = await zai.functions.invoke('web_search', {
      query: searchQuery,
      num: 15
    });
    
    if (!results || !Array.isArray(results)) {
      return [];
    }
    
    // تحويل النتائج
    const searchResults: SearchResult[] = results.map((result: any) => ({
      title: result.name || 'بدون عنوان',
      authors: extractAuthors(result.snippet),
      abstract: result.snippet || '',
      journal: extractJournal(result.snippet),
      year: extractYear(result.snippet) || extractYear(result.name),
      volume: '',
      issue: '',
      pages: '',
      doi: '',
      url: result.url,
      pdfUrl: result.url?.includes('.pdf') ? result.url : findPdfUrl(result),
      source: result.host_name,
      keywords: extractKeywords(result.snippet),
      type: 'article' as const,
    }));
    
    return searchResults;
  } catch (error) {
    console.error('EKB Search error:', error);
    return [];
  }
}

// البحث في الناشرين الدوليين
async function searchInternationalDB(query: string, database?: string): Promise<SearchResult[]> {
  try {
    const zai = await ZAI.create();
    
    let siteFilter = '';
    const db = DATABASES.find(d => d.id === database);
    
    if (db) {
      const url = new URL(db.url);
      siteFilter = `site:${url.hostname}`;
    }
    
    const searchQuery = `${query} academic research paper ${siteFilter}`;
    
    const results = await zai.functions.invoke('web_search', {
      query: searchQuery,
      num: 10
    });
    
    if (!results || !Array.isArray(results)) {
      return [];
    }
    
    return results.map((result: any) => ({
      title: result.name || 'بدون عنوان',
      authors: extractAuthors(result.snippet),
      abstract: result.snippet || '',
      journal: extractJournal(result.snippet),
      year: extractYear(result.snippet) || extractYear(result.name),
      volume: '',
      issue: '',
      pages: '',
      doi: extractDOI(result.url),
      url: result.url,
      pdfUrl: result.url?.includes('.pdf') ? result.url : null,
      source: result.host_name,
      keywords: extractKeywords(result.snippet),
      type: 'article' as const,
    }));
  } catch (error) {
    console.error('International DB search error:', error);
    return [];
  }
}

// دوال مساعدة
function extractAuthors(text: string): string[] {
  // استخراج أسماء المؤلفين من النص
  const patterns = [
    /(?:Author[s]?:|By|الكاتب:)\s*([^.\n]+)/i,
    /^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/gm,
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return match.slice(0, 5).map(a => a.trim());
    }
  }
  return [];
}

function extractJournal(text: string): string {
  const patterns = [
    /(?:Journal|مجلة)[:\s]+([^,\n]+)/i,
    /Published in[:\s]+([^,\n]+)/i,
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return match[1].trim();
    }
  }
  return '';
}

function extractYear(text: string): string {
  const yearMatch = text.match(/\b(19|20)\d{2}\b/);
  return yearMatch ? yearMatch[0] : '';
}

function extractKeywords(text: string): string[] {
  // استخراج الكلمات المفتاحية
  const keywords: string[] = [];
  const patterns = [
    /(?:Keywords|الكلمات المفتاحية)[:\s]+([^.\n]+)/i,
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      keywords.push(...match[1].split(/[,;،]/).map(k => k.trim()).filter(k => k.length > 2));
    }
  }
  
  return keywords.slice(0, 10);
}

function findPdfUrl(result: any): string | null {
  // البحث عن رابط PDF
  if (result.url?.includes('pdf')) {
    return result.url;
  }
  return null;
}

function extractDOI(url: string): string {
  const doiMatch = url.match(/10\.\d{4,}\/[^\s&]+/);
  return doiMatch ? doiMatch[0] : '';
}

// GET endpoint
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const query = searchParams.get('query');
  const discipline = searchParams.get('discipline');
  const database = searchParams.get('database');

  try {
    // جلب قواعد البيانات المتاحة
    if (action === 'databases') {
      return NextResponse.json({
        databases: DATABASES,
        disciplines: DISCIPLINES,
        urls: EKB_URLS,
      });
    }
    
    // البحث في بنك المعرفة
    if (action === 'search' && query) {
      let results: SearchResult[] = [];
      
      if (database && database !== 'ekb-journals') {
        // البحث في قاعدة بيانات دولية
        results = await searchInternationalDB(query, database);
      } else {
        // البحث في بنك المعرفة المصري
        results = await searchEKB(query, discipline);
      }
      
      return NextResponse.json({
        query,
        discipline: discipline || 'all',
        database: database || 'ekb-journals',
        totalResults: results.length,
        results,
        searchedAt: new Date().toISOString(),
      });
    }
    
    // البحث المتقدم
    if (action === 'advanced' && query) {
      const title = searchParams.get('title');
      const author = searchParams.get('author');
      const yearFrom = searchParams.get('yearFrom');
      const yearTo = searchParams.get('yearTo');
      
      let advancedQuery = query;
      if (title) advancedQuery += ` title:"${title}"`;
      if (author) advancedQuery += ` author:"${author}"`;
      if (yearFrom || yearTo) {
        advancedQuery += ` ${yearFrom || '1900'}..${yearTo || new Date().getFullYear()}`;
      }
      
      const results = await searchEKB(advancedQuery, discipline);
      
      return NextResponse.json({
        query: advancedQuery,
        filters: { title, author, yearFrom, yearTo, discipline },
        totalResults: results.length,
        results,
        searchedAt: new Date().toISOString(),
      });
    }
    
    // جلب المجلات المتاحة
    if (action === 'journals') {
      const zai = await ZAI.create();
      const results = await zai.functions.invoke('web_search', {
        query: 'site:journals.ekb.eg journal list',
        num: 20
      });
      
      return NextResponse.json({
        journals: results?.map((r: any) => ({
          name: r.name,
          url: r.url,
          description: r.snippet,
        })) || [],
        totalCount: DATABASES.find(d => d.id === 'ekb-journals')?.count || '216,000+',
      });
    }
    
    // الرد الافتراضي
    return NextResponse.json({
      name: 'بنك المعرفة المصري - API',
      description: 'واجهة برمجة للبحث في بنك المعرفة المصري وقواعد البيانات المرتبطة',
      endpoints: {
        databases: '/api/knowledge-bank?action=databases - قواعد البيانات المتاحة',
        search: '/api/knowledge-bank?action=search&query=بحث - البحث في بنك المعرفة',
        advanced: '/api/knowledge-bank?action=advanced&query=بحث&author=الكاتب - البحث المتقدم',
        journals: '/api/knowledge-bank?action=journals - المجلات المتاحة',
      },
      stats: {
        journals: '788+ مجلة علمية',
        articles: '216,000+ مقال',
        downloads: '53 مليون+ تحميل PDF',
      },
      officialLinks: EKB_URLS,
    });
    
  } catch (error) {
    console.error('Knowledge Bank API error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في معالجة الطلب' },
      { status: 500 }
    );
  }
}

// POST endpoint - تحليل وتلخيص مقال
export async function POST(request: NextRequest) {
  try {
    const { action, url, title, content } = await request.json();
    
    if (action === 'summarize' && (content || url)) {
      const zai = await ZAI.create();
      
      let textContent = content;
      
      if (url && !content) {
        const pageData = await zai.functions.invoke('page_reader', { url });
        textContent = pageData?.data?.text || pageData?.data?.html || '';
      }
      
      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `أنت باحث أكاديمي متخصص. قم بتحليل المقال العلمي وتقديم:
            1. ملخص شامل للمقال
            2. النتائج الرئيسية
            3. المنهجية المستخدمة
            4. التوصيات
            5. الاستشهادات المقترحة`,
          },
          {
            role: 'user',
            content: `قم بتحليل هذا المقال العلمي:\nالعنوان: ${title}\n\nالمحتوى:\n${textContent}`,
          },
        ],
        temperature: 0.3,
      });
      
      return NextResponse.json({
        success: true,
        summary: completion.choices[0]?.message?.content,
        title,
        url,
        analyzedAt: new Date().toISOString(),
      });
    }
    
    if (action === 'cite') {
      const zai = await ZAI.create();
      
      // توليد الاستشهادات بتنسيقات مختلفة
      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `أنت خبير في التوثيق الأكاديمي. قم بتوليد الاستشهادات بالتنسيقات التالية:
            - APA 7th Edition
            - MLA 9th Edition
            - Chicago 17th Edition
            - Harvard
            - Vancouver`,
          },
          {
            role: 'user',
            content: `ولّد استشهادات لهذا المقال:\nالعنوان: ${title}\nالرابط: ${url}`,
          },
        ],
        temperature: 0.2,
      });
      
      return NextResponse.json({
        success: true,
        citations: completion.choices[0]?.message?.content,
        title,
        url,
      });
    }
    
    return NextResponse.json({ error: 'إجراء غير معروف' }, { status: 400 });
    
  } catch (error) {
    console.error('Knowledge Bank POST error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في معالجة الطلب' },
      { status: 500 }
    );
  }
}
