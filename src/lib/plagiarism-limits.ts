// قاعدة بيانات لنسب الاقتباس المسموح بها في الجامعات حول العالم

export interface PlagiarismLimit {
  country: string;
  countryAr: string;
  universities: UniversityPlagiarismPolicy[];
  defaultLimit: number;
  strictLimit: number;
}

export interface UniversityPlagiarismPolicy {
  name: string;
  nameAr: string;
  type: 'public' | 'private';
  level: 'undergraduate' | 'masters' | 'phd';
  limits: {
    thesis: number;      // رسالة علمية
    dissertation: number; // أطروحة
    article: number;     // مقال علمي
    assignment: number;  // واجب
  };
  notes?: string;
}

// نسب الاقتباس حسب الدولة والجامعة
export const globalPlagiarismLimits: PlagiarismLimit[] = [
  // ==================== الدول العربية ====================
  {
    country: 'Egypt',
    countryAr: 'مصر',
    defaultLimit: 20,
    strictLimit: 15,
    universities: [
      {
        name: 'Cairo University',
        nameAr: 'جامعة القاهرة',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 },
        notes: 'نسبة الاقتباس المباشر لا تتجاوز 20% والغير مباشر 30%'
      },
      {
        name: 'Alexandria University',
        nameAr: 'جامعة الإسكندرية',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
      {
        name: 'Ain Shams University',
        nameAr: 'جامعة عين شمس',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
      {
        name: 'American University in Cairo',
        nameAr: 'الجامعة الأمريكية بالقاهرة',
        type: 'private',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 },
        notes: 'معايير صارمة جداً - يستخدم نظام Turnitin'
      },
    ]
  },
  {
    country: 'Saudi Arabia',
    countryAr: 'المملكة العربية السعودية',
    defaultLimit: 20,
    strictLimit: 15,
    universities: [
      {
        name: 'King Saud University',
        nameAr: 'جامعة الملك سعود',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
      {
        name: 'KAUST',
        nameAr: 'جامعة الملك عبدالله للعلوم والتقنية',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 },
        notes: 'معايير دولية صارمة'
      },
      {
        name: 'King Abdulaziz University',
        nameAr: 'جامعة الملك عبدالعزيز',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
    ]
  },
  {
    country: 'UAE',
    countryAr: 'الإمارات العربية المتحدة',
    defaultLimit: 20,
    strictLimit: 15,
    universities: [
      {
        name: 'UAE University',
        nameAr: 'جامعة الإمارات',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
      {
        name: 'Khalifa University',
        nameAr: 'جامعة خليفة',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
    ]
  },
  {
    country: 'Jordan',
    countryAr: 'الأردن',
    defaultLimit: 20,
    strictLimit: 15,
    universities: [
      {
        name: 'University of Jordan',
        nameAr: 'الجامعة الأردنية',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
      {
        name: 'JUST',
        nameAr: 'جامعة العلوم والتكنولوجيا الأردنية',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
    ]
  },

  // ==================== الدول الأوروبية ====================
  {
    country: 'United Kingdom',
    countryAr: 'المملكة المتحدة',
    defaultLimit: 15,
    strictLimit: 10,
    universities: [
      {
        name: 'University of Oxford',
        nameAr: 'جامعة أكسفورد',
        type: 'public',
        level: 'phd',
        limits: { thesis: 10, dissertation: 10, article: 10, assignment: 15 },
        notes: 'معايير صارمة جداً - يُفضل أقل من 10%'
      },
      {
        name: 'University of Cambridge',
        nameAr: 'جامعة كامبريدج',
        type: 'public',
        level: 'phd',
        limits: { thesis: 10, dissertation: 10, article: 10, assignment: 15 }
      },
      {
        name: 'Imperial College London',
        nameAr: 'كلية إمبريال كوليدج',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
      {
        name: 'UCL',
        nameAr: 'كلية لندن الجامعية',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
    ]
  },
  {
    country: 'Germany',
    countryAr: 'ألمانيا',
    defaultLimit: 15,
    strictLimit: 10,
    universities: [
      {
        name: 'TU Munich',
        nameAr: 'الجامعة التقنية في ميونخ',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
      {
        name: 'Heidelberg University',
        nameAr: 'جامعة هايدلبرغ',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
    ]
  },
  {
    country: 'France',
    countryAr: 'فرنسا',
    defaultLimit: 15,
    strictLimit: 10,
    universities: [
      {
        name: 'Sorbonne University',
        nameAr: 'جامعة السوربون',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
      {
        name: 'Paris-Saclay University',
        nameAr: 'جامعة باريس ساكلاي',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
    ]
  },

  // ==================== الولايات المتحدة ====================
  {
    country: 'United States',
    countryAr: 'الولايات المتحدة',
    defaultLimit: 15,
    strictLimit: 10,
    universities: [
      {
        name: 'Harvard University',
        nameAr: 'جامعة هارفارد',
        type: 'private',
        level: 'phd',
        limits: { thesis: 10, dissertation: 10, article: 10, assignment: 15 },
        notes: 'معايير صارمة جداً'
      },
      {
        name: 'MIT',
        nameAr: 'معهد ماساتشوستس للتكنولوجيا',
        type: 'private',
        level: 'phd',
        limits: { thesis: 10, dissertation: 10, article: 10, assignment: 15 }
      },
      {
        name: 'Stanford University',
        nameAr: 'جامعة ستانفورد',
        type: 'private',
        level: 'phd',
        limits: { thesis: 10, dissertation: 10, article: 10, assignment: 15 }
      },
      {
        name: 'UC Berkeley',
        nameAr: 'جامعة كاليفورنيا بيركلي',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
    ]
  },

  // ==================== كندا ====================
  {
    country: 'Canada',
    countryAr: 'كندا',
    defaultLimit: 15,
    strictLimit: 10,
    universities: [
      {
        name: 'University of Toronto',
        nameAr: 'جامعة تورنتو',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
      {
        name: 'University of British Columbia',
        nameAr: 'جامعة كولومبيا البريطانية',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
    ]
  },

  // ==================== أستراليا ====================
  {
    country: 'Australia',
    countryAr: 'أستراليا',
    defaultLimit: 15,
    strictLimit: 10,
    universities: [
      {
        name: 'University of Melbourne',
        nameAr: 'جامعة ملبورن',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
      {
        name: 'ANU',
        nameAr: 'الجامعة الوطنية الأسترالية',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
    ]
  },

  // ==================== آسيا ====================
  {
    country: 'China',
    countryAr: 'الصين',
    defaultLimit: 20,
    strictLimit: 15,
    universities: [
      {
        name: 'Tsinghua University',
        nameAr: 'جامعة تسينغهوا',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
      {
        name: 'Peking University',
        nameAr: 'جامعة بكين',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
    ]
  },
  {
    country: 'Japan',
    countryAr: 'اليابان',
    defaultLimit: 20,
    strictLimit: 15,
    universities: [
      {
        name: 'University of Tokyo',
        nameAr: 'جامعة طوكيو',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
      {
        name: 'Kyoto University',
        nameAr: 'جامعة كيوتو',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
    ]
  },
  {
    country: 'Singapore',
    countryAr: 'سنغافورة',
    defaultLimit: 15,
    strictLimit: 10,
    universities: [
      {
        name: 'National University of Singapore',
        nameAr: 'الجامعة الوطنية في سنغافورة',
        type: 'public',
        level: 'phd',
        limits: { thesis: 15, dissertation: 10, article: 10, assignment: 20 }
      },
    ]
  },
  {
    country: 'India',
    countryAr: 'الهند',
    defaultLimit: 20,
    strictLimit: 15,
    universities: [
      {
        name: 'IIT Delhi',
        nameAr: 'المعهد الهندي للتكنولوجيا دلهي',
        type: 'public',
        level: 'phd',
        limits: { thesis: 20, dissertation: 15, article: 15, assignment: 25 }
      },
    ]
  },
];

// دالة للحصول على الحد المسموح حسب الدولة
export const getPlagiarismLimit = (country: string): number => {
  const found = globalPlagiarismLimits.find(c => 
    c.country.toLowerCase() === country.toLowerCase() ||
    c.countryAr === country
  );
  return found?.defaultLimit || 20;
};

// دالة للحصول على سياسة جامعة معينة
export const getUniversityPolicy = (universityName: string): UniversityPlagiarismPolicy | null => {
  for (const country of globalPlagiarismLimits) {
    const found = country.universities.find(u => 
      u.name.toLowerCase().includes(universityName.toLowerCase()) ||
      u.nameAr.includes(universityName)
    );
    if (found) return found;
  }
  return null;
};

// دالة لتقييم نسبة الاقتباس
export const evaluatePlagiarism = (
  percentage: number,
  country?: string,
  documentType: 'thesis' | 'dissertation' | 'article' | 'assignment' = 'thesis'
): {
  status: 'safe' | 'warning' | 'danger';
  message: string;
  limit: number;
  recommendation: string;
} => {
  const limit = country ? getPlagiarismLimit(country) : 20;
  
  if (percentage <= limit * 0.5) {
    return {
      status: 'safe',
      message: 'نسبة الاقتباس آمنة جداً',
      limit,
      recommendation: 'النص في حالة ممتازة ويمكن تقديمه بأمان'
    };
  } else if (percentage <= limit) {
    return {
      status: 'safe',
      message: 'نسبة الاقتباس ضمن الحدود المسموحة',
      limit,
      recommendation: 'النص مقبول لكن يُنصح بتقليل الاقتباس إن أمكن'
    };
  } else if (percentage <= limit * 1.5) {
    return {
      status: 'warning',
      message: 'نسبة الاقتباس مرتفعة قليلاً',
      limit,
      recommendation: 'يُنصح بإعادة صياغة بعض الأجزاء لتقليل نسبة التشابه'
    };
  } else {
    return {
      status: 'danger',
      message: 'نسبة الاقتباس مرتفعة جداً - يجب التعديل',
      limit,
      recommendation: 'يجب إعادة صياغة النص بشكل كبير قبل التقديم'
    };
  }
};

// استراتيجيات إعادة الصياغة
export const paraphrasingStrategies = [
  {
    id: 'synonym',
    name: 'استبدال المرادفات',
    nameEn: 'Synonym Replacement',
    description: 'استبدال الكلمات بمرادفاتها مع الحفاظ على المعنى',
    example: {
      original: 'أظهرت الدراسة أن...',
      paraphrased: 'كشفت الأبحاث أن...'
    }
  },
  {
    id: 'structure',
    name: 'تغيير البنية',
    nameEn: 'Structure Change',
    description: 'تغيير ترتيب الجمل والبنية النحوية',
    example: {
      original: 'تم إجراء التجربة في المختبر',
      paraphrased: 'في المختجر أُجريت التجربة'
    }
  },
  {
    id: 'voice',
    name: 'تغيير الصوت',
    nameEn: 'Voice Change',
    description: 'التحويل بين المبني للمعلوم والمبني للمجهول',
    example: {
      original: 'أجرى الباحثون الدراسة',
      paraphrased: 'أُجريت الدراسة من قبل الباحثين'
    }
  },
  {
    id: 'summary',
    name: 'التلخيص',
    nameEn: 'Summarization',
    description: 'تلخيص الفكرة الرئيسية بكلمات مختلفة',
    example: {
      original: 'أظهرت النتائج زيادة ملحوظة في الأداء بسبب التحسينات التقنية',
      paraphrased: 'حسّنت التحسينات التقنية من الأداء بشكل واضح'
    }
  },
  {
    id: 'citation',
    name: 'الاقتباس الصحيح',
    nameEn: 'Proper Citation',
    description: 'إضافة الاقتباس مع التوثيق الصحيح',
    example: {
      original: 'التعليم هو أساس التطور',
      paraphrased: 'كما ذكر أحمد (2020)، يُعد التعليم أساس التطور'
    }
  },
];

export default globalPlagiarismLimits;
