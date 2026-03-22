import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import { 
  citationStyles, 
  disciplines, 
  countriesStyles,
  getDefaultStyleByDiscipline,
  getRecommendedStyles,
  getDefaultStyleByCountry,
  type CitationStyle,
  type Discipline
} from '@/lib/reference-styles';

// GET endpoint
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const styleId = searchParams.get('style');
  const disciplineId = searchParams.get('discipline');
  const countryId = searchParams.get('country');
  const sourceType = searchParams.get('sourceType');

  try {
    // جلب جميع أنماط التوثيق
    if (action === 'styles') {
      return NextResponse.json({
        styles: citationStyles.map(s => ({
          id: s.id,
          name: s.name,
          nameAr: s.nameAr,
          description: s.descriptionAr,
          disciplines: s.disciplines,
          officialUrl: s.officialUrl,
        })),
        total: citationStyles.length,
      });
    }

    // جلب التخصصات
    if (action === 'disciplines') {
      return NextResponse.json({
        disciplines: disciplines.map(d => ({
          id: d.id,
          name: d.name,
          nameEn: d.nameEn,
          recommendedStyles: d.recommendedStyles,
          defaultStyle: d.defaultStyle,
        })),
      });
    }

    // جلب الدول والأنماط الشائعة
    if (action === 'countries') {
      return NextResponse.json({
        countries: Object.entries(countriesStyles).map(([id, data]) => ({
          id,
          name: data.name,
          commonStyles: data.commonStyles,
          defaultStyle: data.defaultStyle,
        })),
      });
    }

    // جلب تفاصيل نمط معين
    if (action === 'style-details' && styleId) {
      const style = citationStyles.find(s => s.id === styleId);
      if (!style) {
        return NextResponse.json({ error: 'النمط غير موجود' }, { status: 404 });
      }

      // إذا تم تحديد نوع المصدر، أرجع المثال المحدد فقط
      if (sourceType && style.examples[sourceType as keyof typeof style.examples]) {
        return NextResponse.json({
          style: {
            id: style.id,
            name: style.name,
            nameAr: style.nameAr,
          },
          example: style.examples[sourceType as keyof typeof style.examples],
          footnoteFormat: style.footnoteFormat,
          bibliographyFormat: style.bibliographyFormat,
          inTextFormat: style.inTextFormat,
        });
      }

      return NextResponse.json({
        style: {
          id: style.id,
          name: style.name,
          nameAr: style.nameAr,
          description: style.descriptionAr,
          officialUrl: style.officialUrl,
          disciplines: style.disciplines,
          examples: style.examples,
          footnoteFormat: style.footnoteFormat,
          bibliographyFormat: style.bibliographyFormat,
          inTextFormat: style.inTextFormat,
        },
      });
    }

    // جلب الأنماط الموصى بها حسب التخصص
    if (action === 'recommended' && disciplineId) {
      const discipline = disciplines.find(d => d.id === disciplineId);
      if (!discipline) {
        return NextResponse.json({ error: 'التخصص غير موجود' }, { status: 404 });
      }

      const recommendedStyles = discipline.recommendedStyles.map(styleId => {
        const style = citationStyles.find(s => s.id === styleId);
        return style ? {
          id: style.id,
          name: style.name,
          nameAr: style.nameAr,
          description: style.descriptionAr,
        } : null;
      }).filter(Boolean);

      return NextResponse.json({
        discipline: {
          id: discipline.id,
          name: discipline.name,
        },
        defaultStyle: discipline.defaultStyle,
        recommendedStyles,
      });
    }

    // جلب النمط الافتراضي حسب الدولة والتخصص
    if (action === 'default-style') {
      let styleId = 'apa';
      
      if (disciplineId) {
        styleId = getDefaultStyleByDiscipline(disciplineId);
      } else if (countryId) {
        styleId = getDefaultStyleByCountry(countryId);
      }

      const style = citationStyles.find(s => s.id === styleId);
      return NextResponse.json({
        defaultStyleId: styleId,
        style: style ? {
          id: style.id,
          name: style.name,
          nameAr: style.nameAr,
        } : null,
      });
    }

    // مقارنة بين أنماط التوثيق
    if (action === 'compare') {
      const stylesToCompare = searchParams.get('styles')?.split(',') || ['apa', 'mla', 'chicago', 'harvard'];
      const type = sourceType || 'book';

      const comparisons = stylesToCompare.map(styleId => {
        const style = citationStyles.find(s => s.id === styleId);
        if (!style) return null;

        return {
          styleId: style.id,
          styleName: style.name,
          styleNameAr: style.nameAr,
          example: style.examples[type as keyof typeof style.examples] || style.examples.book,
          footnoteFormat: style.footnoteFormat,
          bibliographyFormat: style.bibliographyFormat,
          inTextFormat: style.inTextFormat,
        };
      }).filter(Boolean);

      return NextResponse.json({
        sourceType: type,
        comparisons,
      });
    }

    // الرد الافتراضي
    return NextResponse.json({
      name: 'نظام التوثيق والمراجع',
      description: 'واجهة برمجية لأنماط التوثيق الأكاديمي العالمية',
      totalStyles: citationStyles.length,
      totalDisciplines: disciplines.length,
      totalCountries: Object.keys(countriesStyles).length,
      endpoints: {
        styles: '/api/reference-styles?action=styles - قائمة أنماط التوثيق',
        disciplines: '/api/reference-styles?action=disciplines - قائمة التخصصات',
        countries: '/api/reference-styles?action=countries - قائمة الدول',
        styleDetails: '/api/reference-styles?action=style-details&style=apa - تفاصيل نمط معين',
        recommended: '/api/reference-styles?action=recommended&discipline=medicine - الأنماط الموصى بها',
        defaultStyle: '/api/reference-styles?action=default-style&discipline=medicine&country=egypt - النمط الافتراضي',
        compare: '/api/reference-styles?action=compare&styles=apa,mla,chicago&sourceType=book - مقارنة الأنماط',
      },
      sourceTypes: ['book', 'journal', 'thesis', 'website', 'conference', 'newspaper', 'report', 'encyclopedia'],
    });

  } catch (error) {
    console.error('Reference styles API error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في معالجة الطلب' },
      { status: 500 }
    );
  }
}

// POST endpoint - توليد التوثيق التلقائي
export async function POST(request: NextRequest) {
  try {
    const { action, source, styleId, disciplineId } = await request.json();

    // توليد التوثيق لمصدر معين
    if (action === 'generate') {
      const zai = await ZAI.create();
      const style = citationStyles.find(s => s.id === styleId) || citationStyles[0];

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `أنت خبير في التوثيق الأكاديمي بنمط ${style.nameAr} (${style.name}).
            
            مهمتك: توليد التوثيق الكامل للمصدر المقدم بالتنسيقات التالية:
            1. توثيق قائمة المراجع (Bibliography)
            2. توثيق الهامش (Footnote)
            3. التوثيق داخل النص (In-text citation)
            
            التزم تماماً بقواعد النمط التالي:
            - قائمة المراجع: ${style.bibliographyFormat}
            - الهوامش: ${style.footnoteFormat}
            - داخل النص: ${style.inTextFormat}`,
          },
          {
            role: 'user',
            content: `قم بتوثيق المصدر التالي بنمط ${style.nameAr}:

            ${JSON.stringify(source, null, 2)}
            
            أرجع النتيجة بتنسيق JSON:
            {
              "bibliography": "توثيق قائمة المراجع",
              "footnote": "توثيق الهامش مع رقم",
              "inText": "توثيق داخل النص",
              "explanation": "شرح مختصر لقواعد التوثيق المستخدمة"
            }`,
          },
        ],
        temperature: 0.2,
      });

      const responseText = completion.choices[0]?.message?.content || '';
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        const result = JSON.parse(jsonMatch[0]);
        return NextResponse.json({
          success: true,
          style: {
            id: style.id,
            name: style.name,
            nameAr: style.nameAr,
          },
          citations: result,
          source,
        });
      }

      return NextResponse.json({ error: 'فشل في توليد التوثيق' }, { status: 500 });
    }

    // توليد توثيق لقائمة مصادر
    if (action === 'generate-batch') {
      const { sources } = await request.json();
      const zai = await ZAI.create();
      const style = citationStyles.find(s => s.id === styleId) || citationStyles[0];

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `أنت خبير في التوثيق الأكاديمي بنمط ${style.nameAr}.
            قم بتوثيق جميع المصادر المقدمة بالترتيب الأبجدي (أو حسب الترقيم إن كان النمط رقمياً).
            التزم بقواعد: ${style.bibliographyFormat}`,
          },
          {
            role: 'user',
            content: `وثق المصادر التالية بنمط ${style.nameAr}:
            ${JSON.stringify(sources, null, 2)}
            
            أرجع قائمة المراجع كاملة مرتبة أبجدياً.`,
          },
        ],
        temperature: 0.2,
      });

      return NextResponse.json({
        success: true,
        style: style.nameAr,
        bibliography: completion.choices[0]?.message?.content,
      });
    }

    // تحويل التوثيق من نمط لآخر
    if (action === 'convert') {
      const { fromStyle, toStyle, citation } = await request.json();
      const zai = await ZAI.create();
      
      const from = citationStyles.find(s => s.id === fromStyle);
      const to = citationStyles.find(s => s.id === toStyle);

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `أنت خبير في تحويل التوثيق بين الأنماط الأكاديمية.
            حوّل التوثيق من نمط ${from?.nameAr} إلى نمط ${to?.nameAr}.
            
            قواعد النمط المستهدف:
            - قائمة المراجع: ${to?.bibliographyFormat}
            - الهوامش: ${to?.footnoteFormat}
            - داخل النص: ${to?.inTextFormat}`,
          },
          {
            role: 'user',
            content: `حوّل التوثيق التالي:
            ${citation}
            
            أرجع النتيجة بجميع التنسيقات المطلوبة.`,
          },
        ],
        temperature: 0.2,
      });

      return NextResponse.json({
        success: true,
        fromStyle: from?.nameAr,
        toStyle: to?.nameAr,
        converted: completion.choices[0]?.message?.content,
      });
    }

    return NextResponse.json({ error: 'إجراء غير معروف' }, { status: 400 });

  } catch (error) {
    console.error('Reference styles POST error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في معالجة الطلب' },
      { status: 500 }
    );
  }
}
