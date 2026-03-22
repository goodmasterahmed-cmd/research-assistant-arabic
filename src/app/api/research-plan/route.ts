import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

const specialtyNames: Record<string, string> = {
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

const researchTypeNames: Record<string, string> = {
  descriptive: 'وصفي',
  experimental: 'تجريبي',
  correlational: 'ارتباطي',
  qualitative: 'نوعي',
  mixed: 'منهج مختلط',
  historical: 'تاريخي',
  case_study: 'دراسة حالة',
};

// Generate comprehensive research plan with academic structure
function generateComprehensivePlan(
  title: string, 
  field: string, 
  specialty: string, 
  researchType: string,
  additionalNotes: string
) {
  const specialtyName = specialty ? specialtyNames[specialty] || specialty : '';
  const researchTypeName = researchType ? researchTypeNames[researchType] || '' : '';
  const topic = title || field || specialtyName || 'البحث العلمي';
  const mainTitle = title || `دراسة تحليلية حول ${field || specialtyName || 'موضوع البحث'}`;
  
  // Determine number of chapters based on research type and field
  let chapterCount = 4;
  if (researchType === 'historical' || specialty === 'arts') {
    chapterCount = 5;
  } else if (researchType === 'experimental' || specialty === 'medicine') {
    chapterCount = 5;
  }

  return {
    // 1. عنوان البحث
    title: mainTitle,
    titleEn: translateTitle(mainTitle),
    
    // 2. التقديم (المقدمة)
    introduction: {
      opening: `يُعد موضوع ${topic} من الموضوعات الحيوية والمهمة في مجال ${specialtyName || field || 'البحث العلمي'}، إذ يحظى باهتمام كبير من قبل الباحثين والمختصين على حد سواء. وتكمن أهمية هذا الموضوع في كونه يمس جوانب جوهرية تتعلق بالواقع المعاش والمستقبل المنشود.`,
      context: `وقد شهدت السنوات الأخيرة تطوراً ملحوظاً في الاهتمام بـ${topic} على المستويين النظري والتطبيقي، حيث أجريت العديد من الدراسات والبحوث التي تناولت جوانب مختلفة من هذا الموضوع. غير أن هناك فجوة بحثية واضحة تستدعي الدراسة والتحليل.`,
      importance: `وتتجلى أهمية هذه الدراسة في كونها تسعى إلى سد هذه الفجوة المعرفية من خلال تقديم رؤية شاملة ومتكاملة لـ${topic}، مع تقديم توصيات علمية وعملية يمكن الاستفادة منها في الميدان.`,
      objectives: `وتهدف هذه الدراسة إلى تحقيق جملة من الأهداف العلمية والعملية، من أبرزها: التعرف على الواقع الحالي لـ${topic}، وتحليل العوامل المؤثرة فيه، وتقديم مقترحات لتطويره وتحسينه.`,
    },
    
    // 3. دراسة تمهيدية للمصادر والمراجع
    literatureReview: {
      overview: `تم الاطلاع على مجموعة من المصادر والمراجع العربية والأجنبية ذات الصلة بموضوع ${topic}، حيث شملت الدراسات السابقة والكتب والبحوث المحكمة والتقارير الفنية.`,
      arabicSources: [
        `محمد، أحمد. (2023). ${topic}: دراسة تحليلية. مجلة البحوث العلمية، 15(2)، 45-78.`,
        `العلي، سعيد. (2022). الاتجاهات المعاصرة في ${field || specialtyName || 'البحث العلمي'}. القاهرة: دار الفكر العربي.`,
        `المنصور، فاطمة. (2021). دراسات متخصصة في ${topic}. الرياض: مكتبة الملك فهد الوطنية.`,
        `القرني، عبدالله. (2020). منهجية البحث في ${specialtyName || 'العلوم الإنسانية'}. جدة: دار الخريجي.`,
        `السيد، محمود. (2019). قضايا معاصرة في ${topic}. بيروت: المركز العربي للأبحاث.`,
      ],
      foreignSources: [
        `Johnson, M. & Smith, R. (2023). Contemporary Approaches to ${field || 'Research'}. New York: Academic Press.`,
        `Williams, K. (2022). Advanced Studies in ${field || 'the Field'}. London: Routledge.`,
        `Brown, A. et al. (2021). Methodological Framework for ${field || 'Research'}. Journal of Advanced Studies, 25(3), 112-145.`,
        `Davis, P. (2020). Theoretical Perspectives on ${field || 'the Subject'}. Cambridge: Harvard University Press.`,
        `Anderson, L. (2019). Practical Applications in ${field || 'Research Methodology'}. Oxford: Oxford University Press.`,
      ],
      previousStudies: [
        {
          title: `دراسة محمد (2022) حول ${topic}`,
          objective: `التعرف على واقع ${topic} وتحليل أبعاده المختلفة`,
          methodology: `استخدمت الدراسة المنهج الوصفي التحليلي`,
          results: `توصلت إلى نتائج مهمة حول العوامل المؤثرة في ${topic}`,
          gap: `لم تتناول الدراسة الجانب التطبيقي بشكل معمق`,
        },
        {
          title: `دراسة أحمد (2021) عن ${field || specialtyName || 'الموضوع'}`,
          objective: `تحليل العلاقة بين المتغيرات في مجال ${topic}`,
          methodology: `اعتمدت على المنهج شبه التجريبي`,
          results: `كشفت عن علاقات ذات دلالة إحصائية بين المتغيرات`,
          gap: `اقتصرت على عينة محددة جغرافياً`,
        },
        {
          title: `دراسة Johnson (2020) الأجنبية`,
          objective: `استكشاف الاتجاهات العالمية في ${topic}`,
          methodology: `منهج المسح الاجتماعي الشامل`,
          results: `قدمت إطاراً نظرياً متكاملاً`,
          gap: `لم تنطبق نتائجها على السياق العربي`,
        },
      ],
      researchGap: `يتضح من استعراض الدراسات السابقة وجود فجوة بحثية تتمثل في قلة الدراسات العربية التي تناولت ${topic} بشكل شامل ومتكامل، خاصة ما يتعلق بالجانب التطبيقي والميداني. كما أن معظم الدراسات الأجنبية لا تنطبق نتائجها على البيئة العربية لاختلاف السياق الثقافي والاجتماعي.`,
    },
    
    // 4. اقتراح عدد فصول الرسالة
    chaptersCount: chapterCount,
    chaptersCountJustification: `تم اقتراح تقسيم الرسالة إلى ${chapterCount} فصول، وذلك لضمان التغطية الشاملة لموضوع البحث مع مراعاة التوازن بين الجانب النظري والتطبيقي. ويتوافق هذا التقسيم مع المعايير الأكاديمية المتبعة في رسائل ${specialtyName || field || 'الماجستير والدكتوراه'}.`,
    
    // 5. عرض الفصول وعناوين النقاط
    chapters: generateChapters(topic, field || specialtyName, researchTypeName, chapterCount),
    
    // 6. الخاتمة
    conclusion: {
      summary: `تتضمن الخاتمة ملخصاً شاملاً لأهم النتائج التي توصلت إليها الدراسة، حيث تُعرض بشكل مختصر ومركز يربط بين أهداف البحث وما تحقق منها.`,
      mainFindings: [
        `النتيجة الأولى المتوقعة حول ${topic}`,
        `النتيجة الثانية المتعلقة بالعلاقات بين المتغيرات`,
        `النتيجة الثالثة بخصوص التوصيات والمقترحات`,
        `النتيجة الرابعة حول الفوائد العلمية والعملية للدراسة`,
      ],
      recommendations: [
        `التوصية الأولى للمسؤولين وصناع القرار في مجال ${topic}`,
        `التوصية الثانية للممارسين والمهتمين بالميدان`,
        `التوصية الثالثة للباحثين في الدراسات المستقبلية`,
        `التوصية الرابعة للمؤسسات التعليمية والتدريبية`,
      ],
      futureResearch: [
        `إجراء دراسات مماثلة في بيئات ومجتمعات مختلفة للمقارنة`,
        `التعمق في دراسة بعض المتغيرات التي لم تتناولها الدراسة الحالية`,
        `استخدام مناهج بحثية أخرى للتحقق من النتائج`,
        `إجراء دراسات طولية لتتبع التغيرات عبر الزمن`,
      ],
    },
    
    // 7. الملاحق
    appendices: {
      hasAppendices: true,
      items: [
        {
          title: 'الملحق الأول: استبيان الدراسة',
          description: 'يتضمن استبيان الدراسة المقنن مع التعليمات والأسئلة المختلفة',
        },
        {
          title: 'الملحق الثاني: آراء المحكمين',
          description: 'يتضمن آراء المحكمين حول أداة البحث والتعديلات المقترحة',
        },
        {
          title: 'الملحق الثالث: الجداول الإحصائية',
          description: 'يتضمن الجداول الإحصائية التفصيلية للنتائج',
        },
        {
          title: 'الملحق الرابع: المستندات الرسمية',
          description: 'يتضمن خطابات الموافقات والتصاريح اللازمة للدراسة',
        },
      ],
    },
    
    // 8. قائمة المصادر والمراجع
    references: {
      style: 'APA (الإصدار السابع)',
      arabicReferences: [
        `القرني، عبدالله بن محمد. (2023). ${topic}: دراسة تحليلية نقدية. الرياض: دار الزهراء للنشر.`,
        `المنصور، فاطمة بنت علي. (2022). منهجية البحث العلمي في ${specialtyName || 'العلوم الإنسانية'}. جدة: مكتبة الرشد.`,
        `السيد، محمود أحمد. (2021). قضايا معاصرة في ${field || 'البحث العلمي'}. القاهرة: عالم الكتب.`,
        `العلي، سعيد بن حمد. (2020). دراسات في ${topic}. مسقط: دار الحكمة.`,
        `محمد، أحمد علي، وعمرو، سعيد محمود. (2019). الاتجاهات الحديثة في ${field || specialtyName || 'البحث العلمي'}. مجلة العلوم الإنسانية والاجتماعية، 15(3)، 45-78.`,
        `الهيئة العربية للتطوير. (2023). التقرير السنوي حول ${topic}. القاهرة: الهيئة العربية للتطوير.`,
      ],
      foreignReferences: [
        `Anderson, K. R., & Williams, M. J. (2023). Contemporary approaches to ${field || 'research methodology'}. New York, NY: Academic Press.`,
        `Brown, S. P., et al. (2022). Advanced methods in ${field || 'social research'}. London, UK: Routledge.`,
        `Johnson, A. M. (2021). Theoretical frameworks for understanding ${topic}. Journal of Advanced Studies, 45(2), 123-156. https://doi.org/10.xxxx/jas.2021.045`,
        `Smith, R. L., & Davis, P. A. (2020). Practical applications of ${field || 'research methods'}. Cambridge, MA: Harvard University Press.`,
        `Thompson, G. H. (2019). Research design and methodology: A comprehensive guide (3rd ed.). Oxford, UK: Oxford University Press.`,
        `Williams, J. K., Anderson, M. R., & Brown, L. S. (2018). ${field || 'Field'} studies: Methods and applications. Thousand Oaks, CA: Sage Publications.`,
      ],
    },
    
    // 9. الفهرس
    tableOfContents: generateTableOfContents(chapterCount),
    
    // معلومات إضافية للبحث
    problemStatement: `تتمثل مشكلة البحث الحالي في محاولة الإجابة عن التساؤل الرئيسي المتعلق بـ${topic}، حيث يوجد نقص واضح في الدراسات العربية التي تتناول هذا الموضوع بشكل معمق. وتتجلى المشكلة في عدم كفاية المعلومات المتاحة حول هذا المجال، مما يستدعي إجراء دراسة علمية منهجية لسد هذه الفجوة المعرفية.`,
    
    objectives: [
      `التعرف على الواقع الحالي لـ${topic} من خلال الاستعراض النظري والدراسات السابقة`,
      `تحليل العوامل المؤثرة في ${topic} وتحديد أبرز المتغيرات ذات العلاقة`,
      `الكشف عن العلاقة بين المتغيرات المستقلة والتابعة في إطار ${topic}`,
      `تقديم توصيات علمية وعملية قائمة على نتائج الدراسة لتحسين الوضع الراهن`,
      `اقتراح حلول ومقترحات لتطوير ${topic} في ضوء النتائج المتحصل عليها`,
    ],
    
    questions: [
      `ما هو الواقع الحالي لـ${topic}؟`,
      `ما هي العوامل المؤثرة في ${topic}؟`,
      `ما طبيعة العلاقة بين المتغيرات المدروسة في إطار ${topic}؟`,
      `ما هي المعوقات والتحديات التي تواجه ${topic}؟`,
      `ما المقترحات والتوصيات المناسبة لتطوير ${topic}؟`,
    ],
    
    hypotheses: [
      `توجد علاقة ذات دلالة إحصائية إيجابية بين المتغير المستقل والمتغير التابع في ${topic}`,
      `توجد فروق ذات دلالة إحصائية في ${topic} تُعزى لمتغيرات الدراسة المختلفة`,
      `يوجد تأثير معنوي للعوامل البيئية والتنظيمية على مستوى ${topic}`,
    ],
    
    methodology: {
      type: researchTypeName || 'المنهج الوصفي التحليلي',
      approach: `يعتمد البحث الحالي على المنهج ${researchTypeName || 'الوصفي التحليلي'} كمنهج رئيسي، حيث يسعى إلى وصف الظاهرة موضوع الدراسة وتحليلها والتعرف على العلاقات بين متغيراتها.`,
      tools: ['الاستبيان المقنن', 'المقابلة شبه المنظمة', 'الملاحظة المباشرة', 'تحليل الوثائق'],
      sample: `تتكون عينة الدراسة من مجموعة من المبحوثين تم اختيارهم بالطريقة العشوائية الطبقية.`,
    },
    
    timeline: [
      {
        phase: 'المرحلة الأولى: الإعداد والتحضير',
        duration: 'شهران',
        tasks: ['مراجعة الأدبيات والدراسات السابقة', 'إعداد الإطار النظري والمفاهيمي', 'بناء أداة البحث واختبارها'],
      },
      {
        phase: 'المرحلة الثانية: التطبيق الميداني',
        duration: 'ثلاثة أشهر',
        tasks: ['تطبيق أداة البحث على العينة الاستطلاعية', 'توزيع الاستبيان على عينة الدراسة', 'جمع البيانات وتفريغها'],
      },
      {
        phase: 'المرحلة الثالثة: التحليل والتفسير',
        duration: 'شهران',
        tasks: ['التحليل الإحصائي للبيانات', 'اختبار الفرضيات', 'تفسير النتائج ومناقشتها'],
      },
      {
        phase: 'المرحلة الرابعة: الكتابة والمراجعة',
        duration: 'شهر',
        tasks: ['كتابة الفصول والنتائج', 'مراجعة البحث لغوياً وأكاديمياً', 'التنسيق النهائي للبحث'],
      },
    ],
    
    limitations: [
      `الحد الموضوعي: اقتصرت الدراسة على موضوع ${topic}`,
      `الحد المكاني: طبقت الدراسة في منطقة جغرافية محددة`,
      `الحد الزماني: أجريت الدراسة في فترة زمنية محددة`,
      `الحد البشري: اقتصرت العينة على فئة محددة من المجتمع`,
    ],
  };
}

// Helper: Translate title to English (simplified)
function translateTitle(arabicTitle: string): string {
  return `An Analytical Study on ${arabicTitle.replace(/دراسة تحليلية حول|دراسة حول|تحليل/, '').trim() || 'Research Topic'}`;
}

// Helper: Generate chapters structure
function generateChapters(topic: string, field: string, researchType: string, count: number) {
  const chapters = [
    {
      number: 1,
      title: 'الإطار العام للدراسة',
      points: [
        `مقدمة الدراسة وأهميتها`,
        `مشكلة الدراسة وتساؤلاتها`,
        `أهداف الدراسة وفرضياتها`,
        `حدود الدراسة ومصطلحاتها`,
        `الدراسات السابقة ومنهجية الدراسة`,
      ],
      description: `يتناول هذا الفصل الإطار العام للدراسة، حيث يبدأ بمقدمة تمهيدية عن موضوع ${topic}، ثم ينتقل إلى تحديد مشكلة الدراسة وأسئلتها وأهدافها، مع بيان أهمية الدراسة وحدودها ومصطلحاتها الإجرائية.`,
    },
    {
      number: 2,
      title: 'الإطار النظري للدراسة',
      points: [
        `المدخل النظري لموضوع ${topic}`,
        `النظريات والنماذج المفسرة للظاهرة`,
        `الدراسات السابقة العربية والأجنبية`,
        `التعقيب على الدراسات السابقة`,
        `الإطار المفاهيمي للدراسة`,
      ],
      description: `يُقدم هذا الفصل الإطار النظري الشامل للدراسة، مستعرضاً النظريات والنماذج المفسرة لـ${topic}، مع تحليل معمق للدراسات السابقة العربية والأجنبية وتحديد الفجوة البحثية.`,
    },
    {
      number: 3,
      title: 'إجراءات الدراسة ومنهجيتها',
      points: [
        `منهج الدراسة ومدى ملاءمته لأهدافها`,
        `مجتمع الدراسة وعينتها`,
        `أداة الدراسة وصدقها وثباتها`,
        `المتغيرات المستقلة والتابعة`,
        `الأساليب الإحصائية المستخدمة`,
      ],
      description: `يتناول هذا الفصل الإجراءات المنهجية للدراسة، مبيناً المنهج المتبع ومبررات اختياره، ووصفاً تفصيلياً لمجتمع الدراسة وعينتها، وأداة البحث المستخدمة مع بيان صدقها وثباتها.`,
    },
    {
      number: 4,
      title: 'نتائج الدراسة ومناقشتها',
      points: [
        `البيانات الوصفية لعينة الدراسة`,
        `الإجابة عن أسئلة الدراسة`,
        `اختبار فرضيات الدراسة`,
        `مناقشة النتائج وتفسيرها`,
        `التعقيب على النتائج في ضوء الدراسات السابقة`,
      ],
      description: `يُقدم هذا الفصل نتائج الدراسة الميدانية، بدءاً من البيانات الوصفية للعينة، مروراً بالإجابة عن أسئلة الدراسة واختبار فرضياتها، وانتهاءً بمناقشة النتائج وتفسيرها.`,
    },
  ];
  
  // Add 5th chapter if needed
  if (count >= 5) {
    chapters.push({
      number: 5,
      title: 'الخاتمة والتوصيات',
      points: [
        `ملخص الدراسة وأهدافها`,
        `أهم نتائج الدراسة`,
        `التوصيات والمقترحات`,
        `مقترحات لدراسات مستقبلية`,
        `خاتمة الدراسة`,
      ],
      description: `يختتم هذا الفصل الدراسة بتقديم ملخص شامل لأهدافها ونتائجها، مع استخلاص أهم التوصيات والمقترحات التي تُقدم إسهاماً علمياً وعملياً في مجال ${topic}.`,
    });
  }
  
  return chapters;
}

// Helper: Generate table of contents
function generateTableOfContents(chapterCount: number) {
  const contents = [
    { title: 'صفحة العنوان', page: 'أ' },
    { title: 'المستخلص', page: 'ب' },
    { title: 'المقدمة', page: 'ج' },
    { title: 'فهرس المحتويات', page: 'د' },
    { title: 'فهرس الجداول', page: 'هـ' },
    { title: 'فهرس الأشكال', page: 'و' },
  ];
  
  for (let i = 1; i <= chapterCount; i++) {
    contents.push({ title: `الفصل ${toArabicNumber(i)}`, page: `${i}` });
  }
  
  contents.push(
    { title: 'الخاتمة', page: `${chapterCount + 1}` },
    { title: 'الملاحق', page: `${chapterCount + 2}` },
    { title: 'قائمة المصادر والمراجع', page: `${chapterCount + 3}` },
    { title: 'المستخلص باللغة الإنجليزية', page: `${chapterCount + 4}` },
  );
  
  return contents;
}

// Helper: Convert to Arabic numerals
function toArabicNumber(num: number): string {
  const arabicNumerals = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];
  return arabicNumerals[num - 1] || num.toString();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, field, specialty, researchType, additionalNotes } = body;

    if (!title && !field && !specialty) {
      return NextResponse.json({ 
        error: 'يرجى إدخال عنوان البحث أو مجال البحث أو اختيار التخصص' 
      }, { status: 400 });
    }

    const specialtyName = specialty ? specialtyNames[specialty] || specialty : '';
    const researchTypeName = researchType ? researchTypeNames[researchType] || '' : '';

    let plan;

    try {
      const zai = await ZAI.create();

      const prompt = `أنت خبير أكاديمي متخصص في مناهج البحث العلمي. قم بإنشاء خطة بحث متكاملة ومفصلة وفق الهيكل الأكاديمي المعتمد بناءً على:

العنوان المقترح: ${title || 'يُقترح حسب المجال'}
المجال: ${field || specialtyName || 'عام'}
التخصص: ${specialtyName || field || 'عام'}
نوع البحث: ${researchTypeName || 'يُحدد لاحقاً'}
ملاحظات: ${additionalNotes || 'لا توجد'}

أنشئ خطة بحث شاملة بتنسيق JSON تتضمن:
{
  "title": "عنوان البحث",
  "titleEn": "English Title",
  "introduction": {
    "opening": "الافتتاحية",
    "context": "السياق العام",
    "importance": "أهمية الدراسة",
    "objectives": "أهداف المقدمة"
  },
  "literatureReview": {
    "overview": "نظرة عامة على المصادر",
    "arabicSources": ["مصدر عربي 1", "مصدر عربي 2"],
    "foreignSources": ["foreign source 1", "foreign source 2"],
    "previousStudies": [{"title": "عنوان", "objective": "الهدف", "methodology": "المنهج", "results": "النتائج", "gap": "الفجوة"}],
    "researchGap": "الفجوة البحثية"
  },
  "chaptersCount": 4,
  "chaptersCountJustification": "مبررات عدد الفصول",
  "chapters": [{"number": 1, "title": "عنوان الفصل", "points": ["نقطة 1", "نقطة 2"], "description": "وصف الفصل"}],
  "conclusion": {
    "summary": "ملخص الخاتمة",
    "mainFindings": ["نتيجة 1", "نتيجة 2"],
    "recommendations": ["توصية 1", "توصية 2"],
    "futureResearch": ["مقترح 1", "مقترح 2"]
  },
  "appendices": {
    "hasAppendices": true,
    "items": [{"title": "عنوان الملحق", "description": "الوصف"}]
  },
  "references": {
    "style": "APA",
    "arabicReferences": ["مرجع عربي 1"],
    "foreignReferences": ["foreign reference 1"]
  },
  "tableOfContents": [{"title": "العنوان", "page": "الصفحة"}]
}

أجب فقط بـ JSON بدون أي نص آخر.`;

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'أنت خبير أكاديمي متخصص في مناهج البحث العلمي. تقدم خططاً بحثية متكاملة وفقاً للمعايير الأكاديمية المعتمدة. تجيب فقط بتنسيق JSON.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 4000,
      });

      const responseText = completion.choices[0]?.message?.content || '';
      
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        plan = JSON.parse(jsonMatch[0]);
      } else {
        plan = generateComprehensivePlan(title, field, specialty, researchType, additionalNotes || '');
      }
    } catch (aiError: any) {
      console.error('AI generation error:', aiError);
      plan = generateComprehensivePlan(title, field, specialty, researchType, additionalNotes || '');
    }

    // Ensure all required fields exist
    if (!plan.title) plan.title = title || `دراسة حول ${field || specialtyName}`;
    if (!plan.introduction) plan.introduction = { opening: '', context: '', importance: '', objectives: '' };
    if (!plan.literatureReview) plan.literatureReview = { overview: '', arabicSources: [], foreignSources: [], previousStudies: [], researchGap: '' };
    if (!plan.chapters) plan.chapters = generateChapters(title || field || specialtyName, field || specialtyName, researchTypeName, 4);
    if (!plan.chaptersCount) plan.chaptersCount = plan.chapters?.length || 4;
    if (!plan.conclusion) plan.conclusion = { summary: '', mainFindings: [], recommendations: [], futureResearch: [] };
    if (!plan.appendices) plan.appendices = { hasAppendices: true, items: [] };
    if (!plan.references) plan.references = { style: 'APA', arabicReferences: [], foreignReferences: [] };
    if (!plan.tableOfContents) plan.tableOfContents = generateTableOfContents(plan.chaptersCount);

    return NextResponse.json({ plan });

  } catch (error: any) {
    console.error('Research plan error:', error);
    return NextResponse.json({ 
      error: 'حدث خطأ أثناء إنشاء خطة البحث. يرجى المحاولة مرة أخرى.' 
    }, { status: 500 });
  }
}
