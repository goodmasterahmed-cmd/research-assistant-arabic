import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import { 
  allUniversities, 
  countriesList, 
  getUniversitiesByCountry,
  type University,
  type Faculty
} from '@/lib/universities-db';

// تعليمات التنسيق الافتراضية حسب النظام الأكاديمي
const getDefaultGuidelines = (country: string, facultyName?: string) => {
  // تعليمات خاصة للجامعات المصرية
  if (country === 'مصر') {
    // تعليمات خاصة لكليات معينة
    if (facultyName?.includes('الهندسة')) {
      return {
        font: {
          mainText: 'Times New Roman',
          mainTextArabic: 'Traditional Arabic',
          mainTextSize: 14,
          headings: 'Times New Roman',
          headingsArabic: 'Traditional Arabic',
          headingSize: 16,
          footnotes: 'Times New Roman',
          footnotesArabic: 'Traditional Arabic',
          footnoteSize: 10,
        },
        paper: {
          size: 'A4',
          width: 21,
          height: 29.7,
          marginTop: 2.5,
          marginBottom: 2.5,
          marginLeft: 3,
          marginRight: 2,
        },
        thesis: {
          minPages: 120,
          maxPages: 250,
          chapters: 5,
          lineSpacing: 1.5,
          paragraphSpacing: 1,
          bindingMargin: 0.5,
        },
        margins: {
          headerFromTop: 1.5,
          footerFromBottom: 1.5,
          gutterPosition: 'left',
        },
        references: {
          style: 'IEEE',
          language: 'العربية والإنجليزية',
        },
      };
    }
    
    if (facultyName?.includes('الطب') || facultyName?.includes('الصيدلة')) {
      return {
        font: {
          mainText: 'Times New Roman',
          mainTextArabic: 'Traditional Arabic',
          mainTextSize: 12,
          headings: 'Times New Roman',
          headingsArabic: 'Traditional Arabic',
          headingSize: 14,
          footnotes: 'Times New Roman',
          footnotesArabic: 'Traditional Arabic',
          footnoteSize: 10,
        },
        paper: {
          size: 'A4',
          width: 21,
          height: 29.7,
          marginTop: 2.5,
          marginBottom: 2.5,
          marginLeft: 3,
          marginRight: 2,
        },
        thesis: {
          minPages: 100,
          maxPages: 200,
          chapters: 5,
          lineSpacing: 1.5,
          paragraphSpacing: 1,
          bindingMargin: 0.5,
        },
        margins: {
          headerFromTop: 1.5,
          footerFromBottom: 1.5,
          gutterPosition: 'left',
        },
        references: {
          style: 'Vancouver',
          language: 'الإنجليزية',
        },
      };
    }

    if (facultyName?.includes('الحقوق')) {
      return {
        font: {
          mainText: 'Times New Roman',
          mainTextArabic: 'Traditional Arabic',
          mainTextSize: 14,
          headings: 'Times New Roman',
          headingsArabic: 'Traditional Arabic',
          headingSize: 16,
          footnotes: 'Times New Roman',
          footnotesArabic: 'Traditional Arabic',
          footnoteSize: 10,
        },
        paper: {
          size: 'A4',
          width: 21,
          height: 29.7,
          marginTop: 2.5,
          marginBottom: 2.5,
          marginLeft: 3,
          marginRight: 2,
        },
        thesis: {
          minPages: 200,
          maxPages: 400,
          chapters: 5,
          lineSpacing: 1.5,
          paragraphSpacing: 1,
          bindingMargin: 0.5,
        },
        margins: {
          headerFromTop: 1.5,
          footerFromBottom: 1.5,
          gutterPosition: 'left',
        },
        references: {
          style: 'OSCOLA',
          language: 'العربية والإنجليزية',
        },
      };
    }

    // تعليمات افتراضية لمصر
    return {
      font: {
        mainText: 'Times New Roman',
        mainTextArabic: 'Traditional Arabic',
        mainTextSize: 14,
        headings: 'Times New Roman',
        headingsArabic: 'Traditional Arabic',
        headingSize: 16,
        footnotes: 'Times New Roman',
        footnotesArabic: 'Traditional Arabic',
        footnoteSize: 10,
      },
      paper: {
        size: 'A4',
        width: 21,
        height: 29.7,
        marginTop: 2.5,
        marginBottom: 2.5,
        marginLeft: 3,
        marginRight: 2,
      },
      thesis: {
        minPages: 150,
        maxPages: 300,
        chapters: 5,
        lineSpacing: 1.5,
        paragraphSpacing: 1,
        bindingMargin: 0.5,
      },
      margins: {
        headerFromTop: 1.5,
        footerFromBottom: 1.5,
        gutterPosition: 'left',
      },
      references: {
        style: 'APA 7th Edition',
        language: 'العربية والإنجليزية',
      },
    };
  }
  
  // تعليمات للجامعات السعودية
  if (country === 'السعودية') {
    return {
      font: {
        mainText: 'Times New Roman',
        mainTextArabic: 'Traditional Arabic',
        mainTextSize: 14,
        headings: 'Times New Roman',
        headingsArabic: 'Traditional Arabic',
        headingSize: 16,
        footnotes: 'Times New Roman',
        footnotesArabic: 'Traditional Arabic',
        footnoteSize: 10,
      },
      paper: {
        size: 'A4',
        width: 21,
        height: 29.7,
        marginTop: 2.5,
        marginBottom: 2.5,
        marginLeft: 2.5,
        marginRight: 2.5,
      },
      thesis: {
        minPages: 100,
        maxPages: 250,
        chapters: 5,
        lineSpacing: 1.5,
        paragraphSpacing: 1,
        bindingMargin: 1,
      },
      margins: {
        headerFromTop: 1.5,
        footerFromBottom: 1.5,
        gutterPosition: 'right',
      },
      references: {
        style: 'APA 7th Edition',
        language: 'العربية والإنجليزية',
      },
    };
  }

  // تعليمات للجامعات الإماراتية
  if (country === 'الإمارات') {
    return {
      font: {
        mainText: 'Times New Roman',
        mainTextArabic: 'Traditional Arabic',
        mainTextSize: 12,
        headings: 'Times New Roman',
        headingsArabic: 'Traditional Arabic',
        headingSize: 14,
        footnotes: 'Times New Roman',
        footnotesArabic: 'Traditional Arabic',
        footnoteSize: 10,
      },
      paper: {
        size: 'A4',
        width: 21,
        height: 29.7,
        marginTop: 2.5,
        marginBottom: 2.5,
        marginLeft: 3,
        marginRight: 2.5,
      },
      thesis: {
        minPages: 120,
        maxPages: 250,
        chapters: 5,
        lineSpacing: 1.5,
        paragraphSpacing: 1,
        bindingMargin: 0.5,
      },
      margins: {
        headerFromTop: 1.5,
        footerFromBottom: 1.5,
        gutterPosition: 'left',
      },
      references: {
        style: 'APA 7th Edition',
        language: 'الإنجليزية',
      },
    };
  }

  // تعليمات للجامعات الأردنية
  if (country === 'الأردن') {
    return {
      font: {
        mainText: 'Times New Roman',
        mainTextArabic: 'Traditional Arabic',
        mainTextSize: 14,
        headings: 'Times New Roman',
        headingsArabic: 'Traditional Arabic',
        headingSize: 16,
        footnotes: 'Times New Roman',
        footnotesArabic: 'Traditional Arabic',
        footnoteSize: 10,
      },
      paper: {
        size: 'A4',
        width: 21,
        height: 29.7,
        marginTop: 2.5,
        marginBottom: 2.5,
        marginLeft: 3,
        marginRight: 2,
      },
      thesis: {
        minPages: 150,
        maxPages: 300,
        chapters: 5,
        lineSpacing: 1.5,
        paragraphSpacing: 1,
        bindingMargin: 0.5,
      },
      margins: {
        headerFromTop: 1.5,
        footerFromBottom: 1.5,
        gutterPosition: 'left',
      },
      references: {
        style: 'APA 7th Edition',
        language: 'العربية والإنجليزية',
      },
    };
  }

  // تعليمات للجامعات الأمريكية والبريطانية
  if (country === 'الولايات المتحدة' || country === 'المملكة المتحدة') {
    return {
      font: {
        mainText: 'Times New Roman',
        mainTextArabic: 'Times New Roman',
        mainTextSize: 12,
        headings: 'Times New Roman',
        headingsArabic: 'Times New Roman',
        headingSize: 14,
        footnotes: 'Times New Roman',
        footnotesArabic: 'Times New Roman',
        footnoteSize: 10,
      },
      paper: {
        size: 'Letter',
        width: 21.59,
        height: 27.94,
        marginTop: 2.54,
        marginBottom: 2.54,
        marginLeft: 2.54,
        marginRight: 2.54,
      },
      thesis: {
        minPages: 100,
        maxPages: 300,
        chapters: 5,
        lineSpacing: 2,
        paragraphSpacing: 1,
        bindingMargin: 0,
      },
      margins: {
        headerFromTop: 1.27,
        footerFromBottom: 1.27,
        gutterPosition: 'left',
      },
      references: {
        style: country === 'المملكة المتحدة' ? 'Harvard' : 'APA 7th Edition',
        language: 'الإنجليزية',
      },
    };
  }

  // تعليمات افتراضية عالمية
  return {
    font: {
      mainText: 'Times New Roman',
      mainTextArabic: 'Traditional Arabic',
      mainTextSize: 12,
      headings: 'Times New Roman',
      headingsArabic: 'Traditional Arabic',
      headingSize: 14,
      footnotes: 'Times New Roman',
      footnotesArabic: 'Traditional Arabic',
      footnoteSize: 10,
    },
    paper: {
      size: 'A4',
      width: 21,
      height: 29.7,
      marginTop: 2.5,
      marginBottom: 2.5,
      marginLeft: 2.5,
      marginRight: 2.5,
    },
    thesis: {
      minPages: 100,
      maxPages: 250,
      chapters: 5,
      lineSpacing: 1.5,
      paragraphSpacing: 1,
      bindingMargin: 0.5,
    },
    margins: {
      headerFromTop: 1.5,
      footerFromBottom: 1.5,
      gutterPosition: 'left',
    },
    references: {
      style: 'APA 7th Edition',
      language: 'الإنجليزية',
    },
  };
};

// GET endpoint - استرجاع قائمة الدول والجامعات والكليات والتخصصات
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const country = searchParams.get('country');
  const universityId = searchParams.get('universityId');
  const facultyName = searchParams.get('faculty');

  // إذا لم يتم تحديد أي شيء، أعد قائمة الدول
  if (!country) {
    return NextResponse.json({ 
      countries: countriesList,
      totalUniversities: allUniversities.length 
    });
  }

  // إذا تم تحديد الدولة فقط، أعد قائمة الجامعات
  if (country && !universityId) {
    const universities = getUniversitiesByCountry(country);
    return NextResponse.json({ 
      universities: universities.map(u => ({
        id: u.id,
        name: u.name,
        nameEn: u.nameEn,
        type: u.type,
        facultiesCount: u.faculties.length
      }))
    });
  }

  // إذا تم تحديد الدولة والجامعة، أعد الكليات والتخصصات
  if (country && universityId && !facultyName) {
    const university = allUniversities.find(u => u.id === universityId);
    if (university) {
      return NextResponse.json({ 
        university: {
          id: university.id,
          name: university.name,
          nameEn: university.nameEn,
          type: university.type,
        },
        faculties: university.faculties.map(f => ({
          name: f.name,
          nameEn: f.nameEn,
          specializationsCount: f.specializations.length
        })),
        defaultGuidelines: getDefaultGuidelines(country)
      });
    }
  }

  // إذا تم تحديد الكلية، أعد التخصصات والتعليمات
  if (country && universityId && facultyName) {
    const university = allUniversities.find(u => u.id === universityId);
    const faculty = university?.faculties.find(f => f.name === facultyName);
    
    if (faculty && university) {
      return NextResponse.json({ 
        university: {
          id: university.id,
          name: university.name,
          nameEn: university.nameEn,
        },
        faculty: {
          name: faculty.name,
          nameEn: faculty.nameEn,
        },
        specializations: faculty.specializations,
        guidelines: getDefaultGuidelines(country, facultyName)
      });
    }
  }

  return NextResponse.json({ error: 'لم يتم العثور على البيانات المطلوبة' }, { status: 404 });
}

// POST endpoint - البحث عن جامعات جديدة أو تصفية النتائج
export async function POST(request: NextRequest) {
  try {
    const { action, searchQuery, filters } = await request.json();

    // البحث في الجامعات والكليات والتخصصات
    if (action === 'search') {
      const query = searchQuery?.toLowerCase() || '';
      
      const results = allUniversities.filter(u => {
        const nameMatch = u.name.toLowerCase().includes(query) || 
                         u.nameEn.toLowerCase().includes(query);
        const facultyMatch = u.faculties.some(f => 
          f.name.toLowerCase().includes(query) || 
          f.nameEn.toLowerCase().includes(query) ||
          f.specializations.some(s => 
            s.name.toLowerCase().includes(query) || 
            s.nameEn.toLowerCase().includes(query)
          )
        );
        return nameMatch || facultyMatch;
      }).slice(0, 20);

      return NextResponse.json({ 
        results: results.map(u => ({
          id: u.id,
          name: u.name,
          nameEn: u.nameEn,
          country: u.country,
          type: u.type,
          matchedFaculties: u.faculties.filter(f => 
            f.name.toLowerCase().includes(query) || 
            f.nameEn.toLowerCase().includes(query) ||
            f.specializations.some(s => 
              s.name.toLowerCase().includes(query) || 
              s.nameEn.toLowerCase().includes(query)
            )
          ).map(f => ({
            name: f.name,
            nameEn: f.nameEn,
            matchedSpecializations: f.specializations.filter(s =>
              s.name.toLowerCase().includes(query) || 
              s.nameEn.toLowerCase().includes(query)
            )
          }))
        }))
      });
    }

    // تصفية حسب النوع
    if (action === 'filter') {
      let filtered = [...allUniversities];
      
      if (filters?.country) {
        filtered = filtered.filter(u => u.country === filters.country);
      }
      if (filters?.type) {
        filtered = filtered.filter(u => u.type === filters.type);
      }
      
      return NextResponse.json({ 
        universities: filtered.slice(0, 50),
        total: filtered.length
      });
    }

    // البحث عن تعليمات جامعة جديدة عبر الإنترنت
    if (action === 'webSearch') {
      const zai = await ZAI.create();
      
      const searchResult = await zai.functions.invoke('web_search', {
        query: `${searchQuery} thesis guidelines format font margins PDF`,
        num: 10,
      });

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `أنت خبير في تعليمات كتابة الرسائل العلمية. مهمتك استخراج معلومات التنسيق من نتائج البحث.`,
          },
          {
            role: 'user',
            content: `استخرج تعليمات كتابة الرسائل العلمية من النتائج التالية:
${JSON.stringify(searchResult)}

أجب بتنسيق JSON:
{
  "found": true/false,
  "university": "اسم الجامعة",
  "country": "الدولة",
  "guidelines": {
    "font": { "mainText": "", "mainTextSize": 0, ... },
    "paper": { "size": "", "marginTop": 0, ... },
    "thesis": { "minPages": 0, ... },
    "margins": { ... },
    "references": { "style": "", ... }
  },
  "source": "رابط المصدر"
}`,
          },
        ],
        temperature: 0.3,
      });

      const responseText = completion.choices[0]?.message?.content || '';
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        const result = JSON.parse(jsonMatch[0]);
        return NextResponse.json(result);
      }

      return NextResponse.json({ found: false });
    }

    return NextResponse.json({ error: 'إجراء غير معروف' }, { status: 400 });
  } catch (error) {
    console.error('Thesis guidelines error:', error);
    return NextResponse.json({ error: 'حدث خطأ في معالجة الطلب' }, { status: 500 });
  }
}
