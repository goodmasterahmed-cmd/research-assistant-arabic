import { NextRequest, NextResponse } from 'next/server';
import AIProvider from '@/lib/ai-provider';

const specialtyNames: Record<string, string> = {
  medicine: 'الطب والعلوم الصحية',
  engineering: 'الهندسة والتكنولوجيا',
  science: 'العلوم الطبيعية',
  arts: 'الآداب والعلوم الإنسانية',
  business: 'إدارة الأعمال والاقتصاد',
  education: 'التربية والتعليم',
  law: 'القانون والعلوم السياسية',
  it: 'تقنية المعلومات وعلوم الحاسب',
  social: 'العلوم الاجتماعية',
};

const styleDescriptions: Record<string, string> = {
  academic: 'أكاديمي رسمي مناسب للمناقشات والمؤتمرات العلمية',
  visual: 'بصري تفاعلي مع تركيز على الرسوم البيانية والصور',
  minimal: 'مبسط أنيق مع نقاط رئيسية مختصرة',
  detailed: 'تفصيلي شامل يتضمن جميع البيانات والمعلومات',
};

const documentTypeNames: Record<string, string> = {
  thesis: 'الرسالة العلمية',
  research: 'البحث العلمي',
  plan: 'خطة البحث',
};

interface Slide {
  id: string;
  title: string;
  content: string[];
  notes?: string;
  type: 'title' | 'content' | 'bullet' | 'image' | 'chart' | 'table';
  layout?: 'title' | 'two-column' | 'full-image' | 'default';
}

interface PresentationData {
  title: string;
  subtitle?: string;
  author?: string;
  institution?: string;
  date?: string;
  slides: Slide[];
  totalSlides: number;
  estimatedTime: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
}

// Generate intelligent presentation based on content analysis
async function generateIntelligentPresentation(
  documentType: string,
  title: string,
  specialty: string,
  presentationTime: string,
  content: string,
  author: string,
  institution: string,
  presentationStyle: string,
  provider: string,
  apiKey?: string
): Promise<PresentationData> {
  const specialtyName = specialty ? specialtyNames[specialty] || specialty : '';
  const documentName = documentTypeNames[documentType] || 'البحث العلمي';
  const topic = title || content?.substring(0, 100) || specialtyName || 'البحث العلمي';
  
  const slidesPerMinute = 0.5;
  const targetSlides = Math.min(Math.max(Math.round(parseInt(presentationTime) * slidesPerMinute), 5), 30);

  try {
    // إنشاء مزود AI
    const ai = new AIProvider({
      type: provider as any,
      apiKey: apiKey,
    });

    // Build context from content if available
    const contentContext = content ? `
محتوى الوثيقة المرفوعة (تم استخراجه تلقائياً):
"""
${content.substring(0, 6000)}
"""
` : '';

    const prompt = `أنت خبير أكاديمي متخصص في إعداد العروض التقديمية العلمية الاحترافية وفقاً للمعايير العالمية.

المهمة: إنشاء عرض تقديمي احترافي ومتكامل بناءً على المعلومات التالية:

═══════════════════════════════════════
📋 معلومات العرض:
═══════════════════════════════════════
• نوع الوثيقة: ${documentName}
• نمط العرض: ${styleDescriptions[presentationStyle] || 'أكاديمي رسمي'}
• عنوان البحث: ${topic}
• التخصص: ${specialtyName || 'عام'}
• الباحث: ${author || 'إعداد الباحث'}
• الجهة: ${institution || 'الجامعة'}
• مدة العرض: ${presentationTime} دقيقة
• عدد الشرائح المستهدف: ${targetSlides} شريحة تقريباً

${contentContext}

═══════════════════════════════════════
📝 التعليمات المهمة:
═══════════════════════════════════════
1. قم بتحليل المحتوى المرفوع (إن وجد) واستخرج النقاط الرئيسية
2. إذا لم يوجد محتوى مرفوع، أنشئ شرائح نموذجية مناسبة للتخصص والموضوع
3. كل شريحة تحتوي على 3-5 نقاط مختصرة وواضحة
4. أضف ملاحظات مفصلة للمُلقي في كل شريحة
5. حدد نوع الشريحة المناسب (title, bullet, content, chart, table)

═══════════════════════════════════════
📐 هيكل العرض حسب نوع الوثيقة:
═══════════════════════════════════════

${documentType === 'thesis' ? `
للرسالة العلمية:
1. شريحة العنوان (عنوان، اسم الباحث، الجهة، التاريخ)
2. المقدمة وأهمية الدراسة
3. مشكلة الدراسة وأسئلتها
4. أهداف وفرضيات الدراسة
5. الدراسات السابقة
6. المنهجية والإجراءات
7. مجتمع الدراسة وعينتها
8. أدوات الدراسة
9. نتائج الدراسة (قد تتعدد الشرائح)
10. مناقشة النتائج
11. التوصيات والمقترحات
12. الخاتمة والشكر
` : documentType === 'research' ? `
للبحث العلمي:
1. شريحة العنوان
2. الملخص
3. المقدمة
4. مشكلة البحث
5. المنهجية
6. النتائج
7. المناقشة
8. الاستنتاجات
9. المراجع الرئيسية
` : `
لخطة البحث:
1. شريحة العنوان
2. مشكلة البحث
3. أهداف وأسئلة البحث
4. فرضيات البحث
5. الإطار النظري المقترح
6. المنهجية المقترحة
7. الجدول الزمني
8. النتائج المتوقعة
9. المراجع الأولية
`}

═══════════════════════════════════════
📤 تنسيق الإخراج (JSON فقط):
═══════════════════════════════════════
{
  "title": "عنوان العرض",
  "subtitle": "العنوان الفرعي",
  "author": "اسم الباحث",
  "institution": "اسم الجهة",
  "date": "التاريخ",
  "slides": [
    {
      "id": "slide-1",
      "title": "عنوان الشريحة",
      "content": ["نقطة 1", "نقطة 2", "نقطة 3", "نقطة 4"],
      "notes": "ملاحظات تفصيلية للمُلقي - كيف يقدم هذه الشريحة، ما يؤكد عليه، ما يتجنبه",
      "type": "bullet",
      "layout": "default"
    }
  ],
  "totalSlides": 10,
  "estimatedTime": "20",
  "theme": {
    "primaryColor": "4A1D96",
    "secondaryColor": "1E3A8A",
    "accentColor": "059669"
  }
}

أجب فقط بـ JSON صالح بدون أي نص آخر.`;

    const response = await ai.chat([
      {
        role: 'system',
        content: 'أنت خبير أكاديمي متخصص في إعداد العروض التقديمية العلمية الاحترافية وفقاً للمعايير الدولية مثل APA وMLA. تقدم عروضاً منظمة ومحترفة ومناسبة للمناقشات والمؤتمرات. تجيب فقط بتنسيق JSON صالح.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ], {
      temperature: 0.7,
      maxTokens: 6000,
    });

    const responseText = response.content;
    
    // Extract JSON from response
    const presentation = AIProvider.extractJSON(responseText);
    
    if (presentation && presentation.slides) {
      // Validate and fix presentation data
      return validateAndFixPresentation(presentation, topic, specialtyName, author, institution, presentationTime);
    }
    
    throw new Error('لم يتم استخراج JSON من الاستجابة');
    
  } catch (error: any) {
    console.error('AI generation error:', error);
    // Return a well-structured fallback
    return generateFallbackPresentation(documentType, title, specialty, presentationTime, content, author, institution);
  }
}

function validateAndFixPresentation(
  presentation: any,
  topic: string,
  specialtyName: string,
  author: string,
  institution: string,
  presentationTime: string
): PresentationData {
  // Ensure required fields
  if (!presentation.title) presentation.title = topic;
  if (!presentation.subtitle) presentation.subtitle = specialtyName;
  if (!presentation.author) presentation.author = author || 'إعداد الباحث';
  if (!presentation.institution) presentation.institution = institution || 'الجامعة';
  if (!presentation.date) presentation.date = new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long' });
  if (!presentation.totalSlides) presentation.totalSlides = presentation.slides?.length || 10;
  if (!presentation.estimatedTime) presentation.estimatedTime = presentationTime;
  if (!presentation.theme) {
    presentation.theme = {
      primaryColor: '4A1D96',
      secondaryColor: '1E3A8A',
      accentColor: '059669',
    };
  }

  // Ensure slides array exists and has proper structure
  if (!presentation.slides || !Array.isArray(presentation.slides)) {
    presentation.slides = [];
  }

  // Fix each slide
  presentation.slides = presentation.slides.map((slide: Slide, index: number) => ({
    id: slide.id || `slide-${index + 1}`,
    title: slide.title || `شريحة ${index + 1}`,
    content: Array.isArray(slide.content) 
      ? slide.content.filter((c: string) => c && c.trim()).slice(0, 6)
      : [slide.content || ''],
    notes: slide.notes || '',
    type: slide.type || (index === 0 ? 'title' : 'bullet'),
    layout: slide.layout || 'default',
  }));

  return presentation as PresentationData;
}

function generateFallbackPresentation(
  documentType: string,
  title: string,
  specialty: string,
  presentationTime: string,
  content: string,
  author: string,
  institution: string
): PresentationData {
  const specialtyName = specialty ? specialtyNames[specialty] || specialty : '';
  const topic = title || content?.substring(0, 100) || specialtyName || 'البحث العلمي';
  const researcher = author || 'إعداد الباحث';
  const org = institution || 'الجامعة';
  
  const slidesPerMinute = 0.5;
  const totalSlides = Math.min(Math.max(Math.round(parseInt(presentationTime) * slidesPerMinute), 5), 30);

  // Extract key points from content if available
  const contentLines = content ? content.split('\n').filter(l => l.trim().length > 20).slice(0, 20) : [];
  
  const baseSlides: Slide[] = [
    {
      id: 'slide-1',
      title: 'شريحة العنوان',
      content: [
        topic,
        specialtyName ? `تخصص: ${specialtyName}` : '',
        researcher,
        org,
        new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long' }),
      ].filter(Boolean),
      notes: 'ابدأ بالترحيب بالحضور، قدم نفسك وعنوان البحث بوضوح. اذكر الجهة المشرفة والتخصص. حافظ على التواصل البصري مع الجمهور.',
      type: 'title',
      layout: 'title',
    },
    {
      id: 'slide-2',
      title: 'المقدمة وأهمية الدراسة',
      content: contentLines.slice(0, 4).length > 0 
        ? contentLines.slice(0, 4)
        : [
          'تقديم عام لموضوع البحث وخلفيته النظرية',
          'أهمية الدراسة: العلمية والعملية',
          'الدوافع وراء إجراء هذه الدراسة',
          'الفجوة البحثية التي تسعى الدراسة لملئها',
        ],
      notes: 'ركز على إبراز أهمية الموضوع وأسباب اختياره. اربط الموضوع بالواقع العملي. استخدم أمثلة ملموسة إن أمكن.',
      type: 'bullet',
    },
    {
      id: 'slide-3',
      title: 'مشكلة الدراسة',
      content: [
        'صياغة واضحة لمشكلة البحث',
        'التساؤل الرئيسي الذي تجيب عنه الدراسة',
        'الأسئلة الفرعية للدراسة',
        'حدود المشكلة (المكان، الزمان، الأشخاص)',
      ],
      notes: 'اجعل صياغة المشكلة واضحة ومحددة وقابلة للبحث. اذكر لماذا هذه المشكلة تستحق الدراسة.',
      type: 'bullet',
    },
    {
      id: 'slide-4',
      title: 'أهداف وفرضيات الدراسة',
      content: [
        'الهدف العام للدراسة',
        'الأهداف الخاصة والتفصيلية',
        'الفرضيات الرئيسية للدراسة',
        'العلاقة المتوقعة بين المتغيرات',
      ],
      notes: 'اجعل الأهداف قابلة للقياس والتحقيق. اذكر الفرضيات بشكل واضح ومختصر.',
      type: 'bullet',
    },
    {
      id: 'slide-5',
      title: 'الدراسات السابقة',
      content: [
        'أبرز الدراسات العربية ذات الصلة',
        'أهم الدراسات الأجنبية في المجال',
        'نقاط الاتفاق والاختلاف مع الدراسات السابقة',
        'الإضافة التي تقدمها الدراسة الحالية',
      ],
      notes: 'ركز على الدراسات الحديثة (آخر 5 سنوات) والأكثر صلة بموضوعك. لا تذكر تفاصيل كثيرة.',
      type: 'bullet',
    },
    {
      id: 'slide-6',
      title: 'منهجية الدراسة',
      content: [
        'المنهج المتبع وأسباب اختياره',
        'مجتمع الدراسة وعينتها',
        'أدوات جمع البيانات المستخدمة',
        'صدق الأدوات وثباتها',
        'الأساليب الإحصائية المستخدمة',
      ],
      notes: 'وضح المنهجية بشكل كافٍ لتمكين الآخرين من تكرار الدراسة. اذكر حجم العينة وطريقة اختيارها.',
      type: 'bullet',
    },
    {
      id: 'slide-7',
      title: 'نتائج الدراسة',
      content: [
        'النتائج الرئيسية للدراسة',
        'الإجابات عن أسئلة البحث',
        'نتائج اختبار الفرضيات',
        'البيانات الإحصائية والأرقام الرئيسية',
      ],
      notes: 'قدم النتائج بشكل منظم مع استخدام الجداول والرسوم البيانية. اذكر النتائج الأكثر أهمية أولاً.',
      type: 'bullet',
    },
    {
      id: 'slide-8',
      title: 'مناقشة النتائج',
      content: [
        'تفسير النتائج في ضوء الإطار النظري',
        'مقارنة النتائج بالدراسات السابقة',
        'توضيح أسباب الاتفاق والاختلاف',
        'الآثار التطبيقية للنتائج',
      ],
      notes: 'اربط النتائج بالأهداف والفرضيات. ناقش النتائج غير المتوقعة وقدم تفسيرات لها.',
      type: 'bullet',
    },
    {
      id: 'slide-9',
      title: 'التوصيات والمقترحات',
      content: [
        'التوصيات الرئيسية المستخلصة من النتائج',
        'المقترحات التطبيقية للمهتمين بالمجال',
        'مجالات البحث المستقبلية المقترحة',
        'محددات الدراسة التي واجهتها',
      ],
      notes: 'اجعل التوصيات عملية وقابلة للتطبيق. اذكر مقترحات لدراسات مستقبلية.',
      type: 'bullet',
    },
    {
      id: 'slide-10',
      title: 'الخاتمة والشكر',
      content: [
        'ملخص موجز لأهم نتائج الدراسة',
        'شكر لجنة المناقشة والحضور',
        'الرد على الاستفسارات والأسئلة',
        'التواصل والبريد الإلكتروني',
      ],
      notes: 'اختم بشكر الحضور واللجنة المشرفة. ادعُ للأسئلة والمناقشة. كن مستعداً للإجابة على استفسارات متنوعة.',
      type: 'content',
    },
  ];

  // Adjust slides based on document type
  let slides = [...baseSlides];
  
  if (documentType === 'research') {
    slides = [
      baseSlides[0],
      {
        id: 'slide-2',
        title: 'الملخص',
        content: [
          'ملخص مختصر وشامل للبحث',
          'الهدف الرئيسي والمنهجية المتبعة',
          'أهم النتائج والاستنتاجات',
        ],
        notes: 'قدم نظرة عامة سريعة ومختصرة في دقيقة واحدة.',
        type: 'bullet',
      },
      ...baseSlides.slice(2, 7),
      {
        id: 'slide-8',
        title: 'الاستنتاجات',
        content: [
          'الاستنتاجات الرئيسية للبحث',
          'الإسهامات العلمية والعملية',
        ],
        notes: 'ركز على أهم ما توصل إليه البحث.',
        type: 'bullet',
      },
      baseSlides[9],
    ];
  } else if (documentType === 'plan') {
    slides = [
      baseSlides[0],
      baseSlides[2],
      baseSlides[3],
      {
        id: 'slide-4',
        title: 'الإطار النظري المقترح',
        content: [
          'المحاور الرئيسية للإطار النظري',
          'المفاهيم والمصطلحات الأساسية',
          'النظريات ذات الصلة بالموضوع',
        ],
        notes: 'قدم خريطة نظرية واضحة للبحث.',
        type: 'bullet',
      },
      baseSlides[5],
      {
        id: 'slide-6',
        title: 'الجدول الزمني المقترح',
        content: [
          'المرحلة الأولى: الإعداد والتحضير (شهران)',
          'المرحلة الثانية: جمع البيانات (ثلاثة أشهر)',
          'المرحلة الثالثة: التحليل والكتابة (شهران)',
          'المرحلة الرابعة: المراجعة والتعديل (شهر)',
        ],
        notes: 'قدم جدولاً زمنياً واقعياً وقابلاً للتنفيذ.',
        type: 'table',
      },
      {
        id: 'slide-7',
        title: 'النتائج المتوقعة',
        content: [
          'النتائج المتوقعة من الدراسة',
          'الفوائد العلمية والعملية المرجوة',
          'المخرجات الرئيسية للبحث',
        ],
        notes: 'كن واقعياً في توقعاتك واذكر الفوائد المتوقعة.',
        type: 'bullet',
      },
      baseSlides[9],
    ];
  }

  // Trim slides based on time
  if (slides.length > totalSlides) {
    slides = slides.slice(0, totalSlides);
  }

  return {
    title: topic,
    subtitle: specialtyName,
    author: researcher,
    institution: org,
    date: new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long' }),
    slides,
    totalSlides: slides.length,
    estimatedTime: presentationTime,
    theme: {
      primaryColor: '4A1D96',
      secondaryColor: '1E3A8A',
      accentColor: '059669',
    },
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      documentType, 
      presentationStyle, 
      specialty, 
      title, 
      content, 
      presentationTime,
      selectedSlides,
      author,
      institution,
      provider,
      apiKey,
    } = body;

    // Validate input
    if (!title && !content) {
      return NextResponse.json({ 
        error: 'يرجى إدخال عنوان البحث أو رفع ملف الوثيقة' 
      }, { status: 400 });
    }

    const presentation = await generateIntelligentPresentation(
      documentType,
      title,
      specialty,
      presentationTime,
      content,
      author,
      institution,
      presentationStyle,
      provider || 'zai',
      apiKey,
    );

    // Filter slides if specific slides were selected
    if (selectedSlides && selectedSlides.length > 0) {
      presentation.slides = presentation.slides.filter((slide: Slide) => 
        selectedSlides.some((selectedId: string) => 
          slide.id?.includes(selectedId) || 
          slide.title?.toLowerCase().includes(selectedId.toLowerCase())
        )
      );
      presentation.totalSlides = presentation.slides.length;
    }

    return NextResponse.json({ presentation });

  } catch (error: any) {
    console.error('Presentation generation error:', error);
    return NextResponse.json({ 
      error: 'حدث خطأ أثناء إنشاء العرض التقديمي. يرجى المحاولة مرة أخرى.' 
    }, { status: 500 });
  }
}
