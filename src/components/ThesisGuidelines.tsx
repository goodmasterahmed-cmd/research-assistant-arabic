'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FileText,
  Loader2,
  Search,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Globe,
  Building,
  BookOpen,
  Type,
  Ruler,
  Layers,
  Quote,
  Info,
  MapPin,
  GraduationCap,
  Filter,
  Bell,
  Calendar,
  Newspaper,
  Landmark,
  ArrowLeft,
  AlertCircle as LucideAlert,
} from 'lucide-react';

interface Specialization {
  name: string;
  nameEn: string;
}

interface Faculty {
  name: string;
  nameEn: string;
  specializationsCount?: number;
  specializations?: Specialization[];
}

interface University {
  id: string;
  name: string;
  nameEn: string;
  type: string;
  facultiesCount?: number;
}

interface Guidelines {
  font: {
    mainText: string;
    mainTextArabic: string;
    mainTextSize: number;
    headings: string;
    headingsArabic: string;
    headingSize: number;
    footnotes: string;
    footnotesArabic: string;
    footnoteSize: number;
  };
  paper: {
    size: string;
    width: number;
    height: number;
    marginTop: number;
    marginBottom: number;
    marginLeft: number;
    marginRight: number;
  };
  thesis: {
    minPages: number;
    maxPages: number;
    chapters: number;
    lineSpacing: number;
    paragraphSpacing: number;
    bindingMargin: number;
  };
  margins: {
    headerFromTop: number;
    footerFromBottom: number;
    gutterPosition: string;
  };
  references: {
    style: string;
    language: string;
  };
}

interface SCUDecision {
  title: string;
  url: string;
  date: string;
  summary: string;
  type: string;
  keywords: string[];
}

interface SCUUpdate {
  lastChecked: string;
  decisions: SCUDecision[];
  guides: SCUDecision[];
  news: SCUDecision[];
  latestRegulations: SCUDecision[];
}

interface SCUGuide {
  title: string;
  url: string;
  description: string;
  type: string;
}

export default function ThesisGuidelines() {
  const [countries, setCountries] = useState<string[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedUniversityId, setSelectedUniversityId] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  
  const [universityInfo, setUniversityInfo] = useState<any>(null);
  const [guidelines, setGuidelines] = useState<Guidelines | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [totalUniversities, setTotalUniversities] = useState(0);
  const [filterType, setFilterType] = useState<string>('');
  
  // SCU Updates states
  const [scuUpdates, setScuUpdates] = useState<SCUUpdate | null>(null);
  const [scuGuides, setScuGuides] = useState<SCUGuide[]>([]);
  const [isLoadingSCU, setIsLoadingSCU] = useState(false);
  const [showSCUSection, setShowSCUSection] = useState(true);

  // تحميل الدول عند بدء التشغيل
  useEffect(() => {
    fetch('/api/thesis-guidelines')
      .then(res => res.json())
      .then(data => {
        setCountries(data.countries || []);
        setTotalUniversities(data.totalUniversities || 0);
      })
      .catch(console.error);
  }, []);

  // تحميل تحديثات المجلس الأعلى للجامعات
  useEffect(() => {
    fetchSCUUpdates();
    fetchSCUGuides();
  }, []);

  const fetchSCUUpdates = async () => {
    setIsLoadingSCU(true);
    try {
      const response = await fetch('/api/scu-updates?action=latest');
      const data = await response.json();
      setScuUpdates(data);
    } catch (error) {
      console.error('Error fetching SCU updates:', error);
    } finally {
      setIsLoadingSCU(false);
    }
  };

  const fetchSCUGuides = async () => {
    try {
      const response = await fetch('/api/scu-updates?action=guides');
      const data = await response.json();
      setScuGuides(data.guides || []);
    } catch (error) {
      console.error('Error fetching SCU guides:', error);
    }
  };

  // تحميل الجامعات عند اختيار الدولة
  useEffect(() => {
    if (selectedCountry) {
      setIsLoading(true);
      fetch(`/api/thesis-guidelines?country=${encodeURIComponent(selectedCountry)}`)
        .then(res => res.json())
        .then(data => {
          setUniversities(data.universities || []);
          setFaculties([]);
          setSpecializations([]);
          setSelectedUniversityId('');
          setSelectedFaculty('');
          setSelectedSpecialization('');
          setGuidelines(null);
          setUniversityInfo(null);
        })
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }
  }, [selectedCountry]);

  // تحميل الكليات عند اختيار الجامعة
  useEffect(() => {
    if (selectedCountry && selectedUniversityId) {
      setIsLoading(true);
      fetch(`/api/thesis-guidelines?country=${encodeURIComponent(selectedCountry)}&universityId=${encodeURIComponent(selectedUniversityId)}`)
        .then(res => res.json())
        .then(data => {
          setFaculties(data.faculties || []);
          setUniversityInfo(data.university);
          if (data.defaultGuidelines) {
            setGuidelines(data.defaultGuidelines);
          }
          setSpecializations([]);
          setSelectedFaculty('');
          setSelectedSpecialization('');
        })
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }
  }, [selectedCountry, selectedUniversityId]);

  // تحميل التخصصات والتعليمات عند اختيار الكلية
  useEffect(() => {
    if (selectedCountry && selectedUniversityId && selectedFaculty) {
      setIsLoading(true);
      fetch(`/api/thesis-guidelines?country=${encodeURIComponent(selectedCountry)}&universityId=${encodeURIComponent(selectedUniversityId)}&faculty=${encodeURIComponent(selectedFaculty)}`)
        .then(res => res.json())
        .then(data => {
          setSpecializations(data.specializations || []);
          if (data.guidelines) {
            setGuidelines(data.guidelines);
          }
          setSelectedSpecialization('');
        })
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }
  }, [selectedCountry, selectedUniversityId, selectedFaculty]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setSearchResults([]);
    
    try {
      const response = await fetch('/api/thesis-guidelines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'search',
          searchQuery,
        }),
      });
      
      const data = await response.json();
      setSearchResults(data.results || []);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const resetSelection = () => {
    setSelectedCountry('');
    setSelectedUniversityId('');
    setSelectedFaculty('');
    setSelectedSpecialization('');
    setGuidelines(null);
    setUniversityInfo(null);
    setSearchResults([]);
    setSearchQuery('');
  };

  const handleSearchResultClick = (result: any) => {
    setSelectedCountry(result.country);
    setSelectedUniversityId(result.id);
    setSearchResults([]);
    setSearchQuery('');
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'حكومية':
        return 'bg-blue-500';
      case 'خاصة':
        return 'bg-amber-500';
      case 'أهلية':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  // الأدلة الرسمية الثابتة للمجلس الأعلى للجامعات
  const officialSCUGuides: SCUGuide[] = [
    {
      title: 'دليل معادلات الدرجات العلمية 2024',
      url: 'https://scu.eg/download/guide-to-equivalence-of-academic-degrees-2024',
      description: 'دليل رسمي لمعادلة الدرجات العلمية الممنوحة من الخارج',
      type: 'equivalence',
    },
    {
      title: 'دليل البرامج الجديدة 2024-2025',
      url: 'https://scu.eg/download/guide-to-new-programs-at-egyptian-public-universities-2024-2025',
      description: 'دليل البرامج الأكاديمية الجديدة بالجامعات الحكومية',
      type: 'programs',
    },
    {
      title: 'اللائحة الموحدة للدراسات العليا',
      url: 'https://scu.eg',
      description: 'اللائحة التنظيمية الموحدة لدراسات الماجستير والدكتوراه',
      type: 'regulations',
    },
  ];

  return (
    <section id="thesis-guidelines" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-indigo-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                <FileText className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-xl">تعليمات كتابة الرسائل العلمية</CardTitle>
                <CardDescription>
                  اختر الدولة والجامعة والكلية والتخصص للحصول على تعليمات التنسيق والخطوط والمقاسات المعتمدة
                </CardDescription>
              </div>
              <Badge variant="secondary" className="text-sm">
                {totalUniversities} جامعة
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="ابحث عن جامعة أو كلية أو تخصص..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-11 pr-10 pl-4 rounded-md border bg-background"
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <Button onClick={handleSearch} disabled={isSearching}>
                  {isSearching ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {/* Search Results */}
              {searchResults.length > 0 && (
                <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
                  {searchResults.map((result) => (
                    <Card 
                      key={result.id} 
                      className="cursor-pointer hover:border-primary/50 transition-colors"
                      onClick={() => handleSearchResultClick(result)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{result.name}</h4>
                            <p className="text-sm text-muted-foreground">{result.nameEn} - {result.country}</p>
                            {result.matchedFaculties?.length > 0 && (
                              <p className="text-xs text-primary mt-1">
                                الكليات المطابقة: {result.matchedFaculties.map((f: any) => f.name).join('، ')}
                              </p>
                            )}
                          </div>
                          <Badge className={getTypeBadgeColor(result.type)}>{result.type}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Selection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {/* Country Selection */}
              <Card className="hover:border-primary/50 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className="h-5 w-5 text-primary" />
                    <label className="text-sm font-medium">الدولة</label>
                  </div>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="اختر الدولة" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* University Selection */}
              <Card className={`hover:border-primary/50 transition-colors ${!selectedCountry ? 'opacity-50' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Building className="h-5 w-5 text-primary" />
                    <label className="text-sm font-medium">الجامعة</label>
                  </div>
                  <Select 
                    value={selectedUniversityId} 
                    onValueChange={setSelectedUniversityId}
                    disabled={!selectedCountry}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder={universities.length > 0 ? `${universities.length} جامعة` : "اختر الدولة أولاً"} />
                    </SelectTrigger>
                    <SelectContent>
                      {universities.map((uni) => (
                        <SelectItem key={uni.id} value={uni.id}>
                          {uni.name} ({uni.type})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Faculty Selection */}
              <Card className={`hover:border-primary/50 transition-colors ${!selectedUniversityId ? 'opacity-50' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <label className="text-sm font-medium">الكلية</label>
                  </div>
                  <Select 
                    value={selectedFaculty} 
                    onValueChange={setSelectedFaculty}
                    disabled={!selectedUniversityId}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder={faculties.length > 0 ? `${faculties.length} كلية` : "اختر الجامعة أولاً"} />
                    </SelectTrigger>
                    <SelectContent>
                      {faculties.map((fac) => (
                        <SelectItem key={fac.name} value={fac.name}>
                          {fac.name}{fac.specializationsCount ? ` (${fac.specializationsCount} تخصص)` : ''}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Specialization Selection */}
              <Card className={`hover:border-primary/50 transition-colors ${!selectedFaculty ? 'opacity-50' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    <label className="text-sm font-medium">التخصص</label>
                  </div>
                  <Select 
                    value={selectedSpecialization} 
                    onValueChange={setSelectedSpecialization}
                    disabled={!selectedFaculty || specializations.length === 0}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder={specializations.length > 0 ? `${specializations.length} تخصص` : "اختياري"} />
                    </SelectTrigger>
                    <SelectContent>
                      {specializations.map((spec) => (
                        <SelectItem key={spec.name} value={spec.name}>
                          {spec.name} ({spec.nameEn})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            </div>

            {/* Reset Button */}
            {(selectedCountry || selectedUniversityId || selectedFaculty) && (
              <Button variant="outline" onClick={resetSelection} className="mb-6">
                <RefreshCw className="h-4 w-4 ml-2" />
                إعادة التعيين
              </Button>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="text-center py-12">
                <Loader2 className="h-12 w-12 mx-auto animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">جاري تحميل البيانات...</p>
              </div>
            )}

            {/* Guidelines Display */}
            {guidelines && !isLoading && (
              <div className="space-y-6">
                <Alert className="border-green-200 bg-green-50 dark:bg-green-950/20">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertTitle className="text-green-700 dark:text-green-400">
                    تم تحميل التعليمات بنجاح
                  </AlertTitle>
                  <AlertDescription className="text-green-600 dark:text-green-300">
                    {universityInfo?.name} {selectedFaculty && `- ${selectedFaculty}`} {selectedSpecialization && `- ${selectedSpecialization}`}
                  </AlertDescription>
                </Alert>

                {/* Font Guidelines */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Type className="h-5 w-5 text-blue-500" />
                      تعليمات الخطوط
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Main Text */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">المتن الرئيسي</h4>
                        <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">خط النص العربي:</span>
                            <Badge variant="outline">{guidelines.font.mainTextArabic}</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">خط النص الإنجليزي:</span>
                            <Badge variant="outline">{guidelines.font.mainText}</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">حجم الخط:</span>
                            <Badge>{guidelines.font.mainTextSize} نقطة</Badge>
                          </div>
                        </div>
                      </div>

                      {/* Headings */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">العناوين</h4>
                        <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">خط العناوين العربية:</span>
                            <Badge variant="outline">{guidelines.font.headingsArabic}</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">خط العناوين الإنجليزية:</span>
                            <Badge variant="outline">{guidelines.font.headings}</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">حجم الخط:</span>
                            <Badge>{guidelines.font.headingSize} نقطة</Badge>
                          </div>
                        </div>
                      </div>

                      {/* Footnotes */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">الهوامش</h4>
                        <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">خط الهوامش العربي:</span>
                            <Badge variant="outline">{guidelines.font.footnotesArabic}</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">خط الهوامش الإنجليزي:</span>
                            <Badge variant="outline">{guidelines.font.footnotes}</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">حجم الخط:</span>
                            <Badge>{guidelines.font.footnoteSize} نقطة</Badge>
                          </div>
                        </div>
                      </div>

                      {/* Spacing */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">المسافات</h4>
                        <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">تباعد الأسطر:</span>
                            <Badge>{guidelines.thesis.lineSpacing}</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">تباعد الفقرات:</span>
                            <Badge>{guidelines.thesis.paragraphSpacing}</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Paper Guidelines */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Ruler className="h-5 w-5 text-purple-500" />
                      مقاسات الورق والهوامش
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Paper Size */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">حجم الورق</h4>
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <div className="flex items-center justify-center gap-4">
                            <div className="w-24 h-32 border-2 border-dashed border-primary rounded flex items-center justify-center">
                              <div className="text-center">
                                <p className="font-bold text-lg">{guidelines.paper.size}</p>
                                <p className="text-xs text-muted-foreground">
                                  {guidelines.paper.width} × {guidelines.paper.height} سم
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Margins */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">الهوامش (سم)</h4>
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">الهامش العلوي:</span>
                              <Badge variant="outline">{guidelines.paper.marginTop} سم</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">الهامش السفلي:</span>
                              <Badge variant="outline">{guidelines.paper.marginBottom} سم</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">الهامش الأيسر:</span>
                              <Badge variant="outline">{guidelines.paper.marginLeft} سم</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">الهامش الأيمن:</span>
                              <Badge variant="outline">{guidelines.paper.marginRight} سم</Badge>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Additional Margins */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">إعدادات إضافية</h4>
                        <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">هامش التجليد:</span>
                            <Badge variant="outline">{guidelines.thesis.bindingMargin} سم</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">موضع الترقيم:</span>
                            <Badge variant="outline">{guidelines.margins.gutterPosition === 'left' ? 'يسار' : 'يمين'}</Badge>
                          </div>
                        </div>
                      </div>

                      {/* Header/Footer */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">الترويسة والتذييل</h4>
                        <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">بعد الترويسة:</span>
                            <Badge variant="outline">{guidelines.margins.headerFromTop} سم</Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">بعد التذييل:</span>
                            <Badge variant="outline">{guidelines.margins.footerFromBottom} سم</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Thesis Structure */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Layers className="h-5 w-5 text-amber-500" />
                      هيكل الرسالة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-muted/30 rounded-lg text-center">
                        <p className="text-2xl font-bold text-primary">{guidelines.thesis.minPages} - {guidelines.thesis.maxPages}</p>
                        <p className="text-sm text-muted-foreground">صفحة</p>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-lg text-center">
                        <p className="text-2xl font-bold text-primary">{guidelines.thesis.chapters}</p>
                        <p className="text-sm text-muted-foreground">فصول</p>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-lg text-center">
                        <p className="text-2xl font-bold text-primary">{guidelines.references.style}</p>
                        <p className="text-sm text-muted-foreground">نمط التوثيق</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* References Style */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Quote className="h-5 w-5 text-teal-500" />
                      التوثيق والمراجع
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-muted/30 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">نمط التوثيق:</span>
                          <Badge className="bg-teal-500">{guidelines.references.style}</Badge>
                        </div>
                      </div>
                      <div className="p-4 bg-muted/30 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">لغة المراجع:</span>
                          <Badge variant="outline">{guidelines.references.language}</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Summary */}
                <Card className="bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200">
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <Info className="h-4 w-4 text-indigo-500" />
                      ملخص سريع
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">حجم الورق:</span>
                        <span className="font-medium mr-1">{guidelines.paper.size}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">حجم الخط:</span>
                        <span className="font-medium mr-1">{guidelines.font.mainTextSize}pt</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">تباعد الأسطر:</span>
                        <span className="font-medium mr-1">{guidelines.thesis.lineSpacing}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">نمط التوثيق:</span>
                        <span className="font-medium mr-1">{guidelines.references.style}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Empty State */}
            {!guidelines && !isLoading && (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">اختر الدولة والجامعة للحصول على التعليمات</p>
                <p className="text-sm mt-1">أو ابحث عن جامعة أو كلية أو تخصص معين</p>
              </div>
            )}

            {/* SCU Updates Section - تحديثات المجلس الأعلى للجامعات */}
            {showSCUSection && (
              <div className="mt-8 pt-6 border-t">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Landmark className="h-5 w-5 text-primary" />
                    تحديثات المجلس الأعلى للجامعات
                  </h3>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      آخر تحديث: {scuUpdates?.lastChecked ? new Date(scuUpdates.lastChecked).toLocaleDateString('ar-EG') : '---'}
                    </Badge>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={fetchSCUUpdates}
                      disabled={isLoadingSCU}
                    >
                      {isLoadingSCU ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <RefreshCw className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* SCU Official Links */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <a 
                    href="https://scu.eg" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 hover:border-blue-400 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Globe className="h-8 w-8 text-blue-500" />
                      <div>
                        <h4 className="font-medium">الموقع الرسمي</h4>
                        <p className="text-sm text-muted-foreground">scu.eg</p>
                      </div>
                      <ArrowLeft className="h-4 w-4 mr-auto text-blue-500" />
                    </div>
                  </a>

                  <a 
                    href="https://scu.eg/news" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 hover:border-green-400 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Newspaper className="h-8 w-8 text-green-500" />
                      <div>
                        <h4 className="font-medium">أخبار المجلس</h4>
                        <p className="text-sm text-muted-foreground">آخر القرارات</p>
                      </div>
                      <ArrowLeft className="h-4 w-4 mr-auto text-green-500" />
                    </div>
                  </a>

                  <a 
                    href="https://scu.eg/%D9%85%D8%B7%D8%A8%D9%88%D8%B9%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%B3-%D8%A7%D9%84%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D8%A9" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 hover:border-amber-400 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-amber-500" />
                      <div>
                        <h4 className="font-medium">المطبوعات الإلكترونية</h4>
                        <p className="text-sm text-muted-foreground">أدلة ومنشورات</p>
                      </div>
                      <ArrowLeft className="h-4 w-4 mr-auto text-amber-500" />
                    </div>
                  </a>
                </div>

                {/* Latest Decisions */}
                {isLoadingSCU ? (
                  <div className="text-center py-8">
                    <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary mb-2" />
                    <p className="text-sm text-muted-foreground">جاري تحميل القرارات...</p>
                  </div>
                ) : scuUpdates?.decisions && scuUpdates.decisions.length > 0 ? (
                  <div className="space-y-4">
                    <h4 className="font-medium flex items-center gap-2">
                      <Bell className="h-4 w-4 text-amber-500" />
                      آخر القرارات والتوجيهات
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {scuUpdates.decisions.slice(0, 6).map((decision, index) => (
                        <a
                          key={index}
                          href={decision.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors group"
                        >
                          <div className="flex items-start gap-2">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <h5 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">
                                {decision.title}
                              </h5>
                              {decision.summary && (
                                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                  {decision.summary}
                                </p>
                              )}
                              {decision.date && (
                                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {decision.date}
                                </p>
                              )}
                            </div>
                            <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary flex-shrink-0" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      لا توجد قرارات جديدة حالياً. يمكنك زيارة الموقع الرسمي للمجلس الأعلى للجامعات للاطلاع على جميع القرارات.
                    </AlertDescription>
                  </Alert>
                )}

                {/* Official Guides */}
                {officialSCUGuides.length > 0 && (
                  <div className="mt-6 space-y-4">
                    <h4 className="font-medium flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-teal-500" />
                      الأدلة الرسمية
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {officialSCUGuides.map((guide, index) => (
                        <a
                          key={index}
                          href={guide.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-teal-50 dark:bg-teal-950/20 rounded-lg border border-teal-200 hover:border-teal-400 transition-colors"
                        >
                          <div className="flex items-start gap-2">
                            <FileText className="h-5 w-5 text-teal-500 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-sm">{guide.title}</h5>
                              {guide.description && (
                                <p className="text-xs text-muted-foreground mt-1">
                                  {guide.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* SCU Info Alert */}
                <Alert className="mt-6 border-blue-200 bg-blue-50 dark:bg-blue-950/20">
                  <Landmark className="h-4 w-4 text-blue-500" />
                  <AlertTitle className="text-blue-700 dark:text-blue-400">ملاحظة مهمة</AlertTitle>
                  <AlertDescription className="text-blue-600 dark:text-blue-300">
                    القرارات والتعليمات المعروضة هنا مستمدة من الموقع الرسمي للمجلس الأعلى للجامعات (scu.eg).
                    يُنصح دائماً بالرجوع للمصدر الرسمي للتأكد من صحة البيانات وآخر التحديثات.
                    المجلس الأعلى للجامعات هو الجهة الوحيدة في مصر المخولة بمعادلة الدرجات العلمية.
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
