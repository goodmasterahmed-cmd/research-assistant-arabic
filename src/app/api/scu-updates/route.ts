import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// روابط المجلس الأعلى للجامعات الرسمية
const SCU_URLS = {
  main: 'https://scu.eg',
  news: 'https://scu.eg/news',
  decisions: 'https://scu.eg/download',
  electronicPublications: 'https://scu.eg/%D9%85%D8%B7%D8%A8%D9%88%D8%B9%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%B3-%D8%A7%D9%84%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D8%A9',
  equivalenceGuide: 'https://scu.eg/download/guide-to-equivalence-of-academic-degrees-2024',
  newProgramsGuide: 'https://scu.eg/download/guide-to-new-programs-at-egyptian-public-universities-2024-2025',
};

// الكلمات المفتاحية للبحث عن القرارات المتعلقة بالرسائل العلمية
const THESIS_KEYWORDS = [
  'رسائل علمية',
  'ماجستير',
  'دكتوراه',
  'دراسات عليا',
  'الإشراف على الرسائل',
  'قواعد كتابة',
  'تنسيق الرسائل',
  'النشر العلمي',
  'معادلة الدرجات',
  'قرار وزير',
  'المجلس الأعلى للجامعات',
];

interface SCUDecision {
  title: string;
  url: string;
  date: string;
  summary: string;
  type: 'decision' | 'guide' | 'news' | 'regulation';
  keywords: string[];
}

interface SCUUpdate {
  lastChecked: string;
  decisions: SCUDecision[];
  guides: SCUDecision[];
  news: SCUDecision[];
  latestRegulations: SCUDecision[];
}

// دالة لقراءة صفحة من الموقع
async function fetchPageContent(url: string): Promise<any> {
  try {
    const zai = await ZAI.create();
    const result = await zai.functions.invoke('page_reader', { url });
    return result.data;
  } catch (error) {
    console.error(`Error fetching ${url}:`, error);
    return null;
  }
}

// دالة للبحث عن القرارات باستخدام البحث على الويب
async function searchSCUDecisions(query: string): Promise<any[]> {
  try {
    const zai = await ZAI.create();
    const results = await zai.functions.invoke('web_search', {
      query: query,
      num: 10
    });
    return results || [];
  } catch (error) {
    console.error('Search error:', error);
    return [];
  }
}

// دالة لاستخراج القرارات من المحتوى
function extractDecisionsFromContent(content: string, sourceUrl: string): SCUDecision[] {
  const decisions: SCUDecision[] = [];
  
  // البحث عن أنماط القرارات
  const decisionPatterns = [
    /قرار\s+(وزير|رئيس|المجلس)\s+[^.]{10,200}/g,
    /القرار\s+الوزاري\s+رقم\s*\([^)]+\)[^.]{10,200}/g,
    /وافق\s+المجلس\s+الأعلى\s+للجامعات[^.]{10,200}/g,
    /صدر\s+القرار[^.]{10,200}/g,
    /اعتماد[^.]{10,150}/g,
  ];
  
  for (const pattern of decisionPatterns) {
    const matches = content.match(pattern) || [];
    for (const match of matches) {
      // التحقق من الكلمات المفتاحية
      const hasKeywords = THESIS_KEYWORDS.some(kw => 
        match.toLowerCase().includes(kw.toLowerCase())
      );
      
      if (hasKeywords || match.includes('جامعات') || match.includes('دراسات')) {
        decisions.push({
          title: match.substring(0, 100).trim(),
          url: sourceUrl,
          date: extractDate(match) || new Date().toISOString().split('T')[0],
          summary: match,
          type: 'decision',
          keywords: THESIS_KEYWORDS.filter(kw => 
            match.toLowerCase().includes(kw.toLowerCase())
          ),
        });
      }
    }
  }
  
  return decisions;
}

// دالة لاستخراج التاريخ من النص
function extractDate(text: string): string | null {
  const datePatterns = [
    /(\d{1,2})\/(\d{1,2})\/(\d{4})/,
    /(\d{4})-(\d{2})-(\d{2})/,
    /(\d{1,2})\s*(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)\s*(\d{4})/i,
  ];
  
  for (const pattern of datePatterns) {
    const match = text.match(pattern);
    if (match) {
      return match[0];
    }
  }
  return null;
}

// GET endpoint - جلب التحديثات من المجلس الأعلى للجامعات
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const query = searchParams.get('query');

  try {
    // جلب آخر الأخبار والقرارات
    if (action === 'latest') {
      const zai = await ZAI.create();
      
      // البحث عن آخر القرارات المتعلقة بالرسائل العلمية
      const searchQueries = [
        'المجلس الأعلى للجامعات قرارات رسائل الماجستير والدكتوراه 2025',
        'تعليمات كتابة الرسائل العلمية مصر 2025',
        'قرارات المجلس الأعلى للجامعات الدراسات العليا',
      ];
      
      const allResults: any[] = [];
      
      for (const q of searchQueries) {
        const results = await zai.functions.invoke('web_search', {
          query: q,
          num: 5,
          recency_days: 90 // آخر 90 يوم
        });
        
        if (results && Array.isArray(results)) {
          allResults.push(...results);
        }
      }
      
      // تصفية النتائج وإزالة المكررات
      const uniqueResults = allResults.filter((result, index, self) =>
        index === self.findIndex(r => r.url === result.url)
      );
      
      // تحويل النتائج إلى قرارات
      const decisions: SCUDecision[] = uniqueResults.map(result => ({
        title: result.name,
        url: result.url,
        date: result.date || new Date().toISOString().split('T')[0],
        summary: result.snippet,
        type: result.url.includes('scu.eg') ? 'decision' as const : 'news' as const,
        keywords: THESIS_KEYWORDS.filter(kw => 
          (result.name + result.snippet).toLowerCase().includes(kw.toLowerCase())
        ),
      }));
      
      // تصنيف القرارات
      const update: SCUUpdate = {
        lastChecked: new Date().toISOString(),
        decisions: decisions.filter(d => d.type === 'decision' || d.url.includes('scu.eg')),
        guides: decisions.filter(d => 
          d.title.includes('دليل') || d.title.includes('تعليمات')
        ),
        news: decisions.filter(d => 
          d.title.includes('جديد') || d.title.includes('إعلان') || d.title.includes('قرار')
        ),
        latestRegulations: decisions.filter(d =>
          d.title.includes('تنظيم') || d.title.includes('لائحة') || d.title.includes('قواعد')
        ),
      };
      
      return NextResponse.json(update);
    }
    
    // البحث المباشر
    if (action === 'search' && query) {
      const results = await searchSCUDecisions(query);
      
      return NextResponse.json({
        query,
        results: results.map(r => ({
          title: r.name,
          url: r.url,
          summary: r.snippet,
          date: r.date,
          source: r.host_name,
        })),
      });
    }
    
    // جلب محتوى صفحة محددة
    if (action === 'page' && query) {
      const content = await fetchPageContent(query);
      
      if (content) {
        const decisions = extractDecisionsFromContent(
          content.html || content.text || '',
          query
        );
        
        return NextResponse.json({
          url: query,
          title: content.title,
          decisions,
          publishTime: content.publish_time,
        });
      }
      
      return NextResponse.json({ error: 'فشل في جلب المحتوى' }, { status: 404 });
    }
    
    // جلب الأدلة الرسمية
    if (action === 'guides') {
      return NextResponse.json({
        guides: [
          {
            title: 'دليل معادلات الدرجات العلمية 2024',
            url: SCU_URLS.equivalenceGuide,
            description: 'دليل رسمي للمجلس الأعلى للجامعات لمعادلة الدرجات العلمية',
            type: 'equivalence',
          },
          {
            title: 'دليل البرامج الجديدة بالجامعات الحكومية 2024-2025',
            url: SCU_URLS.newProgramsGuide,
            description: 'دليل البرامج الأكاديمية الجديدة في الجامعات المصرية',
            type: 'programs',
          },
          {
            title: 'مطبوعات المجلس الإلكترونية',
            url: SCU_URLS.electronicPublications,
            description: 'جميع المطبوعات الإلكترونية للمجلس الأعلى للجامعات',
            type: 'publications',
          },
        ],
        officialLinks: [
          {
            title: 'المجلس الأعلى للجامعات - الموقع الرسمي',
            url: SCU_URLS.main,
            description: 'الموقع الرسمي للمجلس الأعلى للجامعات في مصر',
          },
          {
            title: 'أخبار المجلس',
            url: SCU_URLS.news,
            description: 'آخر أخبار وقرارات المجلس الأعلى للجامعات',
          },
        ],
      });
    }
    
    // الرد الافتراضي
    return NextResponse.json({
      message: 'SCU Updates API',
      endpoints: {
        latest: '/api/scu-updates?action=latest - آخر القرارات والأخبار',
        search: '/api/scu-updates?action=search&query=بحث - البحث عن قرارات',
        page: '/api/scu-updates?action=page&query=url - جلب محتوى صفحة',
        guides: '/api/scu-updates?action=guides - الأدلة الرسمية',
      },
      officialSources: SCU_URLS,
    });
    
  } catch (error) {
    console.error('SCU Updates error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في جلب التحديثات' },
      { status: 500 }
    );
  }
}

// POST endpoint - تحليل قرار معين
export async function POST(request: NextRequest) {
  try {
    const { action, url, content } = await request.json();
    
    if (action === 'analyze' && (url || content)) {
      const zai = await ZAI.create();
      
      let textContent = content;
      
      // جلب المحتوى من الرابط إذا لم يتم توفير النص
      if (url && !content) {
        const pageData = await fetchPageContent(url);
        textContent = pageData?.text || pageData?.html || '';
      }
      
      // تحليل المحتوى باستخدام AI
      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `أنت خبير في القرارات الأكاديمية والتعليم العالي المصري.
            قم بتحليل القرار واستخراج:
            1. ملخص القرار
            2. الجهة المصدرة
            3. تاريخ الصدور
            4. الجهات المستهدفة
            5. النقاط الرئيسية
            6. تأثيره على الرسائل العلمية
            7. الإجراءات المطلوبة من الباحثين`,
          },
          {
            role: 'user',
            content: `قم بتحليل هذا القرار/المحتوى:\n\n${textContent}`,
          },
        ],
        temperature: 0.3,
      });
      
      const analysis = completion.choices[0]?.message?.content || '';
      
      return NextResponse.json({
        success: true,
        analysis,
        sourceUrl: url,
        analyzedAt: new Date().toISOString(),
      });
    }
    
    return NextResponse.json({ error: 'إجراء غير معروف' }, { status: 400 });
    
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في التحليل' },
      { status: 500 }
    );
  }
}
