import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

const fieldNames: Record<string, string> = {
  medicine: 'الطب والعلوم الصحية',
  engineering: 'الهندسة والتكنولوجيا',
  science: 'العلوم الطبيعية',
  arts: 'الآداب والعلوم الإنسانية',
  business: 'إدارة الأعمال والاقتصاد',
  education: 'التربية والتعليم',
  law: 'القانون والعلوم السياسية',
  agriculture: 'الزراعة والعلوم البيئية',
  it: 'تقنية المعلومات وعلوم الحاسب',
  social: 'العلوم الاجتماعية',
};

const imageTypeKeywords: Record<string, string[]> = {
  illustration: ['illustration', 'diagram', 'schematic', 'drawing', 'sketch'],
  diagram: ['chart', 'graph', 'infographic', 'flowchart', 'diagram', 'visualization'],
  photo: ['photo', 'photography', 'picture', 'image', 'shot'],
  scientific: ['scientific', 'microscope', 'laboratory', 'research', 'medical', 'biology'],
  infographic: ['infographic', 'data visualization', 'information design', 'statistics'],
  presentation: ['presentation', 'slide', 'background', 'professional', 'business'],
};

export async function POST(request: NextRequest) {
  try {
    const { 
      researchText,
      researchTitle,
      researchField, 
      imageType, 
      specificTopic, 
      licenseFilter,
      additionalContext,
      specificTopic: searchTopic
    } = await request.json();

    // Support both old API (researchTitle) and new API (researchText from file)
    const textToAnalyze = researchText || researchTitle || specificTopic;
    
    if (!textToAnalyze) {
      return NextResponse.json({ error: 'يرجى رفع ملف البحث أو إدخال الموضوع' }, { status: 400 });
    }

    const zai = await ZAI.create();
    const fieldName = researchField ? fieldNames[researchField] || '' : '';
    
    // Analyze research text to extract key information
    const researchAnalysis = await analyzeResearchText(zai, textToAnalyze, fieldName);
    
    // Generate AI suggestions based on research analysis
    const aiSuggestions = await generateSmartSuggestions(zai, {
      researchText: textToAnalyze,
      researchAnalysis,
      researchTitle: researchAnalysis.title,
      researchField: fieldName,
      imageType,
      specificTopic: searchTopic || specificTopic,
      additionalContext,
    });

    // Build intelligent search queries based on analysis
    const searchQueries = buildSearchQueries({
      researchText: textToAnalyze,
      researchAnalysis,
      researchTitle: researchAnalysis.title,
      researchField: fieldName,
      imageType,
      specificTopic: searchTopic || specificTopic,
      licenseFilter,
      aiSuggestions,
    });

    const allResults: any[] = [];

    // Execute searches
    for (const searchQuery of searchQueries.slice(0, 4)) {
      try {
        const searchResult = await zai.functions.invoke('web_search', {
          query: searchQuery,
          num: 15,
        });

        if (Array.isArray(searchResult)) {
          searchResult.forEach((item: any, index: number) => {
            const source = getSourceFromUrl(item.host_name);
            allResults.push({
              id: `img-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 9)}`,
              title: item.name || researchAnalysis.title || 'صورة بحثية',
              description: item.snippet || '',
              source: source,
              sourceUrl: item.url,
              thumbnailUrl: getThumbnailUrl(item.url, item.host_name, item.snippet),
              license: getLicenseFromSource(source),
              photographer: extractPhotographer(item.name),
              dimensions: null,
              downloadUrl: item.url,
              relevance: calculateRelevance(item, { 
                researchTitle: researchAnalysis.title, 
                keywords: researchAnalysis.keywords,
                specificTopic: searchTopic, 
                fieldName 
              }),
              suggestedUse: generateSuggestedUse(source, imageType, researchAnalysis.title),
            });
          });
        }
      } catch (error) {
        console.error('Search query error:', error);
      }
    }

    // Remove duplicates and sort by relevance
    let uniqueResults = allResults.filter((result, index, self) =>
      index === self.findIndex((r) => r.sourceUrl === result.sourceUrl)
    );

    // Sort by relevance
    uniqueResults.sort((a, b) => (b.relevance || 0) - (a.relevance || 0));

    // Filter by license if specified
    if (licenseFilter === 'cc0') {
      uniqueResults = uniqueResults.filter((r) => 
        r.license.includes('CC0') || r.license.includes('مجاني')
      );
    } else if (licenseFilter === 'cc-by') {
      uniqueResults = uniqueResults.filter((r) => 
        r.license.includes('CC BY') || r.license.includes('ذكر المصدر')
      );
    } else if (licenseFilter === 'academic') {
      uniqueResults = uniqueResults.filter((r) => 
        r.license.includes('مجاني') || r.license.includes('CC') || r.license.includes('أكاديمي')
      );
    }

    return NextResponse.json({ 
      images: uniqueResults.slice(0, 24),
      aiSuggestions: aiSuggestions,
      researchAnalysis: researchAnalysis,
    });
  } catch (error) {
    console.error('Image search error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء البحث عن الصور' },
      { status: 500 }
    );
  }
}

async function analyzeResearchText(
  zai: any, 
  text: string, 
  field: string
): Promise<{ title: string; keywords: string[]; topics: string[] }> {
  try {
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `أنت خبير في تحليل الأبحاث العلمية والأكاديمية. مهمتك استخراج المعلومات الرئيسية من نص البحث لاستخدامها في البحث عن صور مناسبة.`,
        },
        {
          role: 'user',
          content: `حلل النص البحثي التالي واستخرج:
1. عنوان البحث الرئيسي (إذا لم يوجد عنوان واضح، استخلصه من المحتوى)
2. 10-15 كلمة مفتاحية أساسية بالإنجليزية للبحث عن صور
3. 5-8 مواضيع فرعية يمكن البحث عن صور لها

النص:
"""
${text.substring(0, 5000)}
"""

أجب بتنسيق JSON فقط:
{
  "title": "عنوان البحث المستخلص",
  "keywords": ["keyword1", "keyword2", ...],
  "topics": ["topic1", "topic2", ...]
}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 1000,
    });

    const responseText = completion.choices[0]?.message?.content || '';
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    // Fallback
    return {
      title: 'بحث علمي',
      keywords: extractKeywordsFromText(text),
      topics: [],
    };
  } catch (error) {
    console.error('Research analysis error:', error);
    return {
      title: 'بحث علمي',
      keywords: extractKeywordsFromText(text),
      topics: [],
    };
  }
}

function extractKeywordsFromText(text: string): string[] {
  // Simple keyword extraction
  const words = text.split(/\s+/).filter(w => w.length > 4);
  const frequency: Record<string, number> = {};
  
  words.forEach(word => {
    const lower = word.toLowerCase();
    frequency[lower] = (frequency[lower] || 0) + 1;
  });
  
  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([word]) => word);
}

function buildSearchQueries(params: {
  researchText: string;
  researchAnalysis: { title: string; keywords: string[]; topics: string[] };
  researchTitle: string;
  researchField: string;
  imageType: string | null;
  specificTopic: string | null;
  licenseFilter: string | null;
  aiSuggestions: AISuggestion[];
}): string[] {
  const { researchAnalysis, researchField, imageType, specificTopic, aiSuggestions } = params;
  const queries: string[] = [];

  // Main topic from analysis
  const mainTopic = specificTopic || researchAnalysis.title;
  const typeKeywords = imageType ? imageTypeKeywords[imageType] || [] : [];
  
  // Use extracted keywords for better search
  const topKeywords = researchAnalysis.keywords?.slice(0, 5) || [];

  // Primary search: main topic + image type + free sources
  if (typeKeywords.length > 0) {
    queries.push(`${mainTopic} ${typeKeywords.slice(0, 2).join(' ')} site:unsplash.com OR site:pexels.com OR site:pixabay.com`);
  }

  // Secondary search: using keywords
  if (topKeywords.length > 0) {
    queries.push(`${topKeywords.slice(0, 3).join(' ')} ${researchField ? researchField + ' ' : ''}research image free`);
  }

  // Tertiary search: topic + field
  queries.push(`${mainTopic} ${researchField ? researchField + ' ' : ''}royalty free image`);

  // Wikimedia Commons search
  queries.push(`${mainTopic} site:commons.wikimedia.org OR site:flickr.com/commons`);

  // Add AI suggested search terms
  aiSuggestions.slice(0, 3).forEach((suggestion) => {
    queries.push(`${suggestion.searchTerm} free stock image`);
  });

  // Topic-based searches
  researchAnalysis.topics?.slice(0, 2).forEach((topic) => {
    queries.push(`${topic} scientific image free`);
  });

  return queries;
}

interface AISuggestion {
  searchTerm: string;
  arabicTerm: string;
  description: string;
  imageType: string;
}

async function generateSmartSuggestions(
  zai: any, 
  params: {
    researchText: string;
    researchAnalysis: { title: string; keywords: string[]; topics: string[] };
    researchTitle: string;
    researchField: string;
    imageType: string | null;
    specificTopic: string | null;
    additionalContext: string | null;
  }
): Promise<AISuggestion[]> {
  try {
    const { researchAnalysis, researchField, imageType, specificTopic } = params;
    const mainTopic = specificTopic || researchAnalysis.title;
    const imageTypeName = imageType ? {
      illustration: 'شكل توضيحي',
      diagram: 'مخطط أو رسم بياني',
      photo: 'صورة توثيقية',
      scientific: 'صورة علمية',
      infographic: 'إنفوجرافيك',
      presentation: 'صورة للعروض',
    }[imageType] : 'صورة مناسبة';

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `أنت خبير في البحث عن الصور للمحتوى الأكاديمي والبحث العلمي. مهمتك اقتراح كلمات بحثية دقيقة ومتخصصة باللغة الإنجليزية للعثور على صور مناسبة للأبحاث العلمية.

يجب أن تكون الاقتراحات:
1. محددة ومرتبطة مباشرة بموضوع البحث
2. مناسبة لنوع الصورة المطلوب
3. مفيدة للباحثين الأكاديميين
4. متاحة في مصادر الصور المجانية`,
        },
        {
          role: 'user',
          content: `اقترح 6 كلمات بحثية محددة بالإنجليزية للعثور على صور أكاديمية عالية الجودة:

موضوع البحث: "${mainTopic}"
الكلمات المفتاحية المستخرجة: ${researchAnalysis.keywords?.slice(0, 10).join(', ') || 'غير متوفرة'}
${researchField ? `مجال البحث: ${researchField}` : ''}
نوع الصورة المطلوبة: ${imageTypeName}

أجب بتنسيق JSON فقط:
{
  "suggestions": [
    {
      "searchTerm": "search term in English",
      "arabicTerm": "المصطلح بالعربية",
      "description": "وصف مختصر للصور المتوقعة",
      "imageType": "نوع الصورة المناسبة"
    }
  ]
}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const responseText = completion.choices[0]?.message?.content || '';
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed.suggestions || [];
    }
    return getDefaultSuggestions(mainTopic, imageType);
  } catch (error) {
    console.error('AI suggestions error:', error);
    return getDefaultSuggestions(params.specificTopic || params.researchTitle, params.imageType);
  }
}

function getDefaultSuggestions(topic: string, imageType: string | null): AISuggestion[] {
  const baseSuggestions: AISuggestion[] = [
    {
      searchTerm: `${topic} scientific illustration`,
      arabicTerm: `رسم توضيحي علمي لـ${topic}`,
      description: 'رسوم توضيحية علمية دقيقة',
      imageType: 'شكل توضيحي',
    },
    {
      searchTerm: `${topic} diagram`,
      arabicTerm: `مخطط ${topic}`,
      description: 'مخططات انسيابية وتوضيحية',
      imageType: 'مخطط',
    },
    {
      searchTerm: `${topic} research infographic`,
      arabicTerm: `إنفوجرافيك بحثي`,
      description: 'رسومات معلوماتية للأبحاث',
      imageType: 'إنفوجرافيك',
    },
    {
      searchTerm: `${topic} professional photo`,
      arabicTerm: `صورة احترافية`,
      description: 'صور عالية الجودة للعروض',
      imageType: 'صورة توثيقية',
    },
    {
      searchTerm: `${topic} concept art`,
      arabicTerm: `رسم مفاهيمي`,
      description: 'رسومات توضيحية للمفاهيم',
      imageType: 'شكل توضيحي',
    },
    {
      searchTerm: `${topic} data visualization`,
      arabicTerm: `تصور البيانات`,
      description: 'رسوم بيانية وتصورات بيانات',
      imageType: 'مخطط',
    },
  ];

  return baseSuggestions;
}

function getSourceFromUrl(hostname: string): string {
  if (hostname.includes('unsplash')) return 'Unsplash';
  if (hostname.includes('pexels')) return 'Pexels';
  if (hostname.includes('pixabay')) return 'Pixabay';
  if (hostname.includes('wikimedia') || hostname.includes('commons.wikimedia')) return 'Wikimedia';
  if (hostname.includes('flickr')) return 'Flickr';
  if (hostname.includes('nasa')) return 'NASA';
  if (hostname.includes('smithsonian')) return 'Smithsonian';
  if (hostname.includes('wellcome')) return 'Wellcome Collection';
  if (hostname.includes('si.edu')) return 'Smithsonian';
  if (hostname.includes('sciencephoto')) return 'Science Photo Library';
  if (hostname.includes('shutterstock')) return 'Shutterstock';
  if (hostname.includes('istock')) return 'iStock';
  if (hostname.includes('dreamstime')) return 'Dreamstime';
  if (hostname.includes('freepik')) return 'Freepik';
  return 'مصدر موثوق';
}

function getThumbnailUrl(url: string, hostname: string, snippet: string | undefined): string {
  const themes = [
    { color: '3B82F6', text: 'Scientific' },
    { color: '10B981', text: 'Research' },
    { color: 'F59E0B', text: 'Academic' },
    { color: '8B5CF6', text: 'Study' },
    { color: 'EC4899', text: 'Image' },
    { color: '06B6D4', text: 'Photo' },
  ];
  
  let theme = themes[0];
  if (snippet) {
    const lowerSnippet = snippet.toLowerCase();
    if (lowerSnippet.includes('medical') || lowerSnippet.includes('health')) {
      theme = themes[0];
    } else if (lowerSnippet.includes('science') || lowerSnippet.includes('research')) {
      theme = themes[1];
    } else if (lowerSnippet.includes('education') || lowerSnippet.includes('academic')) {
      theme = themes[2];
    } else if (lowerSnippet.includes('technology') || lowerSnippet.includes('digital')) {
      theme = themes[3];
    }
  }
  
  return `https://via.placeholder.com/400x400/${theme.color}/FFFFFF?text=${encodeURIComponent(theme.text)}`;
}

function getLicenseFromSource(source: string): string {
  switch (source) {
    case 'Unsplash':
    case 'Pexels':
    case 'Pixabay':
    case 'Freepik':
      return 'CC0 / مجاني';
    case 'Wikimedia':
      return 'CC BY / ذكر المصدر';
    case 'NASA':
      return 'مجاني للجميع';
    case 'Smithsonian':
    case 'Wellcome Collection':
      return 'CC0 / CC BY';
    case 'Flickr':
      return 'ترخيص متنوع';
    case 'Science Photo Library':
      return 'مدفوع / مجاني جزئياً';
    case 'Shutterstock':
    case 'iStock':
    case 'Dreamstime':
      return 'مدفوع';
    default:
      return 'تحقق من الترخيص';
  }
}

function extractPhotographer(title: string): string | undefined {
  if (!title) return undefined;
  
  const patterns = [
    /by\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i,
    /photo:?\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i,
    /photographer:?\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i,
    /credit:?\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i,
  ];
  
  for (const pattern of patterns) {
    const match = title.match(pattern);
    if (match) return match[1];
  }
  
  return undefined;
}

function calculateRelevance(
  item: any, 
  params: { researchTitle: string; keywords: string[]; specificTopic: string | null; fieldName: string }
): number {
  let score = 50;
  
  const searchText = `${item.name || ''} ${item.snippet || ''}`.toLowerCase();
  const mainTopic = (params.specificTopic || params.researchTitle || '').toLowerCase();
  
  // Check if main topic appears in title
  if (item.name && item.name.toLowerCase().includes(mainTopic.split(' ')[0])) {
    score += 20;
  }
  
  // Check keywords match
  if (params.keywords && params.keywords.length > 0) {
    params.keywords.forEach((keyword) => {
      if (searchText.includes(keyword.toLowerCase())) {
        score += 5;
      }
    });
  }
  
  // Check if field appears
  if (params.fieldName && searchText.includes(params.fieldName.toLowerCase())) {
    score += 15;
  }
  
  // Check source quality
  const hostname = item.host_name || '';
  if (hostname.includes('wikimedia') || hostname.includes('nasa') || hostname.includes('smithsonian')) {
    score += 10;
  }
  if (hostname.includes('unsplash') || hostname.includes('pexels')) {
    score += 5;
  }
  
  // Check for relevant keywords
  const relevantKeywords = ['research', 'scientific', 'academic', 'study', 'education', 'laboratory'];
  relevantKeywords.forEach(keyword => {
    if (searchText.includes(keyword)) score += 3;
  });
  
  return Math.min(100, score);
}

function generateSuggestedUse(
  source: string, 
  imageType: string | null, 
  researchTitle: string
): string {
  const uses: Record<string, string> = {
    illustration: 'مناسب كشكل توضيحي في فصل النظرية',
    diagram: 'يمكن استخدامه في عرض النتائج أو المنهجية',
    photo: 'مناسب للغلاف أو كصورة توثيقية',
    scientific: 'مناسب للأبحاث العلمية والمعملية',
    infographic: 'مناسب لتلخيص البيانات والنتائج',
    presentation: 'مناسب للعروض التقديمية والملصقات',
  };
  
  return uses[imageType || ''] || 'مناسب للبحث الأكاديمي';
}
