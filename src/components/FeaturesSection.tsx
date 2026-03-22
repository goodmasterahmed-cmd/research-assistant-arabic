'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Lightbulb,
  SpellCheck,
  FileCheck,
  Languages,
  FolderOpen,
  GraduationCap,
  MapPin,
  ClipboardList,
  BarChart3,
  Image as ImageIcon,
  Presentation,
  Table,
} from 'lucide-react';

const features = [
  {
    id: 'search',
    title: 'البحث في المكتبات العالمية',
    description: 'ابحث في Google Scholar و PubMed و arXiv والمكتبات الرقمية العالمية',
    icon: <Search className="h-6 w-6" />,
    color: 'bg-teal-500/10 text-teal-600',
    badge: 'الأكثر استخداماً',
  },
  {
    id: 'suggest',
    title: 'اقتراح عناوين البحث',
    description: 'احصل على اقتراحات ذكية لعناوين بحثية ونقاط رئيسية باستخدام AI',
    icon: <Lightbulb className="h-6 w-6" />,
    color: 'bg-amber-500/10 text-amber-600',
    badge: null,
  },
  {
    id: 'research-plan',
    title: 'اقتراح خطة البحث',
    description: 'إنشاء خطة بحث متكاملة: عنوان، مشكلة، أهداف، منهجية، وجدول زمني',
    icon: <ClipboardList className="h-6 w-6" />,
    color: 'bg-indigo-500/10 text-indigo-600',
    badge: 'جديد',
  },
  {
    id: 'presentation',
    title: 'إنشاء العروض التقديمية',
    description: 'إنشاء عرض تقديمي احترافي بأحدث المعايير العالمية للرسائل والبحوث',
    icon: <Presentation className="h-6 w-6" />,
    color: 'bg-purple-500/10 text-purple-600',
    badge: 'جديد',
  },
  {
    id: 'charts-tables',
    title: 'الرسومات البيانية والجداول',
    description: 'إنشاء رسومات بيانية وجداول احترافية من المحتوى العلمي',
    icon: <Table className="h-6 w-6" />,
    color: 'bg-emerald-500/10 text-emerald-600',
    badge: 'جديد',
  },
  {
    id: 'analysis',
    title: 'تحليل نتائج البحث',
    description: 'تحليل علمي متكامل للنتائج مع تفسيرات ومقارنات وتوصيات',
    icon: <BarChart3 className="h-6 w-6" />,
    color: 'bg-emerald-500/10 text-emerald-600',
    badge: 'جديد',
  },
  {
    id: 'images',
    title: 'صور موثقة للبحث',
    description: 'اقتراح صور مجانية من مصادر موثوقة مع تراخيص واضحة للاستخدام الأكاديمي',
    icon: <ImageIcon className="h-6 w-6" />,
    color: 'bg-pink-500/10 text-pink-600',
    badge: 'جديد',
  },
  {
    id: 'grammar',
    title: 'التدقيق اللغوي',
    description: 'تصحيح نحوي وإملائي وتحسين الأسلوب الأكاديمي لنصوصك',
    icon: <SpellCheck className="h-6 w-6" />,
    color: 'bg-green-500/10 text-green-600',
    badge: null,
  },
  {
    id: 'plagiarism',
    title: 'قياس نسبة الاقتباس',
    description: 'حساب نسبة التشابه وتحديد الأجزاء المتشابهة مع اقتراح إعادة الصياغة',
    icon: <FileCheck className="h-6 w-6" />,
    color: 'bg-rose-500/10 text-rose-600',
    badge: null,
  },
  {
    id: 'translate',
    title: 'الترجمة الأكاديمية',
    description: 'ترجمة أكاديمية متقنة مع الحفاظ على المصطلحات العلمية',
    icon: <Languages className="h-6 w-6" />,
    color: 'bg-violet-500/10 text-violet-600',
    badge: null,
  },
  {
    id: 'resources',
    title: 'دليل الموارد المجانية',
    description: 'قائمة شاملة بالمواقع المجانية للمراجع وصفحات فيسبوك أكاديمية',
    icon: <FolderOpen className="h-6 w-6" />,
    color: 'bg-orange-500/10 text-orange-600',
    badge: null,
  },
  {
    id: 'universities',
    title: 'دليل الجامعات والمعاهد',
    description: 'قاعدة بيانات للجامعات العالمية مع فلترة حسب التخصص والبلد',
    icon: <GraduationCap className="h-6 w-6" />,
    color: 'bg-cyan-500/10 text-cyan-600',
    badge: null,
  },
  {
    id: 'libraries',
    title: 'المكتبات القريبة',
    description: 'اعثر على المكتبات والمراكز البحثية القريبة من موقعك',
    icon: <MapPin className="h-6 w-6" />,
    color: 'bg-pink-500/10 text-pink-600',
    badge: null,
  },
];

export default function FeaturesSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="features" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">الميزات الرئيسية</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            مجموعة شاملة من الأدوات المصممة خصيصاً لمساعدة الباحثين في جميع مراحل البحث العلمي
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <Card
              key={feature.id}
              className="feature-card cursor-pointer border hover:border-primary/30"
              onClick={() => scrollToSection(feature.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between mb-2">
                  <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center`}>
                    {feature.icon}
                  </div>
                  {feature.badge && (
                    <Badge variant={feature.badge === 'جديد' ? 'default' : 'secondary'} className="text-xs">
                      {feature.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-sm">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-xs">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
