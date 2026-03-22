// قاعدة بيانات شاملة لأنماط التوثيق الأكاديمي العالمية

export interface CitationStyle {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  officialUrl: string;
  disciplines: string[];
  region: string[];
  examples: {
    book: CitationExample;
    journal: CitationExample;
    thesis: CitationExample;
    website: CitationExample;
    conference: CitationExample;
    newspaper: CitationExample;
    report: CitationExample;
    encyclopedia: CitationExample;
  };
  footnoteFormat: string;
  bibliographyFormat: string;
  inTextFormat: string;
}

export interface CitationExample {
  bibliography: string;
  footnote: string;
  inText: string;
  explanation: string;
}

export interface Discipline {
  id: string;
  name: string;
  nameEn: string;
  recommendedStyles: string[];
  defaultStyle: string;
}

// التخصصات العلمية
export const disciplines: Discipline[] = [
  {
    id: 'medicine',
    name: 'الطب والعلوم الصحية',
    nameEn: 'Medicine and Health Sciences',
    recommendedStyles: ['vancouver', 'ama', 'harvard', 'apa'],
    defaultStyle: 'vancouver'
  },
  {
    id: 'pharmacy',
    name: 'الصيدلة والعلوم الصيدلانية',
    nameEn: 'Pharmacy and Pharmaceutical Sciences',
    recommendedStyles: ['vancouver', 'ama', 'apa', 'harvard'],
    defaultStyle: 'vancouver'
  },
  {
    id: 'nursing',
    name: 'التمريض',
    nameEn: 'Nursing',
    recommendedStyles: ['apa', 'vancouver', 'ama'],
    defaultStyle: 'apa'
  },
  {
    id: 'engineering',
    name: 'الهندسة والتكنولوجيا',
    nameEn: 'Engineering and Technology',
    recommendedStyles: ['ieee', 'harvard', 'apa'],
    defaultStyle: 'ieee'
  },
  {
    id: 'computer-science',
    name: 'علوم الحاسب',
    nameEn: 'Computer Science',
    recommendedStyles: ['ieee', 'acm', 'apa', 'harvard'],
    defaultStyle: 'ieee'
  },
  {
    id: 'natural-sciences',
    name: 'العلوم الطبيعية',
    nameEn: 'Natural Sciences',
    recommendedStyles: ['apa', 'harvard', 'cse', 'vancouver'],
    defaultStyle: 'apa'
  },
  {
    id: 'physics',
    name: 'الفيزياء',
    nameEn: 'Physics',
    recommendedStyles: ['aip', 'aps', 'ieee'],
    defaultStyle: 'aip'
  },
  {
    id: 'chemistry',
    name: 'الكيمياء',
    nameEn: 'Chemistry',
    recommendedStyles: ['acs', 'apa', 'harvard'],
    defaultStyle: 'acs'
  },
  {
    id: 'biology',
    name: 'علم الأحياء',
    nameEn: 'Biology',
    recommendedStyles: ['cse', 'apa', 'vancouver'],
    defaultStyle: 'cse'
  },
  {
    id: 'social-sciences',
    name: 'العلوم الاجتماعية',
    nameEn: 'Social Sciences',
    recommendedStyles: ['apa', 'harvard', 'mla', 'chicago'],
    defaultStyle: 'apa'
  },
  {
    id: 'psychology',
    name: 'علم النفس',
    nameEn: 'Psychology',
    recommendedStyles: ['apa'],
    defaultStyle: 'apa'
  },
  {
    id: 'sociology',
    name: 'علم الاجتماع',
    nameEn: 'Sociology',
    recommendedStyles: ['apa', 'asa', 'harvard'],
    defaultStyle: 'asa'
  },
  {
    id: 'political-science',
    name: 'العلوم السياسية',
    nameEn: 'Political Science',
    recommendedStyles: ['apa', 'chicago', 'harvard'],
    defaultStyle: 'apa'
  },
  {
    id: 'economics',
    name: 'الاقتصاد',
    nameEn: 'Economics',
    recommendedStyles: ['apa', 'harvard', 'chicago'],
    defaultStyle: 'harvard'
  },
  {
    id: 'business',
    name: 'إدارة الأعمال',
    nameEn: 'Business Administration',
    recommendedStyles: ['apa', 'harvard', 'chicago'],
    defaultStyle: 'apa'
  },
  {
    id: 'humanities',
    name: 'العلوم الإنسانية',
    nameEn: 'Humanities',
    recommendedStyles: ['mla', 'chicago', 'harvard'],
    defaultStyle: 'mla'
  },
  {
    id: 'history',
    name: 'التاريخ',
    nameEn: 'History',
    recommendedStyles: ['chicago', 'turabian', 'mla'],
    defaultStyle: 'chicago'
  },
  {
    id: 'literature',
    name: 'الأدب واللغات',
    nameEn: 'Literature and Languages',
    recommendedStyles: ['mla', 'chicago'],
    defaultStyle: 'mla'
  },
  {
    id: 'philosophy',
    name: 'الفلسفة',
    nameEn: 'Philosophy',
    recommendedStyles: ['chicago', 'mla', 'harvard'],
    defaultStyle: 'chicago'
  },
  {
    id: 'law',
    name: 'القانون',
    nameEn: 'Law',
    recommendedStyles: ['oscola', 'bluebook', 'harvard'],
    defaultStyle: 'oscola'
  },
  {
    id: 'islamic-studies',
    name: 'الدراسات الإسلامية',
    nameEn: 'Islamic Studies',
    recommendedStyles: ['chicago', 'mla', 'apa'],
    defaultStyle: 'chicago'
  },
  {
    id: 'education',
    name: 'التربية والتعليم',
    nameEn: 'Education',
    recommendedStyles: ['apa', 'harvard', 'mla'],
    defaultStyle: 'apa'
  },
  {
    id: 'media',
    name: 'الإعلام',
    nameEn: 'Media and Communication',
    recommendedStyles: ['apa', 'harvard', 'chicago'],
    defaultStyle: 'apa'
  },
  {
    id: 'arts',
    name: 'الفنون',
    nameEn: 'Arts',
    recommendedStyles: ['chicago', 'mla', 'harvard'],
    defaultStyle: 'chicago'
  },
  {
    id: 'architecture',
    name: 'العمارة',
    nameEn: 'Architecture',
    recommendedStyles: ['apa', 'harvard', 'chicago'],
    defaultStyle: 'apa'
  },
  {
    id: 'agriculture',
    name: 'العلوم الزراعية',
    nameEn: 'Agricultural Sciences',
    recommendedStyles: ['apa', 'vancouver', 'harvard'],
    defaultStyle: 'apa'
  },
  {
    id: 'environmental',
    name: 'العلوم البيئية',
    nameEn: 'Environmental Sciences',
    recommendedStyles: ['apa', 'harvard', 'vancouver'],
    defaultStyle: 'apa'
  },
  {
    id: 'veterinary',
    name: 'الطب البيطري',
    nameEn: 'Veterinary Medicine',
    recommendedStyles: ['vancouver', 'ama', 'apa'],
    defaultStyle: 'vancouver'
  },
  {
    id: 'sports',
    name: 'التربية الرياضية',
    nameEn: 'Sports Science',
    recommendedStyles: ['apa', 'harvard', 'vancouver'],
    defaultStyle: 'apa'
  },
];

// أنماط التوثيق العالمية
export const citationStyles: CitationStyle[] = [
  // APA 7th Edition
  {
    id: 'apa',
    name: 'APA 7th Edition',
    nameAr: 'الإصدار السابع من الجمعية الأمريكية لعلم النفس',
    description: 'American Psychological Association style, widely used in social sciences',
    descriptionAr: 'نمط الجمعية الأمريكية لعلم النفس، مستخدم على نطاق واسع في العلوم الاجتماعية والتربوية والنفسية',
    officialUrl: 'https://apastyle.apa.org',
    disciplines: ['social-sciences', 'psychology', 'education', 'business', 'nursing'],
    region: ['global'],
    examples: {
      book: {
        bibliography: 'Smith, J. A., & Johnson, M. B. (2023). Title of the book: Subtitle here. Publisher Name. https://doi.org/xxxxx',
        footnote: 'Smith, J. A., & Johnson, M. B., Title of the Book: Subtitle Here (Publisher Name, 2023), p. 45.',
        inText: '(Smith & Johnson, 2023, p. 45) أو Smith and Johnson (2023)',
        explanation: 'اسم المؤلف (اللقب أولاً)، سنة النشر بين قوسين، عنوان الكتاب بخط مائل، الناشر، DOI إن وجد'
      },
      journal: {
        bibliography: 'Ahmed, S. M., & Hassan, A. M. (2024). Title of the article. Journal Name, 15(3), 123-145. https://doi.org/10.xxxx/xxxx',
        footnote: 'S. M. Ahmed and A. M. Hassan, "Title of the Article," Journal Name 15, no. 3 (2024): 125.',
        inText: '(Ahmed & Hassan, 2024) أو Ahmed and Hassan (2024)',
        explanation: 'المؤلفون، (السنة)، عنوان المقال، اسم المجلة بخط مائل، المجلد(العدد)، الصفحات، DOI'
      },
      thesis: {
        bibliography: 'Al-Farsi, M. A. (2023). Title of the thesis [Doctoral dissertation, University Name]. Database Name.',
        footnote: 'M. A. Al-Farsi, Title of the Thesis (Doctoral dissertation, University Name, 2023), 67.',
        inText: '(Al-Farsi, 2023)',
        explanation: 'المؤلف، (السنة)، عنوان الرسالة بخط مائل، [نوع الرسالة، الجامعة]، قاعدة البيانات'
      },
      website: {
        bibliography: 'World Health Organization. (2024, March 15). Title of the page. https://www.who.int/page',
        footnote: 'World Health Organization, "Title of the Page," accessed April 1, 2024, https://www.who.int/page.',
        inText: '(World Health Organization, 2024)',
        explanation: 'المؤلف أو الجهة، (التاريخ)، عنوان الصفحة بخط مائل، الرابط'
      },
      conference: {
        bibliography: 'Zhang, L., & Wang, Y. (2023, June). Conference paper title. In Proceedings of the Conference Name (pp. 100-115). Publisher.',
        footnote: 'L. Zhang and Y. Wang, "Conference Paper Title," in Proceedings of the Conference Name (Publisher, 2023), 102.',
        inText: '(Zhang & Wang, 2023)',
        explanation: 'المؤلفون، (التاريخ)، عنوان الورقة، في: عنوان المؤتمر، الصفحات، الناشر'
      },
      newspaper: {
        bibliography: 'Johnson, K. (2024, April 5). Article title. The New York Times, p. A1.',
        footnote: 'K. Johnson, "Article Title," The New York Times, April 5, 2024, A1.',
        inText: '(Johnson, 2024)',
        explanation: 'المؤلف، (التاريخ)، عنوان المقال، اسم الجريدة، الصفحة'
      },
      report: {
        bibliography: 'United Nations. (2023). Report title (Report No. 123). https://www.un.org/report',
        footnote: 'United Nations, Report Title, Report No. 123 (2023), 45.',
        inText: '(United Nations, 2023)',
        explanation: 'الجهة، (السنة)، عنوان التقرير، رقم التقرير، الرابط'
      },
      encyclopedia: {
        bibliography: 'Encyclopedia Britannica. (2024). Article title. In Encyclopedia Britannica. https://www.britannica.com/article',
        footnote: 'Encyclopedia Britannica, s.v. "Article Title," accessed April 1, 2024, https://www.britannica.com/article.',
        inText: '(Encyclopedia Britannica, 2024)',
        explanation: 'اسم الموسوعة، (السنة)، عنوان المقالة، في: اسم الموسوعة، الرابط'
      }
    },
    footnoteFormat: 'Author(s), "Article Title," Journal/Source, date, page.',
    bibliographyFormat: 'Author(s). (Year). Title. Source. DOI/URL',
    inTextFormat: '(Author, Year) أو Author (Year)'
  },
  
  // MLA 9th Edition
  {
    id: 'mla',
    name: 'MLA 9th Edition',
    nameAr: 'الإصدار التاسع من جمعية اللغات الحديثة',
    description: 'Modern Language Association style, used in humanities and literature',
    descriptionAr: 'نمط جمعية اللغات الحديثة، مستخدم في العلوم الإنسانية والأدب واللغات',
    officialUrl: 'https://style.mla.org',
    disciplines: ['literature', 'humanities', 'languages', 'philosophy'],
    region: ['global'],
    examples: {
      book: {
        bibliography: 'Smith, John A. Title of the Book: Subtitle Here. Publisher Name, 2023.',
        footnote: 'John A. Smith, Title of the Book: Subtitle Here (New York: Publisher Name, 2023), 45.',
        inText: '(Smith 45)',
        explanation: 'اسم المؤلف (الاسم أولاً)، عنوان الكتاب بخط مائل، الناشر، السنة'
      },
      journal: {
        bibliography: 'Ahmed, Sarah M., and Ali M. Hassan. "Title of the Article." Journal Name, vol. 15, no. 3, 2024, pp. 123-45.',
        footnote: 'Sarah M. Ahmed and Ali M. Hassan, "Title of the Article," Journal Name 15, no. 3 (2024): 125.',
        inText: '(Ahmed and Hassan 125)',
        explanation: 'المؤلفون، "عنوان المقال"، اسم المجلة، المجلد، العدد، السنة، الصفحات'
      },
      thesis: {
        bibliography: 'Al-Farsi, Mohammed A. "Title of the Thesis." PhD dissertation, University Name, 2023.',
        footnote: 'Mohammed A. Al-Farsi, "Title of the Thesis" (PhD dissertation, University Name, 2023), 67.',
        inText: '(Al-Farsi 67)',
        explanation: 'المؤلف، "عنوان الرسالة"، نوع الرسالة، الجامعة، السنة'
      },
      website: {
        bibliography: 'World Health Organization. "Title of the Page." WHO, 15 Mar. 2024, www.who.int/page. Accessed 1 Apr. 2024.',
        footnote: 'World Health Organization, "Title of the Page," WHO, 15 Mar. 2024, www.who.int/page.',
        inText: '(World Health Organization)',
        explanation: 'المؤلف، "عنوان الصفحة"، اسم الموقع، التاريخ، الرابط، تاريخ الوصول'
      },
      conference: {
        bibliography: 'Zhang, Li, and Yu Wang. "Conference Paper Title." Proceedings of the Conference Name, 2023, pp. 100-15.',
        footnote: 'Li Zhang and Yu Wang, "Conference Paper Title," Proceedings of the Conference Name (2023): 102.',
        inText: '(Zhang and Wang 102)',
        explanation: 'المؤلفون، "عنوان الورقة"، عنوان المؤتمر، السنة، الصفحات'
      },
      newspaper: {
        bibliography: 'Johnson, Karen. "Article Title." The New York Times, 5 Apr. 2024, p. A1.',
        footnote: 'Karen Johnson, "Article Title," The New York Times, 5 Apr. 2024, A1.',
        inText: '(Johnson A1)',
        explanation: 'المؤلف، "عنوان المقال"، اسم الجريدة، التاريخ، الصفحة'
      },
      report: {
        bibliography: 'United Nations. Report Title. Report No. 123, 2023.',
        footnote: 'United Nations, Report Title, Report No. 123 (2023): 45.',
        inText: '(United Nations 45)',
        explanation: 'الجهة، عنوان التقرير، رقم التقرير، السنة'
      },
      encyclopedia: {
        bibliography: '"Article Title." Encyclopedia Britannica, 2024, www.britannica.com/article. Accessed 1 Apr. 2024.',
        footnote: '"Article Title," Encyclopedia Britannica, 2024, www.britannica.com/article.',
        inText: '("Article Title")',
        explanation: '"عنوان المقالة"، اسم الموسوعة، السنة، الرابط'
      }
    },
    footnoteFormat: 'Author, "Title," Source (City: Publisher, Year), page.',
    bibliographyFormat: 'Author. Title. Publisher, Year.',
    inTextFormat: '(Author Page)'
  },
  
  // Chicago 17th Edition
  {
    id: 'chicago',
    name: 'Chicago 17th Edition',
    nameAr: 'الإصدار السابع عشر من شيكاغو',
    description: 'Chicago Manual of Style, used in history and some social sciences',
    descriptionAr: 'دليل أسلوب شيكاغو، مستخدم في التاريخ والعلوم الإنسانية وبعض العلوم الاجتماعية',
    officialUrl: 'https://www.chicagomanualofstyle.org',
    disciplines: ['history', 'arts', 'philosophy', 'theology'],
    region: ['global'],
    examples: {
      book: {
        bibliography: 'Smith, John A., and Michael B. Johnson. Title of the Book: Subtitle Here. New York: Publisher Name, 2023.',
        footnote: '1. John A. Smith and Michael B. Johnson, Title of the Book: Subtitle Here (New York: Publisher Name, 2023), 45.',
        inText: '(Smith and Johnson 2023, 45)',
        explanation: 'المؤلفون، عنوان الكتاب بخط مائل، (مكان النشر: الناشر، السنة)، الصفحة'
      },
      journal: {
        bibliography: 'Ahmed, Sarah M., and Ali M. Hassan. "Title of the Article." Journal Name 15, no. 3 (2024): 123-45.',
        footnote: '1. Sarah M. Ahmed and Ali M. Hassan, "Title of the Article," Journal Name 15, no. 3 (2024): 125.',
        inText: '(Ahmed and Hassan 2024, 125)',
        explanation: 'المؤلفون، "عنوان المقال"، اسم المجلة، المجلد، العدد (السنة): الصفحات'
      },
      thesis: {
        bibliography: 'Al-Farsi, Mohammed A. "Title of the Thesis." PhD diss., University Name, 2023.',
        footnote: '1. Mohammed A. Al-Farsi, "Title of the Thesis" (PhD diss., University Name, 2023), 67.',
        inText: '(Al-Farsi 2023, 67)',
        explanation: 'المؤلف، "عنوان الرسالة"، نوع الرسالة، الجامعة، السنة'
      },
      website: {
        bibliography: 'World Health Organization. "Title of the Page." Accessed April 1, 2024. https://www.who.int/page.',
        footnote: '1. World Health Organization, "Title of the Page," accessed April 1, 2024, https://www.who.int/page.',
        inText: '(World Health Organization, accessed 2024)',
        explanation: 'المؤلف، "عنوان الصفحة"، تاريخ الوصول، الرابط'
      },
      conference: {
        bibliography: 'Zhang, Li, and Yu Wang. "Conference Paper Title." Paper presented at Conference Name, City, June 2023.',
        footnote: '1. Li Zhang and Yu Wang, "Conference Paper Title" (paper presented at Conference Name, City, June 2023).',
        inText: '(Zhang and Wang 2023)',
        explanation: 'المؤلفون، "عنوان الورقة"، اسم المؤتمر، المكان، التاريخ'
      },
      newspaper: {
        bibliography: 'Johnson, Karen. "Article Title." The New York Times, April 5, 2024.',
        footnote: '1. Karen Johnson, "Article Title," The New York Times, April 5, 2024.',
        inText: '(Johnson 2024)',
        explanation: 'المؤلف، "عنوان المقال"، اسم الجريدة، التاريخ'
      },
      report: {
        bibliography: 'United Nations. Report Title. Report No. 123. New York: United Nations, 2023.',
        footnote: '1. United Nations, Report Title, Report No. 123 (New York: United Nations, 2023), 45.',
        inText: '(United Nations 2023, 45)',
        explanation: 'الجهة، عنوان التقرير، رقم التقرير، مكان النشر: الناشر، السنة'
      },
      encyclopedia: {
        bibliography: 'Encyclopedia Britannica, s.v. "Article Title," accessed April 1, 2024, https://www.britannica.com/article.',
        footnote: '1. Encyclopedia Britannica, s.v. "Article Title," accessed April 1, 2024, https://www.britannica.com/article.',
        inText: '(Encyclopedia Britannica, s.v. "Article Title")',
        explanation: 'اسم الموسوعة، s.v. "عنوان المقالة"، تاريخ الوصول، الرابط'
      }
    },
    footnoteFormat: '1. Author, Title (City: Publisher, Year), page.',
    bibliographyFormat: 'Author. Title. City: Publisher, Year.',
    inTextFormat: '(Author Year, Page)'
  },
  
  // Harvard
  {
    id: 'harvard',
    name: 'Harvard Referencing',
    nameAr: 'نمط هارفارد للتوثيق',
    description: 'Harvard referencing style, author-date system used in various disciplines',
    descriptionAr: 'نمط هارفارد للتوثيق، نظام المؤلف-التاريخ مستخدم في تخصصات متعددة',
    officialUrl: 'https://library.harvard.edu',
    disciplines: ['economics', 'business', 'social-sciences', 'natural-sciences'],
    region: ['uk', 'australia', 'global'],
    examples: {
      book: {
        bibliography: 'Smith, J.A. and Johnson, M.B. (2023) Title of the Book: Subtitle Here. New York: Publisher Name.',
        footnote: 'Smith, J.A. and Johnson, M.B. (2023) Title of the Book: Subtitle Here. New York: Publisher Name, p.45.',
        inText: '(Smith and Johnson, 2023, p.45)',
        explanation: 'المؤلفون (السنة) عنوان الكتاب بخط مائل. مكان النشر: الناشر'
      },
      journal: {
        bibliography: 'Ahmed, S.M. and Hassan, A.M. (2024) "Title of the Article", Journal Name, 15(3), pp.123-145.',
        footnote: 'Ahmed, S.M. and Hassan, A.M. (2024) "Title of the Article", Journal Name, 15(3), p.125.',
        inText: '(Ahmed and Hassan, 2024, p.125)',
        explanation: 'المؤلفون (السنة) "عنوان المقال"، اسم المجلة، المجلد(العدد)، الصفحات'
      },
      thesis: {
        bibliography: 'Al-Farsi, M.A. (2023) Title of the Thesis. PhD thesis. University Name.',
        footnote: 'Al-Farsi, M.A. (2023) Title of the Thesis. PhD thesis. University Name, p.67.',
        inText: '(Al-Farsi, 2023, p.67)',
        explanation: 'المؤلف (السنة) عنوان الرسالة. نوع الرسالة. الجامعة'
      },
      website: {
        bibliography: 'World Health Organization (2024) Title of the Page. Available at: https://www.who.int/page (Accessed: 1 April 2024).',
        footnote: 'World Health Organization (2024) Title of the Page. Available at: https://www.who.int/page.',
        inText: '(World Health Organization, 2024)',
        explanation: 'المؤلف (السنة) عنوان الصفحة. Available at: الرابط (Accessed: التاريخ)'
      },
      conference: {
        bibliography: 'Zhang, L. and Wang, Y. (2023) "Conference Paper Title", in Proceedings of the Conference Name. City, pp.100-115.',
        footnote: 'Zhang, L. and Wang, Y. (2023) "Conference Paper Title", in Proceedings of the Conference Name, p.102.',
        inText: '(Zhang and Wang, 2023, p.102)',
        explanation: 'المؤلفون (السنة) "عنوان الورقة"، في: عنوان المؤتمر، الصفحات'
      },
      newspaper: {
        bibliography: 'Johnson, K. (2024) "Article Title", The New York Times, 5 April, p.A1.',
        footnote: 'Johnson, K. (2024) "Article Title", The New York Times, 5 April, p.A1.',
        inText: '(Johnson, 2024)',
        explanation: 'المؤلف (السنة) "عنوان المقال"، اسم الجريدة، التاريخ، الصفحة'
      },
      report: {
        bibliography: 'United Nations (2023) Report Title. Report No.123. New York: United Nations.',
        footnote: 'United Nations (2023) Report Title. Report No.123, p.45.',
        inText: '(United Nations, 2023, p.45)',
        explanation: 'الجهة (السنة) عنوان التقرير. رقم التقرير. مكان النشر: الناشر'
      },
      encyclopedia: {
        bibliography: 'Encyclopedia Britannica (2024) Article Title. Available at: https://www.britannica.com/article (Accessed: 1 April 2024).',
        footnote: 'Encyclopedia Britannica (2024) Article Title. Available at: https://www.britannica.com/article.',
        inText: '(Encyclopedia Britannica, 2024)',
        explanation: 'اسم الموسوعة (السنة) عنوان المقالة. Available at: الرابط'
      }
    },
    footnoteFormat: 'Author (Year) Title. City: Publisher, p.XX.',
    bibliographyFormat: 'Author (Year) Title. City: Publisher.',
    inTextFormat: '(Author, Year, p.XX)'
  },
  
  // Vancouver
  {
    id: 'vancouver',
    name: 'Vancouver Style',
    nameAr: 'نمط فانكوفر الطبي',
    description: 'Vancouver style, numbered referencing used in medicine and health sciences',
    descriptionAr: 'نمط فانكوفر، التوثيق بالأرقام مستخدم في الطب والعلوم الصحية',
    officialUrl: 'https://www.nlm.nih.gov',
    disciplines: ['medicine', 'pharmacy', 'veterinary', 'nursing', 'biology'],
    region: ['global'],
    examples: {
      book: {
        bibliography: '1. Smith JA, Johnson MB. Title of the Book: Subtitle Here. New York: Publisher Name; 2023.',
        footnote: '1. Smith JA, Johnson MB. Title of the Book: Subtitle Here. New York: Publisher Name; 2023. p. 45.',
        inText: '(1) أو Smith and Johnson(1)',
        explanation: 'المؤلفون. عنوان الكتاب. مكان النشر: الناشر؛ السنة'
      },
      journal: {
        bibliography: '1. Ahmed SM, Hassan AM. Title of the article. J Name. 2024;15(3):123-145.',
        footnote: '1. Ahmed SM, Hassan AM. Title of the article. J Name. 2024;15(3):125.',
        inText: '(1) أو Ahmed and Hassan(1)',
        explanation: 'المؤلفون. عنوان المقال. اسم المجلة مختصر. السنة؛المجلد(العدد):الصفحات'
      },
      thesis: {
        bibliography: '1. Al-Farsi MA. Title of the thesis [dissertation]. City: University Name; 2023.',
        footnote: '1. Al-Farsi MA. Title of the thesis [dissertation]. City: University Name; 2023. p. 67.',
        inText: '(1)',
        explanation: 'المؤلف. عنوان الرسالة [نوع الرسالة]. المكان: الجامعة؛ السنة'
      },
      website: {
        bibliography: '1. World Health Organization. Title of the page [Internet]. Geneva: WHO; 2024 [cited 2024 Apr 1]. Available from: https://www.who.int/page',
        footnote: '1. World Health Organization. Title of the page [Internet]. Geneva: WHO; 2024 [cited 2024 Apr 1].',
        inText: '(1)',
        explanation: 'المؤلف. عنوان الصفحة [Internet]. المكان: الناشر؛ السنة [تاريخ الاستشهاد]. Available from: الرابط'
      },
      conference: {
        bibliography: '1. Zhang L, Wang Y. Conference paper title. In: Proceedings of the Conference Name; 2023 Jun 10-12; City. p. 100-115.',
        footnote: '1. Zhang L, Wang Y. Conference paper title. In: Proceedings of the Conference Name; 2023; City. p. 102.',
        inText: '(1)',
        explanation: 'المؤلفون. عنوان الورقة. In: عنوان المؤتمر؛ التاريخ؛ المكان. الصفحات'
      },
      newspaper: {
        bibliography: '1. Johnson K. Article title. The New York Times. 2024 Apr 5;Sect. A:1.',
        footnote: '1. Johnson K. Article title. The New York Times. 2024 Apr 5;Sect. A:1.',
        inText: '(1)',
        explanation: 'المؤلف. عنوان المقال. اسم الجريدة. التاريخ؛القسم:الصفحة'
      },
      report: {
        bibliography: '1. United Nations. Report title. Report No. 123. New York: United Nations; 2023.',
        footnote: '1. United Nations. Report title. Report No. 123. New York: United Nations; 2023. p. 45.',
        inText: '(1)',
        explanation: 'الجهة. عنوان التقرير. رقم التقرير. المكان: الناشر؛ السنة'
      },
      encyclopedia: {
        bibliography: '1. Article title. In: Encyclopedia Britannica [Internet]. Chicago: Encyclopedia Britannica; 2024 [cited 2024 Apr 1]. Available from: https://www.britannica.com/article',
        footnote: '1. Article title. In: Encyclopedia Britannica [Internet]. 2024 [cited 2024 Apr 1].',
        inText: '(1)',
        explanation: 'عنوان المقالة. In: اسم الموسوعة [Internet]. المكان: الناشر؛ السنة [تاريخ الاستشهاد]'
      }
    },
    footnoteFormat: '1. Authors. Title. City: Publisher; Year. p. XX.',
    bibliographyFormat: 'Number. Authors. Title. City: Publisher; Year.',
    inTextFormat: '(Number)'
  },
  
  // IEEE
  {
    id: 'ieee',
    name: 'IEEE Style',
    nameAr: 'نمط معهد مهندسي الكهرباء والإلكترونيات',
    description: 'Institute of Electrical and Electronics Engineers style, used in engineering and computer science',
    descriptionAr: 'نمط معهد مهندسي الكهرباء والإلكترونيات، مستخدم في الهندسة وعلوم الحاسب',
    officialUrl: 'https://ieeeauthorcenter.ieee.org',
    disciplines: ['engineering', 'computer-science', 'physics', 'electronics'],
    region: ['global'],
    examples: {
      book: {
        bibliography: '[1] J. A. Smith and M. B. Johnson, Title of the Book: Subtitle Here. New York, NY, USA: Publisher Name, 2023.',
        footnote: '[1] J. A. Smith and M. B. Johnson, Title of the Book: Subtitle Here. New York, NY, USA: Publisher Name, 2023, p. 45.',
        inText: '[1] أو [1, p. 45]',
        explanation: '[رقم] الأحرف الأولى من الاسم. اللقب، عنوان الكتاب بخط مائل. المكان: الناشر، السنة'
      },
      journal: {
        bibliography: '[1] S. M. Ahmed and A. M. Hassan, "Title of the article," J. Name, vol. 15, no. 3, pp. 123-145, Mar. 2024.',
        footnote: '[1] S. M. Ahmed and A. M. Hassan, "Title of the article," J. Name, vol. 15, no. 3, p. 125, Mar. 2024.',
        inText: '[1]',
        explanation: '[رقم] الأحرف الأولى. اللقب، "عنوان المقال"، اسم المجلة مختصر، المجلد، العدد، الصفحات، التاريخ'
      },
      thesis: {
        bibliography: '[1] M. A. Al-Farsi, "Title of the thesis," Ph.D. dissertation, Univ. Name, City, Country, 2023.',
        footnote: '[1] M. A. Al-Farsi, "Title of the thesis," Ph.D. dissertation, Univ. Name, 2023, p. 67.',
        inText: '[1]',
        explanation: '[رقم] الأحرف الأولى. اللقب، "عنوان الرسالة"، نوع الرسالة، الجامعة، السنة'
      },
      website: {
        bibliography: '[1] World Health Organization, "Title of the page." 2024. [Online]. Available: https://www.who.int/page',
        footnote: '[1] World Health Organization, "Title of the page." 2024. [Online]. Available: https://www.who.int/page',
        inText: '[1]',
        explanation: '[رقم] المؤلف، "عنوان الصفحة." السنة. [Online]. Available: الرابط'
      },
      conference: {
        bibliography: '[1] L. Zhang and Y. Wang, "Conference paper title," in Proc. Conf. Name, City, Country, 2023, pp. 100-115.',
        footnote: '[1] L. Zhang and Y. Wang, "Conference paper title," in Proc. Conf. Name, 2023, p. 102.',
        inText: '[1]',
        explanation: '[رقم] المؤلفون، "عنوان الورقة"، in Proc. اسم المؤتمر، المكان، السنة، الصفحات'
      },
      newspaper: {
        bibliography: '[1] K. Johnson, "Article title," The New York Times, New York, NY, p. A1, Apr. 5, 2024.',
        footnote: '[1] K. Johnson, "Article title," The New York Times, p. A1, Apr. 5, 2024.',
        inText: '[1]',
        explanation: '[رقم] المؤلف، "عنوان المقال"، اسم الجريدة، الصفحة، التاريخ'
      },
      report: {
        bibliography: '[1] United Nations, "Report title," Report No. 123, New York, NY, USA, 2023.',
        footnote: '[1] United Nations, "Report title," Report No. 123, 2023, p. 45.',
        inText: '[1]',
        explanation: '[رقم] الجهة، "عنوان التقرير"، رقم التقرير، المكان، السنة'
      },
      encyclopedia: {
        bibliography: '[1] Encyclopedia Britannica, "Article title," 2024. [Online]. Available: https://www.britannica.com/article',
        footnote: '[1] Encyclopedia Britannica, "Article title," 2024. [Online]. Available: https://www.britannica.com/article',
        inText: '[1]',
        explanation: '[رقم] اسم الموسوعة، "عنوان المقالة،" السنة. [Online]. Available: الرابط'
      }
    },
    footnoteFormat: '[1] I. Author, "Title," Journal, vol. X, no. Y, p. Z, Month Year.',
    bibliographyFormat: '[Number] I. Author, "Title," Source, vol. X, pp. Y-Z, Year.',
    inTextFormat: '[Number]'
  },
  
  // OSCOLA
  {
    id: 'oscola',
    name: 'OSCOLA 4th Edition',
    nameAr: 'دليل أكسفورد للاستشهادات القانونية',
    description: 'Oxford University Standard for Citation of Legal Authorities, used in law',
    descriptionAr: 'معيار جامعة أكسفورد للاستشهادات القانونية، مستخدم في القانون',
    officialUrl: 'https://www.law.ox.ac.uk',
    disciplines: ['law', 'legal-studies'],
    region: ['uk', 'commonwealth', 'global'],
    examples: {
      book: {
        bibliography: 'Smith JA, Title of the Book: Subtitle Here (Publisher Name 2023)',
        footnote: '1. JA Smith, Title of the Book: Subtitle Here (Publisher Name 2023) 45.',
        inText: 'Smith (n 1) 45',
        explanation: 'الأحرف الأولى. اللقب، عنوان الكتاب بخط مائل (الناشر السنة) الصفحة'
      },
      journal: {
        bibliography: 'Ahmed SM and Hassan AM, "Title of the Article" (2024) 15 Journal Name 123',
        footnote: '1. SM Ahmed and AM Hassan, "Title of the Article" (2024) 15 Journal Name 125.',
        inText: 'Ahmed and Hassan (n 1) 125',
        explanation: 'الأحرف الأولى. اللقب، "عنوان المقال" (السنة) المجلد اسم المجلة الصفحة'
      },
      thesis: {
        bibliography: 'Al-Farsi MA, "Title of the Thesis" (PhD thesis, University Name 2023)',
        footnote: '1. MA Al-Farsi, "Title of the Thesis" (PhD thesis, University Name 2023) 67.',
        inText: 'Al-Farsi (n 1) 67',
        explanation: 'الأحرف الأولى. اللقب، "عنوان الرسالة" (نوع الرسالة، الجامعة السنة) الصفحة'
      },
      website: {
        bibliography: 'World Health Organization, "Title of the Page" (WHO, 2024) <www.who.int/page>',
        footnote: '1. World Health Organization, "Title of the Page" (WHO, 2024) <www.who.int/page>.',
        inText: 'World Health Organization (n 1)',
        explanation: 'المؤلف، "عنوان الصفحة" (الناشر، السنة) <الرابط>'
      },
      conference: {
        bibliography: 'Zhang L and Wang Y, "Conference Paper Title" in Editor Name (ed), Proceedings Title (Publisher 2023)',
        footnote: '1. L Zhang and Y Wang, "Conference Paper Title" in Editor Name (ed), Proceedings Title (Publisher 2023) 102.',
        inText: 'Zhang and Wang (n 1) 102',
        explanation: 'المؤلفون، "عنوان الورقة" في: المحرر (محرر)، عنوان المؤتمر (الناشر السنة) الصفحة'
      },
      newspaper: {
        bibliography: 'Johnson K, "Article Title" The New York Times (London, 5 April 2024)',
        footnote: '1. K Johnson, "Article Title" The New York Times (London, 5 April 2024) A1.',
        inText: 'Johnson (n 1)',
        explanation: 'المؤلف، "عنوان المقال" اسم الجريدة (المكان، التاريخ) الصفحة'
      },
      report: {
        bibliography: 'United Nations, Report Title (Report No 123, 2023)',
        footnote: '1. United Nations, Report Title (Report No 123, 2023) 45.',
        inText: 'United Nations (n 1) 45',
        explanation: 'الجهة، عنوان التقرير (رقم التقرير، السنة) الصفحة'
      },
      encyclopedia: {
        bibliography: '"Article Title" in Encyclopedia Britannica (2024)',
        footnote: '1. "Article Title" in Encyclopedia Britannica (2024).',
        inText: '(n 1)',
        explanation: '"عنوان المقالة" في: اسم الموسوعة (السنة)'
      }
    },
    footnoteFormat: '1. I Author, Title (Publisher Year) page.',
    bibliographyFormat: 'Author I, Title (Publisher Year)',
    inTextFormat: 'Author (n X) page'
  },
  
  // AMA 11th Edition
  {
    id: 'ama',
    name: 'AMA 11th Edition',
    nameAr: 'الإصدار الحادي عشر من الجمعية الطبية الأمريكية',
    description: 'American Medical Association style, used in medical journals',
    descriptionAr: 'نمط الجمعية الطبية الأمريكية، مستخدم في المجلات الطبية',
    officialUrl: 'https://www.amamanualofstyle.com',
    disciplines: ['medicine', 'pharmacy', 'nursing', 'health-sciences'],
    region: ['usa', 'global'],
    examples: {
      book: {
        bibliography: '1. Smith JA, Johnson MB. Title of the Book: Subtitle Here. New York, NY: Publisher Name; 2023.',
        footnote: '1. Smith JA, Johnson MB. Title of the Book: Subtitle Here. New York, NY: Publisher Name; 2023:45.',
        inText: '(1) أو 1',
        explanation: 'المؤلفون. عنوان الكتاب. المكان: الناشر؛ السنة:الصفحة'
      },
      journal: {
        bibliography: '1. Ahmed SM, Hassan AM. Title of the article. J Name. 2024;15(3):123-145. doi:10.xxxx/xxxx',
        footnote: '1. Ahmed SM, Hassan AM. Title of the article. J Name. 2024;15(3):125.',
        inText: '(1)',
        explanation: 'المؤلفون. عنوان المقال. اسم المجلة. السنة؛المجلد(العدد):الصفحات. doi'
      },
      thesis: {
        bibliography: '1. Al-Farsi MA. Title of the thesis [dissertation]. City, State: University Name; 2023.',
        footnote: '1. Al-Farsi MA. Title of the thesis [dissertation]. City, State: University Name; 2023:67.',
        inText: '(1)',
        explanation: 'المؤلف. عنوان الرسالة [نوع الرسالة]. المكان: الجامعة؛ السنة'
      },
      website: {
        bibliography: '1. World Health Organization. Title of the page. WHO website. Published 2024. Accessed April 1, 2024. https://www.who.int/page',
        footnote: '1. World Health Organization. Title of the page. WHO website. Published 2024.',
        inText: '(1)',
        explanation: 'المؤلف. عنوان الصفحة. اسم الموقع. نُشر السنة. تاريخ الوصول. الرابط'
      },
      conference: {
        bibliography: '1. Zhang L, Wang Y. Title of paper. Presented at: Conference Name; June 10-12, 2023; City, State.',
        footnote: '1. Zhang L, Wang Y. Title of paper. Presented at: Conference Name; June 2023; City, State.',
        inText: '(1)',
        explanation: 'المؤلفون. عنوان الورقة. Presented at: اسم المؤتمر؛ التاريخ؛ المكان'
      },
      newspaper: {
        bibliography: '1. Johnson K. Article title. The New York Times. April 5, 2024:A1.',
        footnote: '1. Johnson K. Article title. The New York Times. April 5, 2024:A1.',
        inText: '(1)',
        explanation: 'المؤلف. عنوان المقال. اسم الجريدة. التاريخ:الصفحة'
      },
      report: {
        bibliography: '1. United Nations. Title of report. Report No. 123. New York, NY: United Nations; 2023.',
        footnote: '1. United Nations. Title of report. Report No. 123. New York, NY: United Nations; 2023:45.',
        inText: '(1)',
        explanation: 'الجهة. عنوان التقرير. رقم التقرير. المكان: الناشر؛ السنة'
      },
      encyclopedia: {
        bibliography: '1. Article title. Encyclopedia Britannica website. 2024. Accessed April 1, 2024. https://www.britannica.com/article',
        footnote: '1. Article title. Encyclopedia Britannica website. 2024. https://www.britannica.com/article',
        inText: '(1)',
        explanation: 'عنوان المقالة. اسم الموسوعة website. السنة. تاريخ الوصول. الرابط'
      }
    },
    footnoteFormat: '1. Authors. Title. City, State: Publisher; Year:page.',
    bibliographyFormat: '1. Authors. Title. City: Publisher; Year.',
    inTextFormat: '(Number)'
  },
  
  // Turabian
  {
    id: 'turabian',
    name: 'Turabian 9th Edition',
    nameAr: 'الإصدار التاسع من تورابيان',
    description: 'Kate Turabian style, simplified Chicago for students',
    descriptionAr: 'نمط كيت تورابيان، نسخة مبسطة من شيكاغو للطلاب',
    officialUrl: 'https://www.chicagomanualofstyle.org',
    disciplines: ['history', 'humanities', 'social-sciences'],
    region: ['usa', 'global'],
    examples: {
      book: {
        bibliography: 'Smith, John A., and Michael B. Johnson. Title of the Book: Subtitle Here. New York: Publisher Name, 2023.',
        footnote: '1. John A. Smith and Michael B. Johnson, Title of the Book: Subtitle Here (New York: Publisher Name, 2023), 45.',
        inText: '(Smith and Johnson 2023, 45)',
        explanation: 'مشابه لنمط شيكاغو مع بعض الاختلافات البسيطة للطلاب'
      },
      journal: {
        bibliography: 'Ahmed, Sarah M., and Ali M. Hassan. "Title of the Article." Journal Name 15, no. 3 (2024): 123-145.',
        footnote: '1. Sarah M. Ahmed and Ali M. Hassan, "Title of the Article," Journal Name 15, no. 3 (2024): 125.',
        inText: '(Ahmed and Hassan 2024, 125)',
        explanation: 'مشابه لنمط شيكاغو'
      },
      thesis: {
        bibliography: 'Al-Farsi, Mohammed A. "Title of the Thesis." Master\'s thesis, University Name, 2023.',
        footnote: '1. Mohammed A. Al-Farsi, "Title of the Thesis" (Master\'s thesis, University Name, 2023), 67.',
        inText: '(Al-Farsi 2023, 67)',
        explanation: 'المؤلف، "عنوان الرسالة"، نوع الرسالة، الجامعة، السنة'
      },
      website: {
        bibliography: 'World Health Organization. "Title of the Page." Accessed April 1, 2024. https://www.who.int/page.',
        footnote: '1. World Health Organization, "Title of the Page," accessed April 1, 2024, https://www.who.int/page.',
        inText: '(World Health Organization 2024)',
        explanation: 'المؤلف، "عنوان الصفحة"، تاريخ الوصول، الرابط'
      },
      conference: {
        bibliography: 'Zhang, Li, and Yu Wang. "Conference Paper Title." Paper presented at Conference Name, City, June 2023.',
        footnote: '1. Li Zhang and Yu Wang, "Conference Paper Title" (paper presented at Conference Name, City, June 2023).',
        inText: '(Zhang and Wang 2023)',
        explanation: 'المؤلفون، "عنوان الورقة"، اسم المؤتمر، المكان، التاريخ'
      },
      newspaper: {
        bibliography: 'Johnson, Karen. "Article Title." The New York Times, April 5, 2024.',
        footnote: '1. Karen Johnson, "Article Title," The New York Times, April 5, 2024.',
        inText: '(Johnson 2024)',
        explanation: 'المؤلف، "عنوان المقال"، اسم الجريدة، التاريخ'
      },
      report: {
        bibliography: 'United Nations. Report Title. New York: United Nations, 2023.',
        footnote: '1. United Nations, Report Title (New York: United Nations, 2023), 45.',
        inText: '(United Nations 2023, 45)',
        explanation: 'الجهة، عنوان التقرير، المكان: الناشر، السنة'
      },
      encyclopedia: {
        bibliography: '"Article Title." In Encyclopedia Britannica. https://www.britannica.com/article.',
        footnote: '1. "Article Title," in Encyclopedia Britannica, https://www.britannica.com/article.',
        inText: '("Article Title")',
        explanation: '"عنوان المقالة"، في: اسم الموسوعة، الرابط'
      }
    },
    footnoteFormat: '1. Author, Title (City: Publisher, Year), page.',
    bibliographyFormat: 'Author. Title. City: Publisher, Year.',
    inTextFormat: '(Author Year, Page)'
  },
  
  // ACS
  {
    id: 'acs',
    name: 'ACS 3rd Edition',
    nameAr: 'الإصدار الثالث من الجمعية الكيميائية الأمريكية',
    description: 'American Chemical Society style, used in chemistry',
    descriptionAr: 'نمط الجمعية الكيميائية الأمريكية، مستخدم في الكيمياء',
    officialUrl: 'https://pubs.acs.org',
    disciplines: ['chemistry', 'chemical-engineering'],
    region: ['global'],
    examples: {
      book: {
        bibliography: '(1) Smith, J. A.; Johnson, M. B. Title of the Book: Subtitle Here; Publisher Name: New York, 2023.',
        footnote: '(1) Smith, J. A.; Johnson, M. B. Title of the Book: Subtitle Here; Publisher Name: New York, 2023; p 45.',
        inText: '(1) أو 1',
        explanation: 'المؤلفون؛ عنوان الكتاب؛ الناشر: المكان، السنة'
      },
      journal: {
        bibliography: '(1) Ahmed, S. M.; Hassan, A. M. Title of the Article. J. Name 2024, 15, 123-145.',
        footnote: '(1) Ahmed, S. M.; Hassan, A. M. Title of the Article. J. Name 2024, 15, 125.',
        inText: '(1)',
        explanation: 'المؤلفون. عنوان المقال. اسم المجلة مختصر السنة، المجلد، الصفحات'
      },
      thesis: {
        bibliography: '(1) Al-Farsi, M. A. Title of the Thesis. Ph.D. Dissertation, University Name, City, 2023.',
        footnote: '(1) Al-Farsi, M. A. Title of the Thesis. Ph.D. Dissertation, University Name, 2023; p 67.',
        inText: '(1)',
        explanation: 'المؤلف. عنوان الرسالة. نوع الرسالة، الجامعة، المكان، السنة'
      },
      website: {
        bibliography: '(1) World Health Organization. Title of the Page. https://www.who.int/page (accessed 2024-04-01).',
        footnote: '(1) World Health Organization. Title of the Page. https://www.who.int/page (accessed 2024-04-01).',
        inText: '(1)',
        explanation: 'المؤلف. عنوان الصفحة. الرابط (تاريخ الوصول)'
      },
      conference: {
        bibliography: '(1) Zhang, L.; Wang, Y. Title of Paper. In Proceedings of Conference Name; Publisher: City, 2023; pp 100-115.',
        footnote: '(1) Zhang, L.; Wang, Y. Title of Paper. In Proceedings of Conference Name; 2023; p 102.',
        inText: '(1)',
        explanation: 'المؤلفون. عنوان الورقة. In: عنوان المؤتمر؛ الناشر: المكان، السنة؛ الصفحات'
      },
      newspaper: {
        bibliography: '(1) Johnson, K. Article Title. The New York Times, April 5, 2024, p A1.',
        footnote: '(1) Johnson, K. Article Title. The New York Times, April 5, 2024, p A1.',
        inText: '(1)',
        explanation: 'المؤلف. عنوان المقال. اسم الجريدة، التاريخ، الصفحة'
      },
      report: {
        bibliography: '(1) United Nations. Title of Report; Report No. 123; United Nations: New York, 2023.',
        footnote: '(1) United Nations. Title of Report; Report No. 123; United Nations: New York, 2023; p 45.',
        inText: '(1)',
        explanation: 'الجهة. عنوان التقرير؛ رقم التقرير؛ الناشر: المكان، السنة'
      },
      encyclopedia: {
        bibliography: '(1) Article Title. In Encyclopedia Britannica; https://www.britannica.com/article (accessed 2024-04-01).',
        footnote: '(1) Article Title. In Encyclopedia Britannica; https://www.britannica.com/article (accessed 2024-04-01).',
        inText: '(1)',
        explanation: 'عنوان المقالة. In: اسم الموسوعة؛ الرابط (تاريخ الوصول)'
      }
    },
    footnoteFormat: '(1) Author, Title (Publisher: City, Year), p XX.',
    bibliographyFormat: '(Number) Author. Title. Journal Year, Volume, Pages.',
    inTextFormat: '(Number)'
  },
  
  // ASA
  {
    id: 'asa',
    name: 'ASA 5th Edition',
    nameAr: 'الإصدار الخامس من الجمعية الأمريكية لعلم الاجتماع',
    description: 'American Sociological Association style, used in sociology',
    descriptionAr: 'نمط الجمعية الأمريكية لعلم الاجتماع، مستخدم في علم الاجتماع',
    officialUrl: 'https://www.asanet.org',
    disciplines: ['sociology', 'social-sciences'],
    region: ['usa', 'global'],
    examples: {
      book: {
        bibliography: 'Smith, John A., and Michael B. Johnson. 2023. Title of the Book: Subtitle Here. New York, NY: Publisher Name.',
        footnote: 'Smith and Johnson 2023:45',
        inText: '(Smith and Johnson 2023:45)',
        explanation: 'المؤلفون. السنة. عنوان الكتاب بخط مائل. المكان: الناشر'
      },
      journal: {
        bibliography: 'Ahmed, Sarah M., and Ali M. Hassan. 2024. "Title of the Article." Journal Name 15(3):123-145.',
        footnote: 'Ahmed and Hassan 2024:125',
        inText: '(Ahmed and Hassan 2024:125)',
        explanation: 'المؤلفون. السنة. "عنوان المقال." اسم المجلة المجلد(العدد):الصفحات'
      },
      thesis: {
        bibliography: 'Al-Farsi, Mohammed A. 2023. "Title of the Thesis." PhD dissertation, University Name.',
        footnote: 'Al-Farsi 2023:67',
        inText: '(Al-Farsi 2023:67)',
        explanation: 'المؤلف. السنة. "عنوان الرسالة." نوع الرسالة، الجامعة'
      },
      website: {
        bibliography: 'World Health Organization. 2024. "Title of the Page." Retrieved April 1, 2024 (https://www.who.int/page).',
        footnote: 'WHO 2024',
        inText: '(World Health Organization 2024)',
        explanation: 'المؤلف. السنة. "عنوان الصفحة." Retrieved التاريخ (الرابط)'
      },
      conference: {
        bibliography: 'Zhang, Li, and Yu Wang. 2023. "Conference Paper Title." Pp. 100-115 in Proceedings of Conference Name. City: Publisher.',
        footnote: 'Zhang and Wang 2023:102',
        inText: '(Zhang and Wang 2023:102)',
        explanation: 'المؤلفون. السنة. "عنوان الورقة." Pp. الصفحات in عنوان المؤتمر. المكان: الناشر'
      },
      newspaper: {
        bibliography: 'Johnson, Karen. 2024. "Article Title." The New York Times, April 5, p. A1.',
        footnote: 'Johnson 2024',
        inText: '(Johnson 2024)',
        explanation: 'المؤلف. السنة. "عنوان المقال." اسم الجريدة، التاريخ، الصفحة'
      },
      report: {
        bibliography: 'United Nations. 2023. Report Title. Report No. 123. New York: United Nations.',
        footnote: 'UN 2023:45',
        inText: '(United Nations 2023:45)',
        explanation: 'الجهة. السنة. عنوان التقرير. رقم التقرير. المكان: الناشر'
      },
      encyclopedia: {
        bibliography: '"Article Title." 2024. Pp. XX in Encyclopedia Britannica. Chicago: Encyclopedia Britannica.',
        footnote: '"Article Title" 2024',
        inText: '("Article Title" 2024)',
        explanation: '"عنوان المقالة." السنة. Pp. الصفحات in اسم الموسوعة. المكان: الناشر'
      }
    },
    footnoteFormat: 'Author Year:Page',
    bibliographyFormat: 'Author. Year. Title. City: Publisher.',
    inTextFormat: '(Author Year:Page)'
  },
  
  // CSE
  {
    id: 'cse',
    name: 'CSE 8th Edition',
    nameAr: 'الإصدار الثامن من مجلس محرري العلوم',
    description: 'Council of Science Editors style, used in biological sciences',
    descriptionAr: 'نمط مجلس محرري العلوم، مستخدم في العلوم البيولوجية',
    officialUrl: 'https://www.scientificstyleandformat.org',
    disciplines: ['biology', 'natural-sciences', 'environmental'],
    region: ['global'],
    examples: {
      book: {
        bibliography: '1. Smith JA, Johnson MB. Title of the book: subtitle here. New York: Publisher Name; 2023. 350 p.',
        footnote: '1. Smith JA, Johnson MB. Title of the book: subtitle here. New York: Publisher Name; 2023. p. 45.',
        inText: '(Smith and Johnson 2023) أو ¹',
        explanation: 'المؤلفون. عنوان الكتاب. المكان: الناشر؛ السنة. عدد الصفحات'
      },
      journal: {
        bibliography: '1. Ahmed SM, Hassan AM. Title of the article. J Name. 2024;15(3):123-145.',
        footnote: '1. Ahmed SM, Hassan AM. Title of the article. J Name. 2024;15(3):125.',
        inText: '(Ahmed and Hassan 2024) أو ¹',
        explanation: 'المؤلفون. عنوان المقال. اسم المجلة. السنة؛المجلد(العدد):الصفحات'
      },
      thesis: {
        bibliography: '1. Al-Farsi MA. Title of the thesis [dissertation]. City (State): University Name; 2023.',
        footnote: '1. Al-Farsi MA. Title of the thesis [dissertation]. City: University Name; 2023. p. 67.',
        inText: '(Al-Farsi 2023) أو ¹',
        explanation: 'المؤلف. عنوان الرسالة [نوع الرسالة]. المكان: الجامعة؛ السنة'
      },
      website: {
        bibliography: '1. World Health Organization. Title of the page [Internet]. Geneva: WHO; 2024 [cited 2024 Apr 1]. Available from: https://www.who.int/page',
        footnote: '1. World Health Organization. Title of the page [Internet]. Geneva: WHO; 2024.',
        inText: '(WHO 2024) أو ¹',
        explanation: 'المؤلف. عنوان الصفحة [Internet]. المكان: الناشر؛ السنة [تاريخ الاستشهاد]. Available from: الرابط'
      },
      conference: {
        bibliography: '1. Zhang L, Wang Y. Title of paper. In: Editor Name, editor. Proceedings of conference name; 2023; City. p. 100-115.',
        footnote: '1. Zhang L, Wang Y. Title of paper. In: Proceedings of conference name; 2023; City. p. 102.',
        inText: '(Zhang and Wang 2023) أو ¹',
        explanation: 'المؤلفون. عنوان الورقة. In: المحرر، محرر. عنوان المؤتمر؛ التاريخ؛ المكان. الصفحات'
      },
      newspaper: {
        bibliography: '1. Johnson K. Article title. The New York Times [Internet]. 2024 Apr 5 [cited 2024 Apr 5];Sect. A:1.',
        footnote: '1. Johnson K. Article title. The New York Times. 2024 Apr 5;Sect. A:1.',
        inText: '(Johnson 2024) أو ¹',
        explanation: 'المؤلف. عنوان المقال. اسم الجريدة [Internet]. التاريخ [تاريخ الاستشهاد]؛القسم:الصفحة'
      },
      report: {
        bibliography: '1. United Nations. Title of report. Report No. 123. New York: United Nations; 2023.',
        footnote: '1. United Nations. Title of report. Report No. 123. New York: United Nations; 2023. p. 45.',
        inText: '(UN 2023) أو ¹',
        explanation: 'الجهة. عنوان التقرير. رقم التقرير. المكان: الناشر؛ السنة'
      },
      encyclopedia: {
        bibliography: '1. Article title. In: Encyclopedia Britannica [Internet]. Chicago: Encyclopedia Britannica; 2024 [cited 2024 Apr 1]. Available from: https://www.britannica.com/article',
        footnote: '1. Article title. In: Encyclopedia Britannica [Internet]. 2024.',
        inText: '(Britannica 2024) أو ¹',
        explanation: 'عنوان المقالة. In: اسم الموسوعة [Internet]. المكان: الناشر؛ السنة [تاريخ الاستشهاد]. Available from: الرابط'
      }
    },
    footnoteFormat: '1. Authors. Title. City: Publisher; Year. p. XX.',
    bibliographyFormat: '1. Authors. Title. Journal. Year;Volume(Issue):Pages.',
    inTextFormat: '(Author Year) or ¹'
  },
  
  // AIP
  {
    id: 'aip',
    name: 'AIP 4th Edition',
    nameAr: 'نمط المعهد الأمريكي للفيزياء',
    description: 'American Institute of Physics style, used in physics',
    descriptionAr: 'نمط المعهد الأمريكي للفيزياء، مستخدم في الفيزياء',
    officialUrl: 'https://publishing.aip.org',
    disciplines: ['physics', 'astronomy'],
    region: ['global'],
    examples: {
      book: {
        bibliography: 'J. A. Smith and M. B. Johnson, Title of the Book: Subtitle Here (Publisher Name, New York, 2023), p. 45.',
        footnote: 'J. A. Smith and M. B. Johnson, Title of the Book (Publisher Name, New York, 2023), p. 45.',
        inText: 'J. A. Smith and M. B. Johnson, Title of the Book (Publisher Name, New York, 2023).',
        explanation: 'الأحرف الأولى. اللقب، عنوان الكتاب (الناشر، المكان، السنة)، الصفحة'
      },
      journal: {
        bibliography: 'S. M. Ahmed and A. M. Hassan, "Title of the article," J. Name 15, 123 (2024).',
        footnote: 'S. M. Ahmed and A. M. Hassan, J. Name 15, 125 (2024).',
        inText: 'S. M. Ahmed and A. M. Hassan, J. Name 15, 125 (2024).',
        explanation: 'الأحرف الأولى. اللقب، "عنوان المقال،" اسم المجلة مختصر المجلد، الصفحة (السنة)'
      },
      thesis: {
        bibliography: 'M. A. Al-Farsi, "Title of the thesis," Ph.D. dissertation, University Name, 2023.',
        footnote: 'M. A. Al-Farsi, Ph.D. dissertation, University Name, 2023.',
        inText: 'M. A. Al-Farsi, Ph.D. dissertation, University Name, 2023.',
        explanation: 'الأحرف الأولى. اللقب، "عنوان الرسالة،" نوع الرسالة، الجامعة، السنة'
      },
      website: {
        bibliography: 'World Health Organization, "Title of the page," https://www.who.int/page (2024).',
        footnote: 'WHO, "Title of the page," https://www.who.int/page (2024).',
        inText: 'WHO, https://www.who.int/page (2024).',
        explanation: 'المؤلف، "عنوان الصفحة،" الرابط (السنة)'
      },
      conference: {
        bibliography: 'L. Zhang and Y. Wang, in Proceedings of Conference Name (Publisher, City, 2023), p. 100.',
        footnote: 'L. Zhang and Y. Wang, in Proceedings of Conference Name (2023), p. 102.',
        inText: 'L. Zhang and Y. Wang, in Proceedings of Conference Name (2023).',
        explanation: 'المؤلفون، in: عنوان المؤتمر (الناشر، المكان، السنة)، الصفحة'
      },
      newspaper: {
        bibliography: 'K. Johnson, The New York Times, 5 April 2024, p. A1.',
        footnote: 'K. Johnson, The New York Times, 5 April 2024, p. A1.',
        inText: 'K. Johnson, The New York Times, 5 April 2024.',
        explanation: 'المؤلف، اسم الجريدة، التاريخ، الصفحة'
      },
      report: {
        bibliography: 'United Nations, Report Title, Report No. 123 (United Nations, New York, 2023).',
        footnote: 'United Nations, Report No. 123 (2023), p. 45.',
        inText: 'United Nations, Report No. 123 (2023).',
        explanation: 'الجهة، عنوان التقرير، رقم التقرير (الناشر، المكان، السنة)'
      },
      encyclopedia: {
        bibliography: '"Article title," in Encyclopedia Britannica (2024), https://www.britannica.com/article.',
        footnote: '"Article title," in Encyclopedia Britannica (2024).',
        inText: '"Article title," in Encyclopedia Britannica (2024).',
        explanation: '"عنوان المقالة،" in: اسم الموسوعة (السنة)، الرابط'
      }
    },
    footnoteFormat: 'I. Author, Title (Publisher, City, Year), p. XX.',
    bibliographyFormat: 'I. Author, "Title," Journal Volume, Page (Year).',
    inTextFormat: 'I. Author, Journal Volume, Page (Year).'
  }
];

// الدول والأنماط الشائعة فيها
export const countriesStyles: Record<string, { name: string; commonStyles: string[]; defaultStyle: string }> = {
  egypt: { name: 'مصر', commonStyles: ['apa', 'harvard', 'vancouver', 'chicago'], defaultStyle: 'apa' },
  saudi: { name: 'السعودية', commonStyles: ['apa', 'harvard', 'chicago'], defaultStyle: 'apa' },
  uae: { name: 'الإمارات', commonStyles: ['apa', 'harvard', 'harvard'], defaultStyle: 'apa' },
  jordan: { name: 'الأردن', commonStyles: ['apa', 'harvard', 'chicago'], defaultStyle: 'apa' },
  kuwait: { name: 'الكويت', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  qatar: { name: 'قطر', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  morocco: { name: 'المغرب', commonStyles: ['apa', 'harvard', 'vancouver'], defaultStyle: 'apa' },
  tunisia: { name: 'تونس', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  algeria: { name: 'الجزائر', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  sudan: { name: 'السودان', commonStyles: ['apa', 'harvard', 'chicago'], defaultStyle: 'apa' },
  iraq: { name: 'العراق', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  syria: { name: 'سوريا', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  lebanon: { name: 'لبنان', commonStyles: ['apa', 'harvard', 'chicago'], defaultStyle: 'apa' },
  libya: { name: 'ليبيا', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  yemen: { name: 'اليمن', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  oman: { name: 'عمان', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  bahrain: { name: 'البحرين', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  uk: { name: 'المملكة المتحدة', commonStyles: ['harvard', 'oscola', 'chicago', 'apa'], defaultStyle: 'harvard' },
  usa: { name: 'الولايات المتحدة', commonStyles: ['apa', 'mla', 'chicago', 'ieee'], defaultStyle: 'apa' },
  canada: { name: 'كندا', commonStyles: ['apa', 'harvard', 'chicago'], defaultStyle: 'apa' },
  australia: { name: 'أستراليا', commonStyles: ['harvard', 'apa'], defaultStyle: 'harvard' },
  germany: { name: 'ألمانيا', commonStyles: ['apa', 'harvard', 'ieee'], defaultStyle: 'apa' },
  france: { name: 'فرنسا', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  japan: { name: 'اليابان', commonStyles: ['apa', 'ieee'], defaultStyle: 'apa' },
  china: { name: 'الصين', commonStyles: ['apa', 'ieee', 'harvard'], defaultStyle: 'apa' },
  india: { name: 'الهند', commonStyles: ['apa', 'harvard', 'ieee'], defaultStyle: 'apa' },
  turkey: { name: 'تركيا', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  iran: { name: 'إيران', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  pakistan: { name: 'باكستان', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  malaysia: { name: 'ماليزيا', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  indonesia: { name: 'إندونيسيا', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  southKorea: { name: 'كوريا الجنوبية', commonStyles: ['apa', 'ieee'], defaultStyle: 'apa' },
  brazil: { name: 'البرازيل', commonStyles: ['apa', 'harvard', 'vancouver'], defaultStyle: 'apa' },
  southAfrica: { name: 'جنوب أفريقيا', commonStyles: ['harvard', 'apa'], defaultStyle: 'harvard' },
  nigeria: { name: 'نيجيريا', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
  kenya: { name: 'كينيا', commonStyles: ['apa', 'harvard'], defaultStyle: 'apa' },
};

// دالة للحصول على نمط التوثيق الافتراضي حسب التخصص
export function getDefaultStyleByDiscipline(disciplineId: string): string {
  const discipline = disciplines.find(d => d.id === disciplineId);
  return discipline?.defaultStyle || 'apa';
}

// دالة للحصول على الأنماط الموصى بها حسب التخصص
export function getRecommendedStyles(disciplineId: string): string[] {
  const discipline = disciplines.find(d => d.id === disciplineId);
  return discipline?.recommendedStyles || ['apa'];
}

// دالة للحصول على نمط التوثيق حسب الدولة
export function getDefaultStyleByCountry(countryId: string): string {
  return countriesStyles[countryId]?.defaultStyle || 'apa';
}
