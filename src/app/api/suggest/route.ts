import { NextRequest, NextResponse } from 'next/server';
import AIProvider from '@/lib/ai-provider';

export async function POST(request: NextRequest) {
  try {
    const { field, specialty, provider, apiKey } = await request.json();

    const fieldText = field || specialty || 'البحث العلمي';

    // تحديد المزود
    const aiProvider = provider || 'zai';
    
    // إنشاء مزود AI
    const ai = new AIProvider({
      type: aiProvider,
      apiKey: apiKey,
    });

    const prompt = `أنت خبير أكاديمي متخصص في صياغة عناوين البحوث العلمية.
    
المهمة: اقتراح 5 عناوين بحثية مميزة في مجال "${fieldText}"

التعليمات:
1. يجب أن تكون العناوين أكاديمية ومتوافقة مع معايير البحث العلمي
2. كل عنوان يجب أن يكون محدداً وقابلاً للبحث
3. يجب أن تتنوع العناوين بين: الدراسات الوصفية، التجريبية، المقارنة، والتطبيقية
4. أضف لكل عنوان 3-4 نقاط رئيسية عن المحتوى المتوقع

أجب فقط بتنسيق JSON كالتالي:
{
  "suggestions": [
    {
      "title": "عنوان البحث",
      "points": ["نقطة 1", "نقطة 2", "نقطة 3"]
    }
  ]
}`;

    try {
      const response = await ai.chat([
        { role: 'system', content: 'أنت خبير أكاديمي متخصص في صياغة عناوين البحوث العلمية. تجيب فقط بتنسيق JSON.' },
        { role: 'user', content: prompt },
      ], {
        temperature: 0.8,
        maxTokens: 2000,
      });

      const suggestions = AIProvider.extractJSON(response.content);
      
      if (suggestions && suggestions.suggestions && Array.isArray(suggestions.suggestions)) {
        return NextResponse.json({ 
          suggestions: suggestions.suggestions,
          provider: response.provider,
          model: response.model,
        });
      }
    } catch (aiError) {
      console.error('AI Error:', aiError);
      // الاستمرار مع الاقتراحات المحلية
    }

    // اقتراحات محلية احتياطية
    const localSuggestions = [
      {
        title: `دراسة تحليلية عن ${fieldText}: الواقع والآفاق المستقبلية`,
        points: ['تحليل الوضع الحالي ومراجعة الدراسات السابقة', 'تحديد الفجوات البحثية والتحديات الرئيسية', 'اقتراح حلول وتوصيات عملية', 'رسم آفاق مستقبلية للبحث في المجال'],
      },
      {
        title: `فاعلية استخدام التقنيات الحديثة في ${fieldText}`,
        points: ['مراجعة الأدبيات المتعلقة بالتقنيات الحديثة', 'تحليل التجارب والتطبيقات العملية', 'قياس الأثر والفعالية', 'تقديم توصيات للتطوير والتحسين'],
      },
      {
        title: `تطوير منهجية جديدة لدراسة ${fieldText}`,
        points: ['نقد المنهجيات التقليدية السائدة', 'اقتراح إطار منهجي مبتكر', 'اختبار المنهجية المقترحة', 'تقييم نتائج التطبيق'],
      },
      {
        title: `دراسة مقارنة للتجارب الدولية في مجال ${fieldText}`,
        points: ['رصد وتحليل التجارب الدولية الرائدة', 'المقارنة بين النماذج والمناهج المختلفة', 'استخلاص الدروس المستفادة', 'تقديم توصيات للتطبيق المحلي'],
      },
      {
        title: `أثر ${fieldText} على التنمية المستدامة: دراسة تقييمية`,
        points: ['تحديد مؤشرات التنمية المستدامة ذات الصلة', 'قياس الأثر المباشر وغير المباشر', 'تحليل العلاقات السببية', 'صياغة توصيات لتعزيز الأثر الإيجابي'],
      },
    ];

    return NextResponse.json({ 
      suggestions: localSuggestions,
      provider: 'local',
    });
  } catch (error) {
    console.error('Suggestion error:', error);
    return NextResponse.json(
      { 
        suggestions: [
          { title: 'عنوان بحثي مقترح', points: ['نقطة 1', 'نقطة 2', 'نقطة 3'] }
        ]
      }
    );
  }
}
