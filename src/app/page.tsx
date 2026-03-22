'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Search, Lightbulb, SpellCheck, FileCheck, Languages, FolderOpen, 
  GraduationCap, MapPin, Loader2, CheckCircle, ExternalLink,
  Sparkles, Zap, BookOpen, Award, Users, Globe, ClipboardList,
  Presentation, BarChart3, Image as ImageIcon, Database, Quote, Scale,
  Copy, Check, RefreshCw, FileText, BookMarked, Target, Calendar,
  ChevronDown, AlertCircle, Info, Upload, Download, Eye, Play, Settings, Cpu
} from 'lucide-react';

// Dynamic import for ResearchPlan component to avoid SSR issues
const ResearchPlan = dynamic(() => import('@/components/ResearchPlan'), { 
  ssr: false,
  loading: () => (
    <div className="py-16 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
      <p className="text-muted-foreground">جاري تحميل خطة البحث...</p>
    </div>
  )
});

// Dynamic import for GrammarCheck component
const GrammarCheck = dynamic(() => import('@/components/GrammarCheck'), { 
  ssr: false,
  loading: () => (
    <div className="py-16 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
      <p className="text-muted-foreground">جاري تحميل التدقيق اللغوي...</p>
    </div>
  )
});

// Dynamic import for Translator component
const Translator = dynamic(() => import('@/components/Translator'), { 
  ssr: false,
  loading: () => (
    <div className="py-16 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
      <p className="text-muted-foreground">جاري تحميل المترجم...</p>
    </div>
  )
});

// Dynamic import for AISettings component
const AISettings = dynamic(() => import('@/components/AISettings'), {
  ssr: false,
  loading: () => (
    <div className="py-16 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
      <p className="text-muted-foreground">جاري تحميل إعدادات AI...</p>
    </div>
  )
});



// Safe window helper
const isClient = () => typeof window !== 'undefined';

const safeOpen = (url: string) => {
  if (isClient()) {
    window.open(url, '_blank');
  }
};

// All features data
const allFeatures = [
  { id: 'ai-settings', title: 'إعدادات AI', desc: 'DeepSeek و OpenAI', icon: Cpu, color: 'bg-blue-500/10 text-blue-600' },
  { id: 'search', title: 'البحث في المكتبات', desc: 'ابحث في المكتبات العالمية', icon: Search, color: 'bg-teal-500/10 text-teal-600' },
  { id: 'suggest', title: 'اقتراح العناوين', desc: 'اقتراحات ذكية للعناوين', icon: Lightbulb, color: 'bg-amber-500/10 text-amber-600' },
  { id: 'grammar', title: 'التدقيق اللغوي', desc: 'تصحيح نحوي وإملائي', icon: SpellCheck, color: 'bg-green-500/10 text-green-600' },
  { id: 'plagiarism', title: 'قياس الاقتباس', desc: 'حساب نسبة التشابه', icon: FileCheck, color: 'bg-rose-500/10 text-rose-600' },
  { id: 'translate', title: 'الترجمة الأكاديمية', desc: 'ترجمة متقنة', icon: Languages, color: 'bg-violet-500/10 text-violet-600' },
  { id: 'resources', title: 'دليل الموارد', desc: 'مواقع ومصادر مجانية', icon: FolderOpen, color: 'bg-orange-500/10 text-orange-600' },
  { id: 'universities', title: 'دليل الجامعات', desc: '+193 جامعة عالمية', icon: GraduationCap, color: 'bg-cyan-500/10 text-cyan-600' },
  { id: 'libraries', title: 'المكتبات القريبة', desc: 'ابحث عن مكتباتك', icon: MapPin, color: 'bg-pink-500/10 text-pink-600' },
  { id: 'research-plan', title: 'خطة البحث', desc: 'إنشاء خطة متكاملة', icon: ClipboardList, color: 'bg-indigo-500/10 text-indigo-600' },
  { id: 'presentation', title: 'العروض التقديمية', desc: 'إنشاء عروض احترافية', icon: Presentation, color: 'bg-purple-500/10 text-purple-600' },
  { id: 'charts', title: 'الرسومات البيانية', desc: 'تحويل البيانات إلى رسوم', icon: BarChart3, color: 'bg-emerald-500/10 text-emerald-600' },
  { id: 'images', title: 'صور موثقة', desc: 'صور من مصادر موثوقة', icon: ImageIcon, color: 'bg-pink-500/10 text-pink-600' },
  { id: 'knowledge-bank', title: 'بنك المعرفة', desc: 'ملايين الأبحاث', icon: Database, color: 'bg-teal-500/10 text-teal-600' },
  { id: 'thesis-guidelines', title: 'تعليمات الرسائل', desc: 'إرشادات التنسيق', icon: FileText, color: 'bg-indigo-500/10 text-indigo-600' },
  { id: 'reference-styles', title: 'أنماط التوثيق', desc: 'APA, MLA, Chicago', icon: Quote, color: 'bg-purple-500/10 text-purple-600' },
];

const searchEngines = [
  { id: 'scholar', name: 'Google Scholar', url: 'https://scholar.google.com/scholar?q=' },
  { id: 'pubmed', name: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=' },
  { id: 'arxiv', name: 'arXiv', url: 'https://arxiv.org/search/?query=' },
  { id: 'doaj', name: 'DOAJ', url: 'https://doaj.org/search?query=' },
];

const specialties = [
  { id: 'medicine', name: 'الطب والعلوم الصحية' },
  { id: 'engineering', name: 'الهندسة والتكنولوجيا' },
  { id: 'science', name: 'العلوم الطبيعية' },
  { id: 'arts', name: 'الآداب والعلوم الإنسانية' },
  { id: 'business', name: 'إدارة الأعمال والاقتصاد' },
  { id: 'education', name: 'التربية والتعليم' },
  { id: 'law', name: 'القانون والعلوم السياسية' },
  { id: 'it', name: 'تقنية المعلومات وعلوم الحاسب' },
];

const universities = [
  { name: 'جامعة هارفارد', nameEn: 'Harvard University', country: 'الولايات المتحدة', ranking: 1, url: 'https://www.harvard.edu' },
  { name: 'جامعة أكسفورد', nameEn: 'University of Oxford', country: 'المملكة المتحدة', ranking: 2, url: 'https://www.ox.ac.uk' },
  { name: 'جامعة كامبريدج', nameEn: 'University of Cambridge', country: 'المملكة المتحدة', ranking: 3, url: 'https://www.cam.ac.uk' },
  { name: 'جامعة ستانفورد', nameEn: 'Stanford University', country: 'الولايات المتحدة', ranking: 4, url: 'https://www.stanford.edu' },
  { name: 'معهد ماساتشوستس للتكنولوجيا', nameEn: 'MIT', country: 'الولايات المتحدة', ranking: 5, url: 'https://www.mit.edu' },
  { name: 'جامعة القاهرة', nameEn: 'Cairo University', country: 'مصر', ranking: 200, url: 'https://cu.edu.eg' },
  { name: 'جامعة الملك سعود', nameEn: 'King Saud University', country: 'السعودية', ranking: 150, url: 'https://www.ksu.edu.sa' },
  { name: 'جامعة الإمارات', nameEn: 'UAE University', country: 'الإمارات', ranking: 180, url: 'https://www.uaeu.ac.ae' },
];

const globalLibraries = [
  { name: 'مكتبة الإسكندرية', city: 'الإسكندرية', country: 'مصر', url: 'https://www.bibalex.org' },
  { name: 'مكتبة الكونغرس', city: 'واشنطن', country: 'الولايات المتحدة', url: 'https://www.loc.gov' },
  { name: 'المكتبة البريطانية', city: 'لندن', country: 'المملكة المتحدة', url: 'https://www.bl.uk' },
  { name: 'المكتبة الوطنية الفرنسية', city: 'باريس', country: 'فرنسا', url: 'https://www.bnf.fr' },
  { name: 'مكتبة الملك فهد الوطنية', city: 'الرياض', country: 'السعودية', url: 'https://www.kfnl.gov.sa' },
  { name: 'مكتبة قطر الوطنية', city: 'الدوحة', country: 'قطر', url: 'https://www.qnl.qa' },
];

const resources = [
  { name: 'Google Scholar', url: 'https://scholar.google.com', desc: 'محرك بحث أكاديمي' },
  { name: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov', desc: 'قاعدة بيانات طبية' },
  { name: 'DOAJ', url: 'https://doaj.org', desc: 'مجلات علمية مفتوحة' },
  { name: 'arXiv', url: 'https://arxiv.org', desc: 'أبحاث علمية مفتوحة' },
  { name: 'ERIC', url: 'https://eric.ed.gov', desc: 'مصادر تربوية' },
  { name: 'JSTOR', url: 'https://www.jstor.org', desc: 'مكتبة رقمية' },
  { name: 'ResearchGate', url: 'https://www.researchgate.net', desc: 'شبكة الباحثين' },
  { name: 'Academia.edu', url: 'https://www.academia.edu', desc: 'منصة أكاديمية' },
];

export default function Home() {
  // Client-side only flag
  const [mounted, setMounted] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEngine, setSelectedEngine] = useState('scholar');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Suggest state
  const [suggestField, setSuggestField] = useState('');
  const [suggestSpecialty, setSuggestSpecialty] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);

  // Plagiarism state
  const [plagiarismText, setPlagiarismText] = useState('');
  const [plagiarismResult, setPlagiarismResult] = useState<any>(null);
  const [isCheckingPlagiarism, setIsCheckingPlagiarism] = useState(false);

  // Copied state
  const [copied, setCopied] = useState<string | null>(null);

  // Reference Styles state
  const [selectedCitationStyle, setSelectedCitationStyle] = useState('apa');
  const [citationCopied, setcitationCopied] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Copy to clipboard
  const copyToClipboard = useCallback((text: string, id: string) => {
    if (isClient() && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    }
  }, []);

  // Copy citation to clipboard
  const copyCitationToClipboard = useCallback((text: string, id: string) => {
    if (isClient() && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setcitationCopied(id);
      setTimeout(() => setcitationCopied(null), 2000);
    }
  }, []);

  // Scroll to section
  const scrollToSection = useCallback((id: string) => {
    if (isClient()) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  // Search handler
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery, engine: selectedEngine }),
      });
      const data = await response.json();
      setSearchResults(data.results || []);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  // Suggest handler
  const handleSuggest = async () => {
    if (!suggestField.trim() && !suggestSpecialty) return;
    setIsSuggesting(true);
    try {
      const response = await fetch('/api/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ field: suggestField, specialty: suggestSpecialty }),
      });
      const data = await response.json();
      setSuggestions(data.suggestions || []);
    } catch (error) {
      console.error('Suggest error:', error);
    } finally {
      setIsSuggesting(false);
    }
  };

  // Plagiarism handler
  const handlePlagiarismCheck = async () => {
    if (!plagiarismText.trim()) return;
    setIsCheckingPlagiarism(true);
    try {
      const response = await fetch('/api/plagiarism', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: plagiarismText }),
      });
      const data = await response.json();
      setPlagiarismResult(data);
    } catch (error) {
      console.error('Plagiarism error:', error);
    } finally {
      setIsCheckingPlagiarism(false);
    }
  };

  // Don't render until client-side and mounted
  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">جاري تحميل مساعد الباحث...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold gradient-text">مساعد الباحث</h1>
                <p className="text-xs text-muted-foreground">أداة البحث العلمي الذكية</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => scrollToSection('features')}>الميزات</Button>
              <Button variant="ghost" size="sm" onClick={() => scrollToSection('tools')}>الأدوات</Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <Badge variant="secondary" className="px-4 py-2">
                <Sparkles className="h-4 w-4 ml-2 text-primary" />
                مدعوم بالذكاء الاصطناعي
              </Badge>
              <Badge variant="outline" className="px-4 py-2">
                +15 أداة متكاملة
              </Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">مساعد الباحث</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4">أداة البحث العلمي الشاملة</p>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
              منصة متكاملة لمساعدة الباحثين في جميع مراحل البحث العلمي
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Button size="lg" onClick={() => scrollToSection('search')} className="gap-2 px-8">
                <Zap className="h-5 w-5" />
                ابدأ الآن مجاناً
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollToSection('tools')} className="gap-2 px-8">
                <Search className="h-5 w-5" />
                استكشف الأدوات
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { value: '+15', label: 'أداة متكاملة', icon: Sparkles },
                { value: '+193', label: 'جامعة عالمية', icon: Award },
                { value: '+10K', label: 'باحث مستفيد', icon: Users },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3 bg-card rounded-xl px-6 py-4 border">
                  <stat.icon className="h-8 w-8 text-primary" />
                  <div className="text-right">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 bg-muted/30 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">جميع الميزات</h2>
              <p className="text-muted-foreground">اضغط على أي ميزة للانتقال إليها مباشرة</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {allFeatures.map((feature) => (
                <Card 
                  key={feature.id}
                  className="cursor-pointer hover:border-primary/50 transition-all"
                  onClick={() => scrollToSection(feature.id)}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mx-auto mb-3`}>
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-sm">{feature.title}</CardTitle>
                    <CardDescription className="text-xs mt-1">{feature.desc}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section id="tools" className="py-16 px-4">
          <div className="max-w-6xl mx-auto space-y-16">
            
            {/* AI Settings Section */}
            <div id="ai-settings">
              <AISettings />
            </div>

            {/* Search Section */}
            <div id="search">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5 text-teal-600" />
                    البحث في المكتبات العالمية
                  </CardTitle>
                  <CardDescription>ابحث في Google Scholar و PubMed و arXiv و DOAJ</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1">
                      <Input
                        placeholder="أدخل كلمات البحث..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                      />
                    </div>
                    <Select value={selectedEngine} onValueChange={setSelectedEngine}>
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {searchEngines.map((engine) => (
                          <SelectItem key={engine.id} value={engine.id}>{engine.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button onClick={handleSearch} disabled={isSearching}>
                      {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4 ml-2" />}
                      بحث
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {searchEngines.map((engine) => (
                      <Button key={engine.id} variant="outline" size="sm"
                        onClick={() => safeOpen(engine.url + encodeURIComponent(searchQuery))}>
                        <Globe className="h-4 w-4 ml-2" />
                        {engine.name}
                      </Button>
                    ))}
                  </div>

                  {searchResults.length > 0 && (
                    <div className="space-y-3">
                      {searchResults.map((result, i) => (
                        <Card key={i}>
                          <CardContent className="p-4">
                            <a href={result.url} target="_blank" rel="noopener noreferrer" 
                              className="font-medium text-primary hover:underline">{result.name}</a>
                            <p className="text-sm text-muted-foreground mt-1">{result.snippet}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Suggest Section */}
            <div id="suggest">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-amber-600" />
                    اقتراح عناوين البحث
                  </CardTitle>
                  <CardDescription>احصل على اقتراحات ذكية لعناوين بحثية</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">مجال البحث</label>
                      <Input placeholder="مثال: الذكاء الاصطناعي في التعليم"
                        value={suggestField} onChange={(e) => setSuggestField(e.target.value)} />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">التخصص</label>
                      <Select value={suggestSpecialty} onValueChange={setSuggestSpecialty}>
                        <SelectTrigger><SelectValue placeholder="اختر التخصص" /></SelectTrigger>
                        <SelectContent>
                          {specialties.map((spec) => (
                            <SelectItem key={spec.id} value={spec.id}>{spec.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button onClick={handleSuggest} disabled={isSuggesting}>
                    {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lightbulb className="h-4 w-4 ml-2" />}
                    اقترح العناوين
                  </Button>

                  {suggestions.length > 0 && (
                    <div className="mt-6 space-y-4">
                      {suggestions.map((s, i) => (
                        <Card key={i}>
                          <CardContent className="p-4">
                            <Badge variant="secondary" className="mb-2">عنوان {i + 1}</Badge>
                            <h4 className="font-medium text-lg">{s.title}</h4>
                            {s.points && (
                              <ul className="mt-2 space-y-1">
                                {s.points.map((point: string, j: number) => (
                                  <li key={j} className="flex items-start gap-2 text-sm">
                                    <CheckCircle className="h-4 w-4 text-primary mt-0.5" />
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Research Plan Section - Using ResearchPlan Component */}
            <ResearchPlan />

            {/* Grammar Section - Using GrammarCheck Component */}
            <GrammarCheck />

            {/* Plagiarism Section */}
            <div id="plagiarism">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileCheck className="h-5 w-5 text-rose-600" />
                    قياس نسبة الاقتباس
                  </CardTitle>
                  <CardDescription>حساب نسبة التشابه واقتراح إعادة الصياغة</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea placeholder="أدخل النص لقياس نسبة الاقتباس..."
                    value={plagiarismText} onChange={(e) => setPlagiarismText(e.target.value)}
                    className="min-h-[150px] mb-4" />
                  <Button onClick={handlePlagiarismCheck} disabled={isCheckingPlagiarism}>
                    {isCheckingPlagiarism ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileCheck className="h-4 w-4 ml-2" />}
                    فحص الاقتباس
                  </Button>

                  {plagiarismResult && (
                    <div className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="border-rose-200 bg-rose-50">
                          <CardContent className="p-4 text-center">
                            <p className="text-3xl font-bold text-rose-500">{plagiarismResult.similarityPercentage}%</p>
                            <p className="text-sm text-muted-foreground">نسبة الاقتباس</p>
                          </CardContent>
                        </Card>
                        <Card className="border-green-200 bg-green-50">
                          <CardContent className="p-4 text-center">
                            <p className="text-3xl font-bold text-green-500">{plagiarismResult.uniquePercentage}%</p>
                            <p className="text-sm text-muted-foreground">نسبة التفرد</p>
                          </CardContent>
                        </Card>
                        <Card className="border-blue-200 bg-blue-50">
                          <CardContent className="p-4 text-center">
                            <p className="text-3xl font-bold text-blue-500">{plagiarismResult.wordCount}</p>
                            <p className="text-sm text-muted-foreground">عدد الكلمات</p>
                          </CardContent>
                        </Card>
                      </div>
                      {plagiarismResult.recommendations && (
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">التوصيات</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {plagiarismResult.recommendations.map((rec: string, i: number) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <Info className="h-4 w-4 text-blue-500 mt-0.5" />
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Translator Section - Using Translator Component */}
            <Translator />

            {/* Resources Section */}
            <div id="resources">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FolderOpen className="h-5 w-5 text-orange-600" />
                    دليل الموارد المجانية
                  </CardTitle>
                  <CardDescription>مواقع ومصادر مجانية للباحثين</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {resources.map((resource, i) => (
                      <Card key={i} className="cursor-pointer hover:border-primary/50"
                        onClick={() => safeOpen(resource.url)}>
                        <CardContent className="p-4 flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{resource.name}</h4>
                            <p className="text-sm text-muted-foreground">{resource.desc}</p>
                          </div>
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Universities Section */}
            <div id="universities">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-cyan-600" />
                    دليل الجامعات العالمية
                  </CardTitle>
                  <CardDescription>+193 جامعة عالمية مع الترتيب والروابط</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {universities.map((uni, i) => (
                      <Card key={i} className="cursor-pointer hover:border-primary/50"
                        onClick={() => safeOpen(uni.url)}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{uni.name}</h4>
                              <p className="text-sm text-muted-foreground">{uni.nameEn}</p>
                              <div className="flex gap-2 mt-2">
                                <Badge variant="outline">{uni.country}</Badge>
                                <Badge variant="secondary">الترتيب: #{uni.ranking}</Badge>
                              </div>
                            </div>
                            <ExternalLink className="h-4 w-4 text-muted-foreground" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Libraries Section */}
            <div id="libraries">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-pink-600" />
                    المكتبات والمراكز البحثية العالمية
                  </CardTitle>
                  <CardDescription>أهم المكتبات والمراكز البحثية في العالم</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {globalLibraries.map((lib, i) => (
                      <Card key={i} className="cursor-pointer hover:border-primary/50"
                        onClick={() => safeOpen(lib.url)}>
                        <CardContent className="p-4">
                          <h4 className="font-medium">{lib.name}</h4>
                          <p className="text-sm text-muted-foreground">{lib.city}، {lib.country}</p>
                          <div className="flex items-center gap-1 mt-2 text-primary">
                            <Globe className="h-4 w-4" />
                            <span className="text-sm">زيارة الموقع</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Reference Styles Section */}
            <div id="reference-styles">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Quote className="h-5 w-5 text-purple-600" />
                    أنماط التوثيق والمراجع
                  </CardTitle>
                  <CardDescription>أدلة شاملة لأنماط التوثيق الأكاديمي العالمية مع أمثلة عملية</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* اختيار نمط التوثيق */}
                  <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                    <label className="text-sm font-medium">اختر نمط التوثيق:</label>
                    <Select value={selectedCitationStyle} onValueChange={setSelectedCitationStyle}>
                      <SelectTrigger className="w-full md:w-80">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="apa">APA 7th Edition</SelectItem>
                        <SelectItem value="mla">MLA 9th Edition</SelectItem>
                        <SelectItem value="chicago">Chicago 17th Edition</SelectItem>
                        <SelectItem value="harvard">Harvard Referencing</SelectItem>
                        <SelectItem value="ieee">IEEE Style</SelectItem>
                        <SelectItem value="vancouver">Vancouver Style</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* APA Style */}
                  {selectedCitationStyle === 'apa' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h3 className="font-bold text-lg text-purple-700">APA 7th Edition</h3>
                        <p className="text-sm text-purple-600">نمط الجمعية الأمريكية لعلم النفس - الأكثر استخداماً في العلوم الاجتماعية</p>
                      </div>
                      
                      <Accordion type="single" collapsible className="w-full" defaultValue="book">
                        <AccordionItem value="book">
                          <AccordionTrigger className="hover:bg-purple-50 px-4">
                            <div className="flex items-center gap-2"><BookOpen className="h-4 w-4" /> الكتب</div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 space-y-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600"><strong>القاعدة:</strong> اللقب أولاً، الحرف الأول من الاسم، السنة بين قوسين، عنوان الكتاب بخط مائل، الناشر</p>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-green-700 font-medium">قائمة المراجع:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('Smith, J. A., & Johnson, M. B. (2023). Title of the book: Subtitle here. Publisher Name.', 'apa-book-bib')}>
                                  {citationCopied === 'apa-book-bib' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg border text-sm font-mono" dir="ltr">Smith, J. A., & Johnson, M. B. (2023). Title of the book: Subtitle here. Publisher Name.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-amber-700 font-medium">الحاشية:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('Smith, J. A., & Johnson, M. B., Title of the Book (Publisher Name, 2023), p. 45.', 'apa-book-fn')}>
                                  {citationCopied === 'apa-book-fn' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-amber-50 rounded-lg border text-sm font-mono" dir="ltr">Smith, J. A., & Johnson, M. B., Title of the Book (Publisher Name, 2023), p. 45.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-purple-700 font-medium">الاستشهاد في المتن:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('(Smith & Johnson, 2023, p. 45)', 'apa-book-intext')}>
                                  {citationCopied === 'apa-book-intext' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-purple-50 rounded-lg border text-sm font-mono" dir="ltr">(Smith & Johnson, 2023, p. 45)</div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                        
                        <AccordionItem value="journal">
                          <AccordionTrigger className="hover:bg-purple-50 px-4">
                            <div className="flex items-center gap-2"><FileText className="h-4 w-4" /> المقالات العلمية</div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 space-y-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600"><strong>القاعدة:</strong> المؤلفون، (السنة)، عنوان المقال، اسم المجلة بخط مائل، المجلد(العدد)، الصفحات</p>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-green-700 font-medium">قائمة المراجع:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('Ahmed, S. M., & Hassan, A. M. (2024). Title of the article. Journal Name, 15(3), 123-145.', 'apa-journal-bib')}>
                                  {citationCopied === 'apa-journal-bib' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg border text-sm font-mono" dir="ltr">Ahmed, S. M., & Hassan, A. M. (2024). Title of the article. Journal Name, 15(3), 123-145.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-purple-700 font-medium">الاستشهاد في المتن:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('(Ahmed & Hassan, 2024)', 'apa-journal-intext')}>
                                  {citationCopied === 'apa-journal-intext' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-purple-50 rounded-lg border text-sm font-mono" dir="ltr">(Ahmed & Hassan, 2024)</div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                        
                        <AccordionItem value="website">
                          <AccordionTrigger className="hover:bg-purple-50 px-4">
                            <div className="flex items-center gap-2"><Globe className="h-4 w-4" /> المواقع الإلكترونية</div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 space-y-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600"><strong>القاعدة:</strong> المؤلف أو الجهة، (التاريخ)، عنوان الصفحة بخط مائل، الرابط</p>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-green-700 font-medium">قائمة المراجع:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('World Health Organization. (2024, March 15). Title of the page. https://www.who.int/page', 'apa-web-bib')}>
                                  {citationCopied === 'apa-web-bib' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg border text-sm font-mono" dir="ltr">World Health Organization. (2024, March 15). Title of the page. https://www.who.int/page</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-purple-700 font-medium">الاستشهاد في المتن:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('(World Health Organization, 2024)', 'apa-web-intext')}>
                                  {citationCopied === 'apa-web-intext' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-purple-50 rounded-lg border text-sm font-mono" dir="ltr">(World Health Organization, 2024)</div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  )}

                  {/* MLA Style */}
                  {selectedCitationStyle === 'mla' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h3 className="font-bold text-lg text-purple-700">MLA 9th Edition</h3>
                        <p className="text-sm text-purple-600">نمط جمعية اللغات الحديثة - مستخدم في العلوم الإنسانية والأدب</p>
                      </div>
                      
                      <Accordion type="single" collapsible className="w-full" defaultValue="book">
                        <AccordionItem value="book">
                          <AccordionTrigger className="hover:bg-purple-50 px-4">
                            <div className="flex items-center gap-2"><BookOpen className="h-4 w-4" /> الكتب</div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 space-y-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600"><strong>القاعدة:</strong> الاسم أولاً ثم اللقب، عنوان الكتاب بخط مائل، الناشر، السنة</p>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-green-700 font-medium">قائمة المراجع:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('Smith, John A. Title of the Book: Subtitle Here. Publisher Name, 2023.', 'mla-book-bib')}>
                                  {citationCopied === 'mla-book-bib' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg border text-sm font-mono" dir="ltr">Smith, John A. Title of the Book: Subtitle Here. Publisher Name, 2023.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-purple-700 font-medium">الاستشهاد في المتن:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('(Smith 45)', 'mla-book-intext')}>
                                  {citationCopied === 'mla-book-intext' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-purple-50 rounded-lg border text-sm font-mono" dir="ltr">(Smith 45)</div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                        
                        <AccordionItem value="journal">
                          <AccordionTrigger className="hover:bg-purple-50 px-4">
                            <div className="flex items-center gap-2"><FileText className="h-4 w-4" /> المقالات العلمية</div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 space-y-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600"><strong>القاعدة:</strong> المؤلفون، "عنوان المقال"، اسم المجلة، المجلد، العدد، السنة، الصفحات</p>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-green-700 font-medium">قائمة المراجع:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('Ahmed, Sarah M., and Ali M. Hassan. "Title of the Article." Journal Name, vol. 15, no. 3, 2024, pp. 123-45.', 'mla-journal-bib')}>
                                  {citationCopied === 'mla-journal-bib' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg border text-sm font-mono" dir="ltr">Ahmed, Sarah M., and Ali M. Hassan. "Title of the Article." Journal Name, vol. 15, no. 3, 2024, pp. 123-45.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-purple-700 font-medium">الاستشهاد في المتن:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('(Ahmed and Hassan 125)', 'mla-journal-intext')}>
                                  {citationCopied === 'mla-journal-intext' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-purple-50 rounded-lg border text-sm font-mono" dir="ltr">(Ahmed and Hassan 125)</div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  )}

                  {/* Chicago Style */}
                  {selectedCitationStyle === 'chicago' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h3 className="font-bold text-lg text-purple-700">Chicago 17th Edition</h3>
                        <p className="text-sm text-purple-600">دليل أسلوب شيكاغو - مستخدم في التاريخ والعلوم الإنسانية</p>
                      </div>
                      
                      <Accordion type="single" collapsible className="w-full" defaultValue="book">
                        <AccordionItem value="book">
                          <AccordionTrigger className="hover:bg-purple-50 px-4">
                            <div className="flex items-center gap-2"><BookOpen className="h-4 w-4" /> الكتب</div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 space-y-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600"><strong>القاعدة:</strong> المؤلفون، عنوان الكتاب بخط مائل، (مكان النشر: الناشر، السنة)</p>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-green-700 font-medium">قائمة المراجع:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('Smith, John A., and Michael B. Johnson. Title of the Book: Subtitle Here. New York: Publisher Name, 2023.', 'chi-book-bib')}>
                                  {citationCopied === 'chi-book-bib' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg border text-sm font-mono" dir="ltr">Smith, John A., and Michael B. Johnson. Title of the Book: Subtitle Here. New York: Publisher Name, 2023.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-amber-700 font-medium">الحاشية:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('1. John A. Smith and Michael B. Johnson, Title of the Book (New York: Publisher Name, 2023), 45.', 'chi-book-fn')}>
                                  {citationCopied === 'chi-book-fn' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-amber-50 rounded-lg border text-sm font-mono" dir="ltr">1. John A. Smith and Michael B. Johnson, Title of the Book (New York: Publisher Name, 2023), 45.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-purple-700 font-medium">الاستشهاد في المتن:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('(Smith and Johnson 2023, 45)', 'chi-book-intext')}>
                                  {citationCopied === 'chi-book-intext' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-purple-50 rounded-lg border text-sm font-mono" dir="ltr">(Smith and Johnson 2023, 45)</div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  )}

                  {/* Harvard Style */}
                  {selectedCitationStyle === 'harvard' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h3 className="font-bold text-lg text-purple-700">Harvard Referencing</h3>
                        <p className="text-sm text-purple-600">نمط هارفارد - نظام المؤلف-التاريخ مستخدم في تخصصات متعددة</p>
                      </div>
                      
                      <Accordion type="single" collapsible className="w-full" defaultValue="book">
                        <AccordionItem value="book">
                          <AccordionTrigger className="hover:bg-purple-50 px-4">
                            <div className="flex items-center gap-2"><BookOpen className="h-4 w-4" /> الكتب</div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 space-y-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600"><strong>القاعدة:</strong> المؤلفون (السنة) عنوان الكتاب بخط مائل. مكان النشر: الناشر</p>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-green-700 font-medium">قائمة المراجع:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('Smith, J.A. and Johnson, M.B. (2023) Title of the Book: Subtitle Here. New York: Publisher Name.', 'hv-book-bib')}>
                                  {citationCopied === 'hv-book-bib' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg border text-sm font-mono" dir="ltr">Smith, J.A. and Johnson, M.B. (2023) Title of the Book: Subtitle Here. New York: Publisher Name.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-purple-700 font-medium">الاستشهاد في المتن:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('(Smith and Johnson, 2023, p.45)', 'hv-book-intext')}>
                                  {citationCopied === 'hv-book-intext' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-purple-50 rounded-lg border text-sm font-mono" dir="ltr">(Smith and Johnson, 2023, p.45)</div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  )}

                  {/* IEEE Style */}
                  {selectedCitationStyle === 'ieee' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h3 className="font-bold text-lg text-purple-700">IEEE Style</h3>
                        <p className="text-sm text-purple-600">نمط معهد مهندسي الكهرباء والإلكترونيات - مستخدم في الهندسة وعلوم الحاسب</p>
                      </div>
                      
                      <Accordion type="single" collapsible className="w-full" defaultValue="book">
                        <AccordionItem value="book">
                          <AccordionTrigger className="hover:bg-purple-50 px-4">
                            <div className="flex items-center gap-2"><BookOpen className="h-4 w-4" /> الكتب</div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 space-y-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600"><strong>القاعدة:</strong> [رقم] الأحرف الأولى. اللقب، عنوان الكتاب بخط مائل. المكان: الناشر، السنة</p>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-green-700 font-medium">قائمة المراجع:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('[1] J. A. Smith and M. B. Johnson, Title of the Book. New York: Publisher, 2023.', 'ieee-book-bib')}>
                                  {citationCopied === 'ieee-book-bib' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg border text-sm font-mono" dir="ltr">[1] J. A. Smith and M. B. Johnson, Title of the Book. New York: Publisher, 2023.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-purple-700 font-medium">الاستشهاد في المتن:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('[1]', 'ieee-book-intext')}>
                                  {citationCopied === 'ieee-book-intext' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-purple-50 rounded-lg border text-sm font-mono" dir="ltr">[1]</div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  )}

                  {/* Vancouver Style */}
                  {selectedCitationStyle === 'vancouver' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h3 className="font-bold text-lg text-purple-700">Vancouver Style</h3>
                        <p className="text-sm text-purple-600">نمط فانكوفر - التوثيق بالأرقام مستخدم في الطب والعلوم الصحية</p>
                      </div>
                      
                      <Accordion type="single" collapsible className="w-full" defaultValue="book">
                        <AccordionItem value="book">
                          <AccordionTrigger className="hover:bg-purple-50 px-4">
                            <div className="flex items-center gap-2"><BookOpen className="h-4 w-4" /> الكتب</div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 space-y-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600"><strong>القاعدة:</strong> المؤلفون. عنوان الكتاب. مكان النشر: الناشر؛ السنة</p>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-green-700 font-medium">قائمة المراجع:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('1. Smith JA, Johnson MB. Title of the Book: Subtitle Here. New York: Publisher Name; 2023.', 'van-book-bib')}>
                                  {citationCopied === 'van-book-bib' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg border text-sm font-mono" dir="ltr">1. Smith JA, Johnson MB. Title of the Book: Subtitle Here. New York: Publisher Name; 2023.</div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-purple-700 font-medium">الاستشهاد في المتن:</span>
                                <Button variant="ghost" size="sm" onClick={() => copyCitationToClipboard('(1)', 'van-book-intext')}>
                                  {citationCopied === 'van-book-intext' ? <><Check className="h-4 w-4 text-green-600"/> تم النسخ</> : <><Copy className="h-4 w-4"/> نسخ</>}
                                </Button>
                              </div>
                              <div className="p-3 bg-purple-50 rounded-lg border text-sm font-mono" dir="ltr">(1)</div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  )}

                  <Alert className="border-amber-200 bg-amber-50">
                    <Info className="h-4 w-4 text-amber-500" />
                    <AlertDescription className="text-amber-700">
                      يُنصح دائماً بالرجوع إلى الدليل الرسمي للنمط المطلوب والتعليمات الخاصة بجامعتك.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </div>

            {/* Knowledge Bank Section */}
            <div id="knowledge-bank">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-teal-600" />
                    بنك المعرفة المصري
                  </CardTitle>
                  <CardDescription>ابحث في ملايين الأبحاث والمراجع العلمية</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-teal-50 rounded-lg text-center">
                      <p className="text-2xl font-bold text-teal-600">788+</p>
                      <p className="text-sm text-muted-foreground">مجلة علمية</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg text-center">
                      <p className="text-2xl font-bold text-blue-600">216,000+</p>
                      <p className="text-sm text-muted-foreground">مقال</p>
                    </div>
                    <div className="p-4 bg-amber-50 rounded-lg text-center">
                      <p className="text-2xl font-bold text-amber-600">53 مليون+</p>
                      <p className="text-sm text-muted-foreground">تحميل</p>
                    </div>
                  </div>
                  <Button onClick={() => safeOpen('https://www.ekb.eg')} className="w-full md:w-auto">
                    <ExternalLink className="h-4 w-4 ml-2" />
                    زيارة بنك المعرفة
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Thesis Guidelines Section */}
            <div id="thesis-guidelines">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-indigo-600" />
                    تعليمات كتابة الرسائل العلمية
                  </CardTitle>
                  <CardDescription>إرشادات التنسيق والخطوط والمقاسات المعتمدة</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">تعليمات الخطوط</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">خط النص العربي:</span>
                          <Badge variant="outline">Traditional Arabic / Simplified Arabic</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">حجم الخط:</span>
                          <Badge>14-16 نقطة</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">تباعد الأسطر:</span>
                          <Badge variant="outline">1.5 - 2</Badge>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">مقاسات الورق</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">حجم الورق:</span>
                          <Badge>A4</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">الهوامش:</span>
                          <Badge variant="outline">2.5 سم</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">عدد الصفحات:</span>
                          <Badge>100-300 صفحة</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  <Button onClick={() => safeOpen('https://scu.eg')} className="mt-6">
                    <ExternalLink className="h-4 w-4 ml-2" />
                    زيارة المجلس الأعلى للجامعات
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div id="charts">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-emerald-600" />
                    الرسومات البيانية والجداول
                  </CardTitle>
                  <CardDescription>تحويل البيانات إلى رسومات بيانية احترافية</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {['عمودي', 'دائري', 'خطي', 'مساحي'].map((type, i) => (
                      <Card key={i} className="p-4 text-center hover:border-primary/50 cursor-pointer">
                        <BarChart3 className="h-8 w-8 mx-auto mb-2 text-emerald-600" />
                        <p className="font-medium">{type}</p>
                      </Card>
                    ))}
                  </div>
                  <Textarea placeholder="أدخل البيانات أو ارفع ملف Excel للحصول على رسوم بيانية..."
                    className="min-h-[100px] mb-4" />
                  <div className="flex gap-2">
                    <Button><Upload className="h-4 w-4 ml-2" />رفع ملف</Button>
                    <Button variant="outline"><BarChart3 className="h-4 w-4 ml-2" />إنشاء رسم</Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Images Section */}
            <div id="images">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="h-5 w-5 text-pink-600" />
                    اقتراح صور موثقة للبحث
                  </CardTitle>
                  <CardDescription>صور من مصادر موثوقة مع تراخيص واضحة</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    {[
                      { name: 'Unsplash', url: 'https://unsplash.com', license: 'مجاني' },
                      { name: 'Pexels', url: 'https://www.pexels.com', license: 'مجاني' },
                      { name: 'Pixabay', url: 'https://pixabay.com', license: 'CC0' },
                      { name: 'Wikimedia', url: 'https://commons.wikimedia.org', license: 'CC' },
                      { name: 'NASA Images', url: 'https://images.nasa.gov', license: 'مجاني' },
                      { name: 'Wellcome Collection', url: 'https://wellcomecollection.org', license: 'CC BY' },
                    ].map((source, i) => (
                      <Card key={i} className="p-3 cursor-pointer hover:border-primary/50"
                        onClick={() => safeOpen(source.url)}>
                        <h4 className="font-medium">{source.name}</h4>
                        <p className="text-sm text-muted-foreground">الترخيص: {source.license}</p>
                      </Card>
                    ))}
                  </div>
                  <Alert>
                    <Info className="h-4 w-4" />
                    <p className="text-sm">جميع هذه المصادر توفر صوراً مجانية للاستخدام الأكاديمي مع ذكر المصدر.</p>
                  </Alert>
                </CardContent>
              </Card>
            </div>

            {/* Presentation Section */}
            <div id="presentation">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Presentation className="h-5 w-5 text-purple-600" />
                    إنشاء العروض التقديمية العلمية
                  </CardTitle>
                  <CardDescription>إنشاء عرض تقديمي احترافي بأحدث الطرق العالمية</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {['الرسالة كاملة', 'البحث كامل', 'خطة البحث'].map((type, i) => (
                      <Card key={i} className="p-4 text-center hover:border-primary/50 cursor-pointer">
                        <FileText className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                        <p className="font-medium">{type}</p>
                      </Card>
                    ))}
                  </div>
                  <Input placeholder="أدخل عنوان البحث..." className="mb-4" />
                  <div className="flex gap-2">
                    <Button><Presentation className="h-4 w-4 ml-2" />إنشاء عرض</Button>
                    <Button variant="outline"><Download className="h-4 w-4 ml-2" />تحميل PowerPoint</Button>
                  </div>
                </CardContent>
              </Card>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <span className="font-bold gradient-text">مساعد الباحث</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} مساعد الباحث - جميع الحقوق محفوظة
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            منصة متكاملة لمساعدة الباحثين في جميع مراحل البحث العلمي
          </p>
        </div>
      </footer>
    </div>
  );
}
