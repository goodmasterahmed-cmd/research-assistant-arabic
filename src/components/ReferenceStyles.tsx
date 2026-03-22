'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { 
  Quote, BookOpen, FileText, Globe, Users, Newspaper, 
  Presentation, Database, Copy, Check, ExternalLink, Info
} from 'lucide-react';

// أنواع المصادر
const sourceTypeIcons: Record<string, React.ReactNode> = {
  book: <BookOpen className="h-4 w-4" />,
  journal: <FileText className="h-4 w-4" />,
  thesis: <Users className="h-4 w-4" />,
  website: <Globe className="h-4 w-4" />,
  conference: <Presentation className="h-4 w-4" />,
  newspaper: <Newspaper className="h-4 w-4" />,
  report: <Database className="h-4 w-4" />,
  encyclopedia: <BookOpen className="h-4 w-4" />,
};

const sourceTypeNames: Record<string, string> = {
  book: 'الكتب',
  journal: 'المقالات العلمية',
  thesis: 'الرسائل الجامعية',
  website: 'المواقع الإلكترونية',
  conference: 'أوراق المؤتمرات',
  newspaper: 'الصحف والمجلات',
  report: 'التقارير',
  encyclopedia: 'الموسوعات',
};

// أنماط التوثيق مع أمثلة كاملة
const citationStylesData = [
  {
    id: 'apa',
    name: 'APA 7th Edition',
    nameAr: 'الإصدار السابع من APA',
    description: 'نمط الجمعية الأمريكية لعلم النفس - الأكثر استخداماً في العلوم الاجتماعية والتربوية',
    officialUrl: 'https://apastyle.apa.org',
    examples: {
      book: {
        bibliography: 'Smith, J. A., & Johnson, M. B. (2023). Title of the book: Subtitle here. Publisher Name.',
        footnote: 'Smith, J. A., & Johnson, M. B., Title of the Book (Publisher Name, 2023), p. 45.',
        inText: '(Smith & Johnson, 2023, p. 45)',
        explanation: 'اللقب أولاً، الحرف الأول من الاسم، السنة بين قوسين، عنوان الكتاب بخط مائل، الناشر'
      },
      journal: {
        bibliography: 'Ahmed, S. M., & Hassan, A. M. (2024). Title of the article. Journal Name, 15(3), 123-145.',
        footnote: 'Ahmed, S. M., & Hassan, A. M. (2024). Title of the article. Journal Name, 15(3), 125.',
        inText: '(Ahmed & Hassan, 2024)',
        explanation: 'المؤلفون، (السنة)، عنوان المقال، اسم المجلة بخط مائل، المجلد(العدد)، الصفحات'
      },
      thesis: {
        bibliography: 'Al-Farsi, M. A. (2023). Title of the thesis [Doctoral dissertation, University Name].',
        footnote: 'Al-Farsi, M. A. (2023). Title of the thesis [Doctoral dissertation], p. 67.',
        inText: '(Al-Farsi, 2023)',
        explanation: 'المؤلف، (السنة)، عنوان الرسالة بخط مائل، [نوع الرسالة، الجامعة]'
      },
      website: {
        bibliography: 'World Health Organization. (2024, March 15). Title of the page. https://www.who.int/page',
        footnote: 'World Health Organization (2024, March 15). Title of the page.',
        inText: '(World Health Organization, 2024)',
        explanation: 'المؤلف أو الجهة، (التاريخ)، عنوان الصفحة بخط مائل، الرابط'
      },
      conference: {
        bibliography: 'Zhang, L., & Wang, Y. (2023, June). Conference paper title. In Proceedings of the Conference (pp. 100-115).',
        footnote: 'Zhang, L., & Wang, Y. (2023, June). Conference paper title, p. 102.',
        inText: '(Zhang & Wang, 2023)',
        explanation: 'المؤلفون، (التاريخ)، عنوان الورقة، في: عنوان المؤتمر، الصفحات'
      },
      newspaper: {
        bibliography: 'Johnson, K. (2024, April 5). Article title. The New York Times, p. A1.',
        footnote: 'Johnson, K. (2024, April 5). Article title. The New York Times, A1.',
        inText: '(Johnson, 2024)',
        explanation: 'المؤلف، (التاريخ)، عنوان المقال، اسم الجريدة، الصفحة'
      },
      report: {
        bibliography: 'United Nations. (2023). Report title (Report No. 123). https://www.un.org/report',
        footnote: 'United Nations (2023). Report title (Report No. 123), p. 45.',
        inText: '(United Nations, 2023)',
        explanation: 'الجهة، (السنة)، عنوان التقرير، رقم التقرير، الرابط'
      },
      encyclopedia: {
        bibliography: 'Encyclopedia Britannica. (2024). Article title. In Encyclopedia Britannica. https://www.britannica.com/article',
        footnote: 'Encyclopedia Britannica (2024). Article title. In Encyclopedia Britannica.',
        inText: '(Encyclopedia Britannica, 2024)',
        explanation: 'اسم الموسوعة، (السنة)، عنوان المقالة، في: اسم الموسوعة، الرابط'
      }
    }
  },
  {
    id: 'mla',
    name: 'MLA 9th Edition',
    nameAr: 'الإصدار التاسع من MLA',
    description: 'نمط جمعية اللغات الحديثة - مستخدم في العلوم الإنسانية والأدب',
    officialUrl: 'https://style.mla.org',
    examples: {
      book: {
        bibliography: 'Smith, John A. Title of the Book: Subtitle Here. Publisher Name, 2023.',
        footnote: 'Smith, John A. Title of the Book. Publisher Name, 2023, p. 45.',
        inText: '(Smith 45)',
        explanation: 'الاسم أولاً ثم اللقب، عنوان الكتاب بخط مائل، الناشر، السنة'
      },
      journal: {
        bibliography: 'Ahmed, Sarah M., and Ali M. Hassan. "Title of the Article." Journal Name, vol. 15, no. 3, 2024, pp. 123-45.',
        footnote: 'Ahmed, Sarah M., and Ali M. Hassan. "Title of the Article." Journal Name, vol. 15, no. 3, 2024, p. 125.',
        inText: '(Ahmed and Hassan 125)',
        explanation: 'المؤلفون، "عنوان المقال"، اسم المجلة، المجلد، العدد، السنة، الصفحات'
      },
      thesis: {
        bibliography: 'Al-Farsi, Mohammed A. "Title of the Thesis." PhD dissertation, University Name, 2023.',
        footnote: 'Al-Farsi, Mohammed A. "Title of the Thesis." PhD dissertation, 2023, p. 67.',
        inText: '(Al-Farsi 67)',
        explanation: 'المؤلف، "عنوان الرسالة"، نوع الرسالة، الجامعة، السنة'
      },
      website: {
        bibliography: 'World Health Organization. "Title of the Page." WHO, 15 Mar. 2024, www.who.int/page.',
        footnote: 'World Health Organization. "Title of the Page." WHO, 15 Mar. 2024.',
        inText: '(World Health Organization)',
        explanation: 'المؤلف، "عنوان الصفحة"، اسم الموقع، التاريخ، الرابط'
      },
      conference: {
        bibliography: 'Zhang, Li, and Yu Wang. "Conference Paper Title." Proceedings of the Conference, 2023, pp. 100-15.',
        footnote: 'Zhang, Li, and Yu Wang. "Conference Paper Title." Proceedings, 2023, p. 102.',
        inText: '(Zhang and Wang 102)',
        explanation: 'المؤلفون، "عنوان الورقة"، عنوان المؤتمر، السنة، الصفحات'
      },
      newspaper: {
        bibliography: 'Johnson, Karen. "Article Title." The New York Times, 5 Apr. 2024, p. A1.',
        footnote: 'Johnson, Karen. "Article Title." The New York Times, 5 Apr. 2024, A1.',
        inText: '(Johnson A1)',
        explanation: 'المؤلف، "عنوان المقال"، اسم الجريدة، التاريخ، الصفحة'
      },
      report: {
        bibliography: 'United Nations. Report Title. Report No. 123, 2023.',
        footnote: 'United Nations. Report Title. Report No. 123, 2023, p. 45.',
        inText: '(United Nations 45)',
        explanation: 'الجهة، عنوان التقرير، رقم التقرير، السنة'
      },
      encyclopedia: {
        bibliography: '"Article Title." Encyclopedia Britannica, 2024, www.britannica.com/article.',
        footnote: '"Article Title." Encyclopedia Britannica, 2024.',
        inText: '("Article Title")',
        explanation: '"عنوان المقالة"، اسم الموسوعة، السنة، الرابط'
      }
    }
  },
  {
    id: 'chicago',
    name: 'Chicago 17th Edition',
    nameAr: 'الإصدار السابع عشر من Chicago',
    description: 'دليل أسلوب شيكاغو - مستخدم في التاريخ والعلوم الإنسانية',
    officialUrl: 'https://www.chicagomanualofstyle.org',
    examples: {
      book: {
        bibliography: 'Smith, John A., and Michael B. Johnson. Title of the Book: Subtitle Here. New York: Publisher Name, 2023.',
        footnote: '1. John A. Smith and Michael B. Johnson, Title of the Book (New York: Publisher Name, 2023), 45.',
        inText: '(Smith and Johnson 2023, 45)',
        explanation: 'المؤلفون، عنوان الكتاب بخط مائل، (مكان النشر: الناشر، السنة)'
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
    }
  },
  {
    id: 'harvard',
    name: 'Harvard Referencing',
    nameAr: 'نمط هارفارد للتوثيق',
    description: 'نمط هارفارد - نظام المؤلف-التاريخ مستخدم في تخصصات متعددة',
    officialUrl: 'https://library.harvard.edu',
    examples: {
      book: {
        bibliography: 'Smith, J.A. and Johnson, M.B. (2023) Title of the Book: Subtitle Here. New York: Publisher Name.',
        footnote: 'Smith, J.A. and Johnson, M.B. (2023) Title of the Book. New York: Publisher Name, p.45.',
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
        bibliography: 'Zhang, L. and Wang, Y. (2023) "Conference Paper Title", in Proceedings of the Conference Name, pp.100-115.',
        footnote: 'Zhang, L. and Wang, Y. (2023) "Conference Paper Title", in Proceedings, p.102.',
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
    }
  },
  {
    id: 'ieee',
    name: 'IEEE Style',
    nameAr: 'نمط IEEE للهندسة',
    description: 'نمط معهد مهندسي الكهرباء والإلكترونيات - مستخدم في الهندسة وعلوم الحاسب',
    officialUrl: 'https://ieeeauthorcenter.ieee.org',
    examples: {
      book: {
        bibliography: '[1] J. A. Smith and M. B. Johnson, Title of the Book. New York: Publisher, 2023.',
        footnote: '[1] J. A. Smith and M. B. Johnson, Title of the Book. New York: Publisher, 2023, p. 45.',
        inText: '[1]',
        explanation: '[رقم] الأحرف الأولى. اللقب، عنوان الكتاب بخط مائل. المكان: الناشر، السنة'
      },
      journal: {
        bibliography: '[1] S. M. Ahmed and A. M. Hassan, "Title of the article," J. Name, vol. 15, no. 3, pp. 123-145, Mar. 2024.',
        footnote: '[1] S. M. Ahmed and A. M. Hassan, "Title of the article," J. Name, vol. 15, no. 3, p. 125, Mar. 2024.',
        inText: '[1]',
        explanation: '[رقم] الأحرف الأولى. اللقب، "عنوان المقال"، اسم المجلة مختصر، المجلد، العدد، الصفحات، التاريخ'
      },
      thesis: {
        bibliography: '[1] M. A. Al-Farsi, "Title of the thesis," Ph.D. dissertation, Univ. Name, City, 2023.',
        footnote: '[1] M. A. Al-Farsi, "Title of the thesis," Ph.D. dissertation, 2023, p. 67.',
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
        bibliography: '[1] L. Zhang and Y. Wang, "Conference paper title," in Proc. Conf. Name, City, 2023, pp. 100-115.',
        footnote: '[1] L. Zhang and Y. Wang, "Conference paper title," in Proc. Conf. Name, 2023, p. 102.',
        inText: '[1]',
        explanation: '[رقم] المؤلفون، "عنوان الورقة"، in Proc. اسم المؤتمر، المكان، السنة، الصفحات'
      },
      newspaper: {
        bibliography: '[1] K. Johnson, "Article title," The New York Times, New York, p. A1, Apr. 5, 2024.',
        footnote: '[1] K. Johnson, "Article title," The New York Times, p. A1, Apr. 5, 2024.',
        inText: '[1]',
        explanation: '[رقم] المؤلف، "عنوان المقال"، اسم الجريدة، الصفحة، التاريخ'
      },
      report: {
        bibliography: '[1] United Nations, "Report title," Report No. 123, New York, 2023.',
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
    }
  },
  {
    id: 'vancouver',
    name: 'Vancouver Style',
    nameAr: 'نمط فانكوفر الطبي',
    description: 'نمط فانكوفر - التوثيق بالأرقام مستخدم في الطب والعلوم الصحية',
    officialUrl: 'https://www.nlm.nih.gov',
    examples: {
      book: {
        bibliography: '1. Smith JA, Johnson MB. Title of the Book: Subtitle Here. New York: Publisher Name; 2023.',
        footnote: '1. Smith JA, Johnson MB. Title of the Book. New York: Publisher Name; 2023. p. 45.',
        inText: '(1)',
        explanation: 'المؤلفون. عنوان الكتاب. مكان النشر: الناشر؛ السنة'
      },
      journal: {
        bibliography: '1. Ahmed SM, Hassan AM. Title of the article. J Name. 2024;15(3):123-145.',
        footnote: '1. Ahmed SM, Hassan AM. Title of the article. J Name. 2024;15(3):125.',
        inText: '(1)',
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
        footnote: '1. World Health Organization. Title of the page [Internet]. 2024 [cited 2024 Apr 1].',
        inText: '(1)',
        explanation: 'المؤلف. عنوان الصفحة [Internet]. المكان: الناشر؛ السنة [تاريخ الاستشهاد]'
      },
      conference: {
        bibliography: '1. Zhang L, Wang Y. Conference paper title. In: Proceedings of the Conference; 2023 Jun 10-12; City. p. 100-115.',
        footnote: '1. Zhang L, Wang Y. Conference paper title. In: Proceedings; 2023; City. p. 102.',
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
        bibliography: '1. Article title. In: Encyclopedia Britannica [Internet]. Chicago: Encyclopedia Britannica; 2024 [cited 2024 Apr 1].',
        footnote: '1. Article title. In: Encyclopedia Britannica [Internet]. 2024 [cited 2024 Apr 1].',
        inText: '(1)',
        explanation: 'عنوان المقالة. In: اسم الموسوعة [Internet]. المكان: الناشر؛ السنة'
      }
    }
  }
];

export default function ReferenceStyles() {
  const [selectedStyle, setSelectedStyle] = useState('apa');
  const [copied, setCopied] = useState<string | null>(null);

  const currentStyle = citationStylesData.find(s => s.id === selectedStyle) || citationStylesData[0];

  const copyToClipboard = (text: string, id: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const openUrl = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank');
    }
  };

  return (
    <div id="reference-styles" className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Quote className="h-5 w-5 text-purple-600" />
            أنماط التوثيق والمراجع
          </CardTitle>
          <CardDescription>
            أدلة شاملة لأنماط التوثيق الأكاديمي العالمية مع أمثلة عملية تفصيلية
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* اختيار نمط التوثيق */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <label className="text-sm font-medium">اختر نمط التوثيق:</label>
            <Select value={selectedStyle} onValueChange={setSelectedStyle}>
              <SelectTrigger className="w-full md:w-80">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {citationStylesData.map((style) => (
                  <SelectItem key={style.id} value={style.id}>
                    {style.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={() => openUrl(currentStyle.officialUrl)}>
              <ExternalLink className="h-4 w-4 ml-2" />
              الدليل الرسمي
            </Button>
          </div>

          {/* معلومات النمط */}
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h3 className="font-bold text-lg text-purple-700">{currentStyle.name}</h3>
            <p className="text-sm text-purple-600 mt-1">{currentStyle.description}</p>
          </div>

          {/* أمثلة التوثيق - Accordion */}
          <div className="space-y-2">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-purple-600" />
              أمثلة التوثيق
            </h3>

            <Accordion type="single" collapsible className="w-full" defaultValue="book">
              {Object.entries(currentStyle.examples).map(([type, example]) => (
                <AccordionItem key={type} value={type}>
                  <AccordionTrigger className="hover:bg-purple-50 px-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      {sourceTypeIcons[type]}
                      <span>{sourceTypeNames[type]}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4">
                    <div className="space-y-4 pt-2">
                      {/* الشرح */}
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-2 text-blue-700 font-medium mb-1">
                          <Info className="h-4 w-4" />
                          قاعدة التوثيق
                        </div>
                        <p className="text-sm text-blue-600">{example.explanation}</p>
                      </div>

                      {/* قائمة المراجع */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm text-green-700">في قائمة المراجع:</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(example.bibliography, `${type}-bib`)}
                          >
                            {copied === `${type}-bib` ? (
                              <><Check className="h-4 w-4 text-green-600" /> تم النسخ</>
                            ) : (
                              <><Copy className="h-4 w-4" /> نسخ</>
                            )}
                          </Button>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg border border-green-200 text-sm font-mono" dir="ltr">
                          {example.bibliography}
                        </div>
                      </div>

                      {/* الحاشية */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm text-amber-700">في الحاشية:</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(example.footnote, `${type}-fn`)}
                          >
                            {copied === `${type}-fn` ? (
                              <><Check className="h-4 w-4 text-green-600" /> تم النسخ</>
                            ) : (
                              <><Copy className="h-4 w-4" /> نسخ</>
                            )}
                          </Button>
                        </div>
                        <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-sm font-mono" dir="ltr">
                          {example.footnote}
                        </div>
                      </div>

                      {/* الاستشهاد في المتن */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm text-purple-700">الاستشهاد في المتن:</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(example.inText, `${type}-intext`)}
                          >
                            {copied === `${type}-intext` ? (
                              <><Check className="h-4 w-4 text-green-600" /> تم النسخ</>
                            ) : (
                              <><Copy className="h-4 w-4" /> نسخ</>
                            )}
                          </Button>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-lg border border-purple-200 text-sm font-mono" dir="ltr">
                          {example.inText}
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* تنبيه مهم */}
          <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-amber-700">تنبيه مهم</h4>
                <p className="text-sm text-amber-600 mt-1">
                  يُنصح دائماً بالرجوع إلى الدليل الرسمي للنمط المطلوب والتعليمات الخاصة بجامعتك.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
