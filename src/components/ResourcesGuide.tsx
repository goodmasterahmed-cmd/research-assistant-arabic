'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  FolderOpen,
  ExternalLink,
  Search,
  BookOpen,
  FileText,
  Database,
  Globe,
  Facebook,
  GraduationCap,
  Library,
  FileSearch,
  Newspaper,
  Microscope,
  Cpu,
  Landmark,
  BookMarked,
  PenTool,
  Users,
  Globe2,
  HeartPulse,
  Check,
  Star,
} from 'lucide-react';

const resourceCategories = [
  { id: 'all', name: 'الكل' },
  { id: 'journals', name: 'المجلات العلمية' },
  { id: 'databases', name: 'قواعد البيانات' },
  { id: 'books', name: 'الكتب والمراجع' },
  { id: 'theses', name: 'الرسائل والأطروحات' },
  { id: 'arabic', name: 'موارد عربية' },
  { id: 'tools', name: 'أدوات الباحث' },
];

const resources = [
  // قواعد البيانات العالمية
  {
    id: 1,
    name: 'Google Scholar',
    description: 'محرك بحث أكاديمي شامل للأوراق العلمية والكتب والرسائل الجامعية من جميع التخصصات',
    url: 'https://scholar.google.com',
    category: 'databases',
    type: 'database',
    icon: Database,
    isFree: true,
    rating: 5,
  },
  {
    id: 2,
    name: 'PubMed',
    description: 'قاعدة بيانات ضخمة للعلوم الطبية والحيوية والأبحاث الصحية - أكثر من 35 مليون بحث',
    url: 'https://pubmed.ncbi.nlm.nih.gov',
    category: 'databases',
    type: 'database',
    icon: HeartPulse,
    isFree: true,
    rating: 5,
  },
  {
    id: 3,
    name: 'arXiv',
    description: 'أرشيف مفتوح الوصول للأبحاث في الفيزياء والرياضيات وعلوم الحاسب والذكاء الاصطناعي',
    url: 'https://arxiv.org',
    category: 'databases',
    type: 'database',
    icon: Microscope,
    isFree: true,
    rating: 5,
  },
  {
    id: 4,
    name: 'DOAJ',
    description: 'دليل المجلات العلمية المفتوحة الوصول - أكثر من 20,000 مجلة معتمدة',
    url: 'https://doaj.org',
    category: 'journals',
    type: 'journal',
    icon: Globe,
    isFree: true,
    rating: 5,
  },
  {
    id: 5,
    name: 'DOAB - كتب مفتوحة الوصول',
    description: 'دليل عالمي للكتب الأكاديمية مفتوحة الوصول - أكثر من 70,000 كتاب',
    url: 'https://doabooks.org',
    category: 'books',
    type: 'book',
    icon: BookOpen,
    isFree: true,
    rating: 4,
  },
  {
    id: 6,
    name: 'ERIC',
    description: 'مركز معلومات التعليم - قاعدة بيانات شاملة لأبحاث التربية والتعليم',
    url: 'https://eric.ed.gov',
    category: 'databases',
    type: 'database',
    icon: GraduationCap,
    isFree: true,
    rating: 5,
  },
  {
    id: 7,
    name: 'JSTOR',
    description: 'مكتبة رقمية ضخمة للكتب والمجلات الأكاديمية - وصول مجاني محدود',
    url: 'https://www.jstor.org',
    category: 'databases',
    type: 'database',
    icon: Library,
    isFree: false,
    rating: 4,
  },
  {
    id: 8,
    name: 'ResearchGate',
    description: 'شبكة اجتماعية للباحثين لمشاركة الأبحاث وطلب النصوص الكاملة من المؤلفين',
    url: 'https://www.researchgate.net',
    category: 'databases',
    type: 'database',
    icon: Users,
    isFree: true,
    rating: 4,
  },
  {
    id: 9,
    name: 'Academia.edu',
    description: 'منصة لمشاركة الأوراق الأكاديمية والوصول لملايين الأبحاث',
    url: 'https://www.academia.edu',
    category: 'databases',
    type: 'database',
    icon: Globe2,
    isFree: true,
    rating: 4,
  },
  {
    id: 10,
    name: 'Semantic Scholar',
    description: 'محرك بحث أكاديمي مدعوم بالذكاء الاصطناعي من معهد ألن للذكاء الاصطناعي',
    url: 'https://www.semanticscholar.org',
    category: 'databases',
    type: 'database',
    icon: Cpu,
    isFree: true,
    rating: 5,
  },
  {
    id: 11,
    name: 'CORE',
    description: 'أكبر مجموعة أبحاث مفتوحة الوصول في العالم - أكثر من 250 مليون بحث',
    url: 'https://core.ac.uk',
    category: 'databases',
    type: 'database',
    icon: Database,
    isFree: true,
    rating: 5,
  },
  {
    id: 12,
    name: 'BASE',
    description: 'محرك بحث أكاديمي ألماني شامل - أكثر من 400 مليون مستند',
    url: 'https://www.base-search.net',
    category: 'databases',
    type: 'database',
    icon: FileSearch,
    isFree: true,
    rating: 4,
  },
  {
    id: 13,
    name: 'OpenAlex',
    description: 'قاعدة بيانات مفتوحة المصدر للأبحاث العلمية والمؤلفين والمؤسسات',
    url: 'https://openalex.org',
    category: 'databases',
    type: 'database',
    icon: Database,
    isFree: true,
    rating: 4,
  },
  {
    id: 14,
    name: 'OATD - الرسائل العلمية',
    description: 'مجموعة مفتوحة الوصول للرسائل العلمية والأطروحات من جميع التخصصات',
    url: 'https://oatd.org',
    category: 'theses',
    type: 'thesis',
    icon: FileText,
    isFree: true,
    rating: 4,
  },
  // الموارد العربية
  {
    id: 15,
    name: 'مكتبة الملك فهد الوطنية',
    description: 'مكتبة رقمية سعودية تضم آلاف الكتب والرسائل العلمية العربية',
    url: 'https://www.kfnl.gov.sa',
    category: 'arabic',
    type: 'library',
    icon: Library,
    isFree: true,
    rating: 4,
  },
  {
    id: 16,
    name: 'مكتبة الإسكندرية الرقمية',
    description: 'مكتبة رقمية عالمية تضم ملايين الكتب والمخطوطات والأبحاث',
    url: 'https://www.bibalex.org',
    category: 'arabic',
    type: 'library',
    icon: Library,
    isFree: true,
    rating: 5,
  },
  {
    id: 17,
    name: 'مكتبة قطر الوطنية',
    description: 'مكتبة رقمية حديثة تضم ملايين الموارد العربية والأجنبية',
    url: 'https://www.qnl.qa',
    category: 'arabic',
    type: 'library',
    icon: Library,
    isFree: true,
    rating: 5,
  },
  {
    id: 18,
    name: 'ويكيبيديا العربية',
    description: 'الموسوعة الحرة العربية - مصدر معلومات شامل باللغة العربية',
    url: 'https://ar.wikipedia.org',
    category: 'arabic',
    type: 'encyclopedia',
    icon: BookMarked,
    isFree: true,
    rating: 4,
  },
  {
    id: 19,
    name: 'المكتبة الوقفية',
    description: 'مكتبة إسلامية شاملة تضم آلاف الكتب في العلوم الشرعية واللغة العربية',
    url: 'https://www.waqfeya.com',
    category: 'arabic',
    type: 'book',
    icon: BookOpen,
    isFree: true,
    rating: 4,
  },
  {
    id: 20,
    name: 'شبكة الألوكة',
    description: 'شبكة علمية ثقافية شاملة تضم آلاف المقالات والكتب العربية',
    url: 'https://www.alukah.net',
    category: 'arabic',
    type: 'network',
    icon: Globe,
    isFree: true,
    rating: 4,
  },
  {
    id: 21,
    name: 'منصة مجلات ASJP',
    description: 'منصة جزائرية تجمع مئات المجلات العلمية المحكمة العربية',
    url: 'https://www.asjp.cerist.dz',
    category: 'arabic',
    type: 'journals',
    icon: Newspaper,
    isFree: true,
    rating: 4,
  },
  // المجلات العلمية
  {
    id: 22,
    name: 'PLOS ONE',
    description: 'مجلة علمية دولية مفتوحة الوصول تغطي جميع مجالات العلوم',
    url: 'https://journals.plos.org/plosone',
    category: 'journals',
    type: 'journal',
    icon: Newspaper,
    isFree: true,
    rating: 5,
  },
  {
    id: 23,
    name: 'Nature',
    description: 'من أشهر المجلات العلمية العالمية - بعض المحتوى مجاني',
    url: 'https://www.nature.com',
    category: 'journals',
    type: 'journal',
    icon: Microscope,
    isFree: false,
    rating: 5,
  },
  {
    id: 24,
    name: 'Science',
    description: 'مجلة الجمعية الأمريكية لتقدم العلوم - مقالات مختارة مجانية',
    url: 'https://www.science.org',
    category: 'journals',
    type: 'journal',
    icon: Microscope,
    isFree: false,
    rating: 5,
  },
  {
    id: 25,
    name: 'MDPI',
    description: 'ناشر دولي لمجلات علمية مفتوحة الوصول في جميع التخصصات',
    url: 'https://www.mdpi.com',
    category: 'journals',
    type: 'journal',
    icon: Newspaper,
    isFree: true,
    rating: 4,
  },
  {
    id: 26,
    name: 'Frontiers',
    description: 'ناشر لمجلات علمية مفتوحة الوصول بمعايير جودة عالية',
    url: 'https://www.frontiersin.org',
    category: 'journals',
    type: 'journal',
    icon: Newspaper,
    isFree: true,
    rating: 4,
  },
  // أدوات الباحث
  {
    id: 27,
    name: 'Zotero',
    description: 'برنامج مجاني مفتوح المصدر لإدارة المراجع والاستشهادات',
    url: 'https://www.zotero.org',
    category: 'tools',
    type: 'tool',
    icon: PenTool,
    isFree: true,
    rating: 5,
  },
  {
    id: 28,
    name: 'Mendeley',
    description: 'أداة مجانية لإدارة المراجع والتعاون البحثي من Elsevier',
    url: 'https://www.mendeley.com',
    category: 'tools',
    type: 'tool',
    icon: PenTool,
    isFree: true,
    rating: 4,
  },
  {
    id: 29,
    name: 'Grammarly',
    description: 'أداة للتدقيق اللغوي والنحوي باللغة الإنجليزية - نسخة مجانية',
    url: 'https://www.grammarly.com',
    category: 'tools',
    type: 'tool',
    icon: PenTool,
    isFree: true,
    rating: 4,
  },
  {
    id: 30,
    name: 'Google Docs',
    description: 'محرر مستندات مجاني مع ميزات التعاون والتعليقات',
    url: 'https://docs.google.com',
    category: 'tools',
    type: 'tool',
    icon: FileText,
    isFree: true,
    rating: 5,
  },
  {
    id: 31,
    name: 'Overleaf',
    description: 'محرر LaTeX مجاني لكتابة الأوراق العلمية والرسائل',
    url: 'https://www.overleaf.com',
    category: 'tools',
    type: 'tool',
    icon: PenTool,
    isFree: true,
    rating: 5,
  },
  // كتب
  {
    id: 32,
    name: 'Project Gutenberg',
    description: 'مكتبة مجانية لأكثر من 70,000 كتاب إلكتروني',
    url: 'https://www.gutenberg.org',
    category: 'books',
    type: 'book',
    icon: BookOpen,
    isFree: true,
    rating: 4,
  },
  {
    id: 33,
    name: 'Open Library',
    description: 'مكتبة مفتوحة تهدف لإنشاء صفحة لكل كتاب منشور',
    url: 'https://openlibrary.org',
    category: 'books',
    type: 'book',
    icon: BookOpen,
    isFree: true,
    rating: 4,
  },
  {
    id: 34,
    name: 'Internet Archive',
    description: 'أرشيف الإنترنت - ملايين الكتب والأفلام والموسيقى مجاناً',
    url: 'https://archive.org',
    category: 'books',
    type: 'book',
    icon: Library,
    isFree: true,
    rating: 5,
  },
  {
    id: 35,
    name: 'HathiTrust',
    description: 'مكتبة رقمية ضخمة تضم ملايين الكتب والمجلات',
    url: 'https://www.hathitrust.org',
    category: 'books',
    type: 'book',
    icon: Library,
    isFree: true,
    rating: 4,
  },
  // تخصصات محددة
  {
    id: 36,
    name: 'SSRN',
    description: 'شبكة الأبحاث للعلوم الاجتماعية - أوراق عمل ودراسات',
    url: 'https://www.ssrn.com',
    category: 'databases',
    type: 'database',
    icon: Landmark,
    isFree: true,
    rating: 4,
  },
  {
    id: 37,
    name: 'IEEE Xplore',
    description: 'قاعدة بيانات للهندسة والتكنولوجيا - بعض المحتوى مجاني',
    url: 'https://ieeexplore.ieee.org',
    category: 'databases',
    type: 'database',
    icon: Cpu,
    isFree: false,
    rating: 5,
  },
  {
    id: 38,
    name: 'SciELO',
    description: 'مكتبة علمية إلكترونية لدول أمريكا اللاتينية والكاريبي',
    url: 'https://scielo.org',
    category: 'journals',
    type: 'journal',
    icon: Globe,
    isFree: true,
    rating: 4,
  },
  {
    id: 39,
    name: 'WorldCat',
    description: 'أكبر فهرس للمكتبات عالمياً - ابحث عن أي كتاب في المكتبات القريبة',
    url: 'https://www.worldcat.org',
    category: 'tools',
    type: 'tool',
    icon: Library,
    isFree: true,
    rating: 5,
  },
];

const facebookPages = [
  {
    id: 1,
    name: 'باحثون سوريون',
    description: 'مجموعة للباحثين السوريين لتبادل الخبرات والمراجع والنصائح البحثية',
    url: 'https://www.facebook.com/groups/bahethoon',
    specialty: 'عام',
    members: '50K+',
  },
  {
    id: 2,
    name: 'الباحثون المصريون',
    description: 'مجتمع للباحثين في مصر - منح دراسية ونصائح وأخبار علمية',
    url: 'https://www.facebook.com/egyptresearchers',
    specialty: 'عام',
    members: '100K+',
  },
  {
    id: 3,
    name: 'باحثو الطب العرب',
    description: 'مجموعة متخصصة في الأبحاث الطبية والعلوم الصحية',
    url: 'https://www.facebook.com/groups/arabmedresearch',
    specialty: 'طب',
    members: '30K+',
  },
  {
    id: 4,
    name: 'مهندسون أكاديميون',
    description: 'مجموعة للأبحاث الهندسية والتقنية - مناقشات ومراجع علمية',
    url: 'https://www.facebook.com/groups/academicengineers',
    specialty: 'هندسة',
    members: '25K+',
  },
  {
    id: 5,
    name: 'علوم الحاسب العربية',
    description: 'مجتمع باحثي علوم الحاسب والذكاء الاصطناعي',
    url: 'https://www.facebook.com/groups/arabcs',
    specialty: 'تقنية معلومات',
    members: '40K+',
  },
  {
    id: 6,
    name: 'منح دراسية كاملة',
    description: 'صفحة متخصصة في نشر الفرص الدراسية والمنح المجانية',
    url: 'https://www.facebook.com/scholarships.arabic',
    specialty: 'منح دراسية',
    members: '500K+',
  },
  {
    id: 7,
    name: 'كتابة الرسائل العلمية',
    description: 'دورات ونصائح لكتابة الرسائل والأطروحات العلمية',
    url: 'https://www.facebook.com/groups/thesis.writing',
    specialty: 'كتابة أكاديمية',
    members: '80K+',
  },
  {
    id: 8,
    name: 'باحثو القانون العرب',
    description: 'مجموعة للباحثين في القانون والعلوم السياسية',
    url: 'https://www.facebook.com/groups/arablawresearchers',
    specialty: 'قانون',
    members: '15K+',
  },
  {
    id: 9,
    name: 'التربية والتعليم - أبحاث',
    description: 'أبحاث ودراسات في المجال التربوي والتعليمي',
    url: 'https://www.facebook.com/groups/education.research.ar',
    specialty: 'تربية',
    members: '35K+',
  },
  {
    id: 10,
    name: 'الاقتصاد والأعمال العربية',
    description: 'مجموعة للأبحاث الاقتصادية وعلوم الإدارة',
    url: 'https://www.facebook.com/groups/arab.economics',
    specialty: 'اقتصاد',
    members: '20K+',
  },
  {
    id: 11,
    name: 'العلوم الاجتماعية العربية',
    description: 'مجتمع باحثي الاجتماع والأنثروبولوجيا والخدمة الاجتماعية',
    url: 'https://www.facebook.com/groups/arabsocialsciences',
    specialty: 'علوم اجتماعية',
    members: '18K+',
  },
  {
    id: 12,
    name: 'باحثو الآداب واللغات',
    description: 'مجموعة لأبحاث اللغة العربية والآداب واللغات الأجنبية',
    url: 'https://www.facebook.com/groups/arabiclitresearch',
    specialty: 'آداب',
    members: '22K+',
  },
  {
    id: 13,
    name: 'نشر الأوراق العلمية',
    description: 'نصائح للنشر في المجلات المحكمة وكيفية اختيار المجلة المناسبة',
    url: 'https://www.facebook.com/groups/publishing.papers',
    specialty: 'نشر علمي',
    members: '45K+',
  },
  {
    id: 14,
    name: 'أكاديميون عرب',
    description: 'شبكة للأكاديميين العرب حول العالم - فرص ومناقشات علمية',
    url: 'https://www.facebook.com/groups/arab.academics',
    specialty: 'عام',
    members: '70K+',
  },
  {
    id: 15,
    name: 'البحث العلمي في الجامعات العربية',
    description: 'مناقشات حول البحث العلمي وسياسات النشر في الجامعات العربية',
    url: 'https://www.facebook.com/groups/arab.research.universities',
    specialty: 'عام',
    members: '25K+',
  },
];

const specialties = ['الكل', 'عام', 'طب', 'هندسة', 'تقنية معلومات', 'علوم', 'آداب', 'قانون', 'تربية', 'اقتصاد', 'علوم اجتماعية', 'منح دراسية', 'كتابة أكاديمية', 'نشر علمي'];

export default function ResourcesGuide() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState('الكل');
  const [activeTab, setActiveTab] = useState('resources');

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesSearch = resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const filteredFacebookPages = useMemo(() => {
    return facebookPages.filter((page) => {
      const matchesSearch = page.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        page.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpecialty = selectedSpecialty === 'الكل' || page.specialty === selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });
  }, [searchQuery, selectedSpecialty]);

  const freeCount = useMemo(() => resources.filter(r => r.isFree).length, []);
  const limitedCount = useMemo(() => resources.filter(r => !r.isFree).length, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
      />
    ));
  };

  const openUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="resources" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-l from-orange-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-600">
                <FolderOpen className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">دليل الموارد المجانية</CardTitle>
                <CardDescription>
                  قائمة شاملة بأفضل المواقع والصفحات الأكاديمية المجانية
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="mb-6 grid w-full grid-cols-2 max-w-md mx-auto">
                <TabsTrigger value="resources" className="flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  المواقع العلمية
                  <Badge variant="secondary" className="ml-1">{resources.length}</Badge>
                </TabsTrigger>
                <TabsTrigger value="facebook" className="flex items-center gap-2">
                  <Facebook className="h-4 w-4" />
                  صفحات فيسبوك
                  <Badge variant="secondary" className="ml-1">{facebookPages.length}</Badge>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="resources" className="mt-0">
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input
                      placeholder="ابحث عن موقع أو مورد..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pr-10 h-11"
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-full sm:w-48 h-11">
                      <SelectValue placeholder="اختر التصنيف" />
                    </SelectTrigger>
                    <SelectContent>
                      {resourceCategories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-950/50 dark:to-green-900/30 rounded-xl p-4 border border-green-200/50 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Check className="h-5 w-5 text-green-600" />
                      <p className="text-2xl font-bold text-green-600">{freeCount}</p>
                    </div>
                    <p className="text-sm text-green-700 dark:text-green-400">موقع مجاني 100%</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/50 dark:to-orange-900/30 rounded-xl p-4 border border-orange-200/50 text-center">
                    <p className="text-2xl font-bold text-orange-600">{limitedCount}</p>
                    <p className="text-sm text-orange-700 dark:text-orange-400">وصول محدود</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 rounded-xl p-4 border border-blue-200/50 text-center">
                    <p className="text-2xl font-bold text-blue-600">{filteredResources.length}</p>
                    <p className="text-sm text-blue-700 dark:text-blue-400">نتيجة البحث</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 rounded-xl p-4 border border-purple-200/50 text-center">
                    <p className="text-2xl font-bold text-purple-600">{resourceCategories.length - 1}</p>
                    <p className="text-sm text-purple-700 dark:text-purple-400">تصنيف</p>
                  </div>
                </div>

                {/* Resources Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredResources.map((resource) => {
                    const IconComponent = resource.icon;
                    return (
                      <Card 
                        key={resource.id} 
                        className="hover:border-primary/50 hover:shadow-md transition-all duration-200 group cursor-pointer"
                        onClick={() => openUrl(resource.url)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                              <IconComponent className="h-6 w-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1">
                                  <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                                    {resource.name}
                                  </h4>
                                  <div className="flex items-center gap-1 mt-1">
                                    {renderStars(resource.rating)}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1 flex-shrink-0">
                                  {resource.isFree ? (
                                    <Badge variant="outline" className="text-green-600 border-green-300 bg-green-50 text-xs">
                                      مجاني
                                    </Badge>
                                  ) : (
                                    <Badge variant="outline" className="text-orange-600 border-orange-300 bg-orange-50 text-xs">
                                      محدود
                                    </Badge>
                                  )}
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-8 w-8 flex-shrink-0"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      openUrl(resource.url);
                                    }}
                                  >
                                    <ExternalLink className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                                {resource.description}
                              </p>
                              <Badge variant="secondary" className="mt-2 text-xs">
                                {resourceCategories.find(c => c.id === resource.category)?.name}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                {filteredResources.length === 0 && (
                  <div className="text-center py-16 text-muted-foreground">
                    <Search className="h-16 w-16 mx-auto mb-4 opacity-20" />
                    <p className="text-lg font-medium">لم يتم العثور على موارد مطابقة</p>
                    <p className="text-sm mt-1">جرب تغيير كلمات البحث أو التصنيف</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="facebook" className="mt-0">
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input
                      placeholder="ابحث عن صفحة أو مجتمع..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pr-10 h-11"
                    />
                  </div>
                  <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                    <SelectTrigger className="w-full sm:w-48 h-11">
                      <SelectValue placeholder="اختر التخصص" />
                    </SelectTrigger>
                    <SelectContent>
                      {specialties.map((spec) => (
                        <SelectItem key={spec} value={spec}>
                          {spec}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Facebook Pages Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredFacebookPages.map((page) => (
                    <Card 
                      key={page.id} 
                      className="hover:border-blue-500/50 hover:shadow-md transition-all duration-200 group cursor-pointer"
                      onClick={() => openUrl(page.url)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 flex-shrink-0 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-200">
                            <Facebook className="h-6 w-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-semibold text-sm group-hover:text-blue-600 transition-colors">
                                {page.name}
                              </h4>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 flex-shrink-0"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openUrl(page.url);
                                }}
                              >
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                              {page.description}
                            </p>
                            <div className="flex items-center gap-2 mt-3">
                              <Badge variant="outline" className="text-xs gap-1">
                                <GraduationCap className="h-3 w-3" />
                                {page.specialty}
                              </Badge>
                              <Badge variant="secondary" className="text-xs gap-1">
                                <Users className="h-3 w-3" />
                                {page.members}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredFacebookPages.length === 0 && (
                  <div className="text-center py-16 text-muted-foreground">
                    <Facebook className="h-16 w-16 mx-auto mb-4 opacity-20" />
                    <p className="text-lg font-medium">لم يتم العثور على صفحات مطابقة</p>
                    <p className="text-sm mt-1">جرب تغيير كلمات البحث أو التخصص</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
