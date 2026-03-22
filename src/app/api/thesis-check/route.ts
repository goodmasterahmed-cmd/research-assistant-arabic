import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const { title } = await request.json();

    if (!title || title.trim().length < 5) {
      return NextResponse.json({ 
        error: 'يرجى إدخال عنوان صحيح' 
      }, { status: 400 });
    }

    const zai = await ZAI.create();

    // Search in Egyptian Universities Libraries Consortium
    const searchQueries = [
      `"${title}" site:eulc.edu.eg رسالة ماجستير دكتوراه`,
      `"${title}" اتحاد مكتبات الجامعات المصرية رسالة علمية`,
      `"${title}" thesis egypt university`,
    ];

    let matchedResults: any[] = [];

    // Search for the title in EULC and other sources
    for (const query of searchQueries.slice(0, 2)) {
      try {
        const searchResult = await zai.functions.invoke('web_search', {
          query: query,
          num: 10,
        });

        if (Array.isArray(searchResult)) {
          searchResult.forEach((item: any) => {
            matchedResults.push({
              title: item.name,
              url: item.url,
              snippet: item.snippet,
              hostname: item.host_name,
            });
          });
        }
      } catch (searchError) {
        console.error('Search error:', searchError);
      }
    }

    // Remove duplicates
    const uniqueResults = matchedResults.filter((result, index, self) =>
      index === self.findIndex((r) => r.url === result.url)
    );

    // Check if any result indicates a registered thesis
    const thesisKeywords = [
      'ماجستير', 'دكتوراه', 'رسالة علمية', 'thesis', 'dissertation',
      'كلية', 'جامعة', 'قسم', 'مناقشة', 'إشراف', 'بحث علمي',
      'دراسات عليا', 'درجة علمية', 'متاح', 'مكتبة'
    ];

    // Find potential thesis matches
    const potentialMatches = uniqueResults.filter(result => {
      const text = `${result.title} ${result.snippet}`.toLowerCase();
      return thesisKeywords.some(keyword => text.includes(keyword.toLowerCase()));
    });

    // Determine thesis status using AI
    let thesisStatus = await determineThesisStatus(zai, title, potentialMatches);

    return NextResponse.json(thesisStatus);
  } catch (error) {
    console.error('Thesis check error:', error);
    return NextResponse.json({
      isRegistered: false,
      status: 'unknown',
    });
  }
}

async function determineThesisStatus(
  zai: any, 
  searchTitle: string, 
  matches: any[]
): Promise<{
  isRegistered: boolean;
  status: 'discussed' | 'in_progress' | 'not_studied' | 'unknown';
  title?: string;
  university?: string;
  faculty?: string;
  department?: string;
  year?: string;
  researcher?: string;
  degree?: string;
  source?: string;
  sourceUrl?: string;
}> {
  
  // If no matches found, the topic is likely not studied
  if (matches.length === 0) {
    return {
      isRegistered: false,
      status: 'not_studied',
    };
  }

  // Use AI to analyze the matches and extract thesis information
  try {
    const matchesText = matches.slice(0, 5).map((m, i) => 
      `${i + 1}. العنوان: ${m.title}\n   الرابط: ${m.url}\n   الوصف: ${m.snippet}`
    ).join('\n\n');

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `أنت خبير في قاعدة بيانات الرسائل العلمية المصرية. مهمتك تحليل نتائج البحث وتحديد ما إذا كان الموضوع مسجلاً كرسالة علمية.

أجب بتنسيق JSON فقط:
{
  "isRegistered": true/false,
  "status": "discussed" أو "in_progress" أو "not_studied" أو "unknown",
  "title": "عنوان الرسالة إذا وجدت",
  "university": "اسم الجامعة",
  "faculty": "اسم الكلية",
  "department": "اسم القسم",
  "year": "سنة التسجيل أو المناقشة",
  "researcher": "اسم الباحث",
  "degree": "الدرجة العلمية (ماجستير/دكتوراه)",
  "source": "المصدر",
  "sourceUrl": "رابط المصدر"
}

قواعد التحليل:
- "discussed": إذا ذُكرت كلمات مثل "تمت المناقشة" أو "متاح للاطلاع" أو وجود سنة مناقشة قديمة
- "in_progress": إذا ذُكرت كلمات مثل "قيد الإعداد" أو "تحت الإشراف" أو "مسجل"
- "not_studied": إذا لم يتم العثور على رسالة مطابقة تماماً
- استخرج معلومات الجامعة والكلية والقسم من النص إذا وجدت`,
        },
        {
          role: 'user',
          content: `العنوان المبحوث عنه: "${searchTitle}"

نتائج البحث:
${matchesText}

حلل هذه النتائج وحدد حالة الموضوع.`,
        },
      ],
      temperature: 0.2,
      max_tokens: 800,
    });

    const responseText = completion.choices[0]?.message?.content || '';
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0]);
      return {
        isRegistered: result.isRegistered || false,
        status: result.status || 'unknown',
        title: result.title,
        university: result.university,
        faculty: result.faculty,
        department: result.department,
        year: result.year,
        researcher: result.researcher,
        degree: result.degree,
        source: result.source || 'اتحاد مكتبات الجامعات المصرية',
        sourceUrl: result.sourceUrl || matches[0]?.url,
      };
    }
  } catch (error) {
    console.error('AI analysis error:', error);
  }

  // Fallback: Check if any match contains thesis indicators
  const hasThesisIndicators = matches.some(m => {
    const text = `${m.title} ${m.snippet}`.toLowerCase();
    return ['ماجستير', 'دكتوراه', 'رسالة', 'thesis', 'dissertation'].some(k => 
      text.includes(k.toLowerCase())
    );
  });

  if (hasThesisIndicators) {
    // Try to extract basic info from first match
    const firstMatch = matches[0];
    return {
      isRegistered: true,
      status: 'discussed', // Default to discussed if found
      title: firstMatch.title,
      source: 'اتحاد مكتبات الجامعات المصرية',
      sourceUrl: firstMatch.url,
    };
  }

  return {
    isRegistered: false,
    status: 'not_studied',
  };
}
