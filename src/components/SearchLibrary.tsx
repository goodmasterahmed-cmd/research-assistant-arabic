'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Search,
  ExternalLink,
  Loader2,
  Bookmark,
  Download,
  FileText,
  Globe,
  BookOpen,
  Database,
  Building2,
  GraduationCap,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  MapPin,
  Users,
  Calendar,
  Info,
  Sparkles,
} from 'lucide-react';

interface SearchResult {
  url: string;
  name: string;
  snippet: string;
  host_name: string;
  date?: string;
}

interface ThesisStatus {
  isRegistered: boolean;
  status: 'discussed' | 'in_progress' | 'not_studied' | 'unknown';
  title?: string;
  university?: string;
  faculty?: string;
  department?: string;
  year?: string;
  researcher?: string;
  degree?: string;
  source?: string;
  sourceUrl?: string;
}

const searchEngines = [
  { id: 'eulc', name: 'اتحاد مكتبات الجامعات المصرية', icon: <Building2 className="h-4 w-4" /> },
  { id: 'scholar', name: 'Google Scholar', icon: <Globe className="h-4 w-4" /> },
  { id: 'pubmed', name: 'PubMed', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'arxiv', name: 'arXiv', icon: <Database className="h-4 w-4" /> },
  { id: 'doaj', name: 'DOAJ', icon: <FileText className="h-4 w-4" /> },
];

const egyptianUniversities = [
  'جامعة القاهرة',
  'جامعة الإسكندرية',
  'جامعة عين شمس',
  'جامعة أسيوط',
  'جامعة طنطا',
  'جامعة المنصورة',
  'جامعة الزقازيق',
  'جامعة حلوان',
  'جامعة جنوب الوادي',
  'جامعة بنها',
  'جامعة كفر الشيخ',
  'جامعة سوهاج',
  'جامعة بني سويف',
  'جامعة الفيوم',
  'جامعة المنيا',
  'جامعة أسيوط',
  'جامعة أسوان',
  'جامعة السويس',
  'جامعة بورسعيد',
  'جامعة دمنهور',
];

export default function SearchLibrary() {
  const [query, setQuery] = useState('');
  const [selectedEngine, setSelectedEngine] = useState('eulc');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [savedRefs, setSavedRefs] = useState<SearchResult[]>([]);
  const [activeTab, setActiveTab] = useState('search');
  const [thesisStatus, setThesisStatus] = useState<ThesisStatus | null>(null);
  const [isCheckingThesis, setIsCheckingThesis] = useState(false);

  // Safe window.open helper
  const safeOpen = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank');
    }
  };

  // Safe clipboard helper
  const safeCopy = async (text: string) => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setThesisStatus(null);
    
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, engine: selectedEngine }),
      });
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const checkThesisStatus = async () => {
    if (!query.trim()) return;
    setIsCheckingThesis(true);
    setThesisStatus(null);
    
    try {
      const response = await fetch('/api/thesis-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: query }),
      });
      const data = await response.json();
      setThesisStatus(data);
    } catch (error) {
      console.error('Thesis check error:', error);
      setThesisStatus({
        isRegistered: false,
        status: 'unknown',
      });
    } finally {
      setIsCheckingThesis(false);
    }
  };

  const handleSearchAndCheck = async () => {
    await handleSearch();
    await checkThesisStatus();
  };

  const saveReference = (result: SearchResult) => {
    if (!savedRefs.find(r => r.url === result.url)) {
      setSavedRefs([...savedRefs, result]);
    }
  };

  const formatCitation = (result: SearchResult, format: string) => {
    const title = result.name;
    const url = result.url;
    const date = result.date || 'n.d.';
    
    switch (format) {
      case 'apa':
        return `${title}. (${date}). Retrieved from ${url}`;
      case 'mla':
        return `"${title}." Web. ${date}. <${url}>.`;
      case 'chicago':
        return `"${title}." Accessed ${date}. ${url}.`;
      default:
        return title;
    }
  };

  const copyCitation = (result: SearchResult, format: string) => {
    const citation = formatCitation(result, format);
    safeCopy(citation);
  };

  const getStatusInfo = (status: ThesisStatus['status']) => {
    switch (status) {
      case 'discussed':
        return {
          label: 'تمت مناقشتها',
          color: 'text-green-600',
          bgColor: 'bg-green-100 dark:bg-green-950/30',
          borderColor: 'border-green-200',
          icon: <CheckCircle className="h-5 w-5 text-green-600" />,
          description: 'هذا الموضوع تم تسجيله كرسالة علمية ومناقشتها بالفعل',
        };
      case 'in_progress':
        return {
          label: 'قيد الدراسة',
          color: 'text-amber-600',
          bgColor: 'bg-amber-100 dark:bg-amber-950/30',
          borderColor: 'border-amber-200',
          icon: <Clock className="h-5 w-5 text-amber-600" />,
          description: 'هذا الموضوع مسجل كرسالة علمية ولا تزال قيد الدراسة',
        };
      case 'not_studied':
        return {
          label: 'لم يُدرس من قبل',
          color: 'text-blue-600',
          bgColor: 'bg-blue-100 dark:bg-blue-950/30',
          borderColor: 'border-blue-200',
          icon: <Sparkles className="h-5 w-5 text-blue-600" />,
          description: 'لم يتم العثور على رسائل علمية مسجلة بهذا العنوان - يمكنك تسجيله!',
        };
      default:
        return {
          label: 'غير معروف',
          color: 'text-gray-600',
          bgColor: 'bg-gray-100 dark:bg-gray-950/30',
          borderColor: 'border-gray-200',
          icon: <AlertTriangle className="h-5 w-5 text-gray-600" />,
          description: 'لم يتم التحقق من حالة هذا الموضوع',
        };
    }
  };

  const openEULC = () => {
    safeOpen('https://srv3.eulc.edu.eg/eulc_v5/libraries/start.aspx');
  };

  return (
    <section id="search" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-teal-500/10 to-transparent border-b">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600">
                  <Search className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl">البحث في المكتبات والرسائل العلمية</CardTitle>
                  <CardDescription>
                    ابحث في المكتبات العالمية وتحقق من تسجيل العناوين كرسائل علمية
                  </CardDescription>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={openEULC}
                className="hidden md:flex items-center gap-2"
              >
                <Building2 className="h-4 w-4" />
                فتح اتحاد المكتبات المصرية
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {/* EULC Highlight */}
            <Alert className="mb-6 border-teal-200 bg-teal-50 dark:bg-teal-950/20">
              <Building2 className="h-4 w-4 text-teal-600" />
              <AlertTitle className="text-teal-700 dark:text-teal-400">اتحاد مكتبات الجامعات المصرية</AlertTitle>
              <AlertDescription className="text-sm text-teal-600 dark:text-teal-300">
                يمكنك البحث في قاعدة بيانات الرسائل العلمية المصرية مباشرة. 
                عند البحث عن عنوان، سيتم التحقق تلقائياً من إذا كان مسجلاً كرسالة علمية.
                <Button 
                  variant="link" 
                  className="p-0 h-auto mr-1 text-teal-700 dark:text-teal-400"
                  onClick={openEULC}
                >
                  زيارة الموقع الرسمي
                  <ExternalLink className="h-3 w-3 mr-1" />
                </Button>
              </AlertDescription>
            </Alert>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="search">البحث والتحقق</TabsTrigger>
                <TabsTrigger value="saved">
                  المراجع المحفوظة
                  {savedRefs.length > 0 && (
                    <Badge variant="secondary" className="mr-2">
                      {savedRefs.length}
                    </Badge>
                  )}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="search">
                <div className="space-y-4 mb-6">
                  {/* Search Input */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <Input
                        placeholder="أدخل عنوان البحث أو الرسالة العلمية للتحقق من تسجيلها..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearchAndCheck()}
                        className="h-12"
                      />
                    </div>
                    <Select value={selectedEngine} onValueChange={setSelectedEngine}>
                      <SelectTrigger className="w-full sm:w-52 h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {searchEngines.map((engine) => (
                          <SelectItem key={engine.id} value={engine.id}>
                            <div className="flex items-center gap-2">
                              {engine.icon}
                              {engine.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      size="lg"
                      onClick={handleSearchAndCheck}
                      disabled={isLoading || isCheckingThesis || !query.trim()}
                      className="h-12 min-w-[160px]"
                    >
                      {(isLoading || isCheckingThesis) ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <Search className="h-4 w-4 ml-2" />
                          بحث وتحقق
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Quick Links */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={openEULC}
                    >
                      <Building2 className="h-4 w-4 ml-2" />
                      اتحاد المكتبات المصرية
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => safeOpen('https://scholar.google.com')}
                    >
                      <Globe className="h-4 w-4 ml-2" />
                      Google Scholar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => safeOpen('https://www.ncbi.nlm.nih.gov/pmc/')}
                    >
                      <BookOpen className="h-4 w-4 ml-2" />
                      PubMed Central
                    </Button>
                  </div>
                </div>

                {/* Thesis Status Check Result */}
                {(thesisStatus || isCheckingThesis) && (
                  <div className="mb-6">
                    {isCheckingThesis ? (
                      <Card className="border-dashed">
                        <CardContent className="p-6 text-center">
                          <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary mb-3" />
                          <p className="text-muted-foreground">جاري التحقق من تسجيل العنوان في قاعدة بيانات الرسائل العلمية...</p>
                        </CardContent>
                      </Card>
                    ) : thesisStatus && (
                      <Card className={`${getStatusInfo(thesisStatus.status).borderColor} border-2`}>
                        <CardContent className="p-6">
                          <div className={`flex items-start gap-4 ${getStatusInfo(thesisStatus.status).bgColor} p-4 rounded-lg`}>
                            {getStatusInfo(thesisStatus.status).icon}
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className={`font-semibold ${getStatusInfo(thesisStatus.status).color}`}>
                                  حالة الموضوع: {getStatusInfo(thesisStatus.status).label}
                                </h3>
                              </div>
                              <p className="text-sm text-muted-foreground mb-4">
                                {getStatusInfo(thesisStatus.status).description}
                              </p>

                              {thesisStatus.isRegistered && (
                                <div className="space-y-3">
                                  {thesisStatus.title && (
                                    <div className="flex items-start gap-2">
                                      <FileText className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                                      <div>
                                        <p className="text-xs text-muted-foreground">عنوان الرسالة</p>
                                        <p className="font-medium">{thesisStatus.title}</p>
                                      </div>
                                    </div>
                                  )}
                                  
                                  {thesisStatus.researcher && (
                                    <div className="flex items-start gap-2">
                                      <Users className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                                      <div>
                                        <p className="text-xs text-muted-foreground">الباحث</p>
                                        <p className="font-medium">{thesisStatus.researcher}</p>
                                      </div>
                                    </div>
                                  )}

                                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    {thesisStatus.university && (
                                      <div className="flex items-start gap-2">
                                        <GraduationCap className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                                        <div>
                                          <p className="text-xs text-muted-foreground">الجامعة</p>
                                          <p className="font-medium text-sm">{thesisStatus.university}</p>
                                        </div>
                                      </div>
                                    )}
                                    {thesisStatus.faculty && (
                                      <div className="flex items-start gap-2">
                                        <Building2 className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                                        <div>
                                          <p className="text-xs text-muted-foreground">الكلية</p>
                                          <p className="font-medium text-sm">{thesisStatus.faculty}</p>
                                        </div>
                                      </div>
                                    )}
                                    {thesisStatus.department && (
                                      <div className="flex items-start gap-2">
                                        <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                                        <div>
                                          <p className="text-xs text-muted-foreground">القسم</p>
                                          <p className="font-medium text-sm">{thesisStatus.department}</p>
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-4 mt-3">
                                    {thesisStatus.degree && (
                                      <Badge variant="secondary">{thesisStatus.degree}</Badge>
                                    )}
                                    {thesisStatus.year && (
                                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                        <Calendar className="h-4 w-4" />
                                        {thesisStatus.year}
                                      </div>
                                    )}
                                  </div>

                                  {thesisStatus.sourceUrl && (
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="mt-3"
                                      onClick={() => safeOpen(thesisStatus.sourceUrl)}
                                    >
                                      <ExternalLink className="h-4 w-4 ml-2" />
                                      عرض تفاصيل الرسالة في {thesisStatus.source || 'المصدر'}
                                    </Button>
                                  )}
                                </div>
                              )}

                              {thesisStatus.status === 'not_studied' && (
                                <Alert className="mt-4 border-blue-200 bg-blue-50 dark:bg-blue-950/20">
                                  <Info className="h-4 w-4 text-blue-600" />
                                  <AlertDescription className="text-sm">
                                    <strong>فرصة ممتازة!</strong> يمكنك تسجيل هذا الموضوع كرسالة علمية. 
                                    تواصل مع القسم المناسب في الجامعة للاستفسار عن إجراءات التسجيل.
                                  </AlertDescription>
                                </Alert>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                )}

                {/* Search Results */}
                {results.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      نتائج البحث ({results.length})
                    </h3>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {results.map((result, index) => (
                        <Card key={index} className="hover:border-primary/30 transition-colors">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <a
                                  href={result.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-medium text-primary hover:underline line-clamp-2"
                                >
                                  {result.name}
                                </a>
                                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                  {result.snippet}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant="outline" className="text-xs">
                                    {result.host_name}
                                  </Badge>
                                  {result.date && (
                                    <span className="text-xs text-muted-foreground">
                                      {result.date}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => saveReference(result)}
                                  title="حفظ المرجع"
                                >
                                  <Bookmark className="h-4 w-4" />
                                </Button>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button size="icon" variant="ghost" title="نسخ الاستشهاد">
                                      <Download className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent>
                                    <DropdownMenuItem onClick={() => copyCitation(result, 'apa')}>
                                      نسخ بتنسيق APA
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => copyCitation(result, 'mla')}>
                                      نسخ بتنسيق MLA
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => copyCitation(result, 'chicago')}>
                                      نسخ بتنسيق Chicago
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => safeOpen(result.url)}
                                  title="فتح الرابط"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {!isLoading && !isCheckingThesis && results.length === 0 && !thesisStatus && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Search className="h-12 w-12 mx-auto mb-4 opacity-20" />
                    <p className="text-lg font-medium">أدخل عنوان البحث للتحقق والبحث</p>
                    <p className="text-sm mt-1">سيتم التحقق من تسجيل العنوان كرسالة علمية والبحث في المصادر</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="saved">
                {savedRefs.length > 0 ? (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {savedRefs.map((result, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <a
                                href={result.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-primary hover:underline line-clamp-2"
                              >
                                {result.name}
                              </a>
                              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                {result.snippet}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button size="sm" variant="outline">
                                    <Download className="h-4 w-4 ml-2" />
                                    تصدير
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                  <DropdownMenuItem onClick={() => copyCitation(result, 'apa')}>
                                    نسخ APA
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => copyCitation(result, 'mla')}>
                                    نسخ MLA
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => copyCitation(result, 'chicago')}>
                                    نسخ Chicago
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => setSavedRefs(savedRefs.filter(r => r.url !== result.url))}
                              >
                                ×
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Bookmark className="h-12 w-12 mx-auto mb-4 opacity-20" />
                    <p>لم تقم بحفظ أي مراجع بعد</p>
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
