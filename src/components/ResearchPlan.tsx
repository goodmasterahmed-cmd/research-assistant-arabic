'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ClipboardList,
  Loader2,
  Copy,
  RefreshCw,
  CheckCircle,
  BookOpen,
  Target,
  Lightbulb,
  FileText,
  Calendar,
  Check,
  AlertCircle,
  BookMarked,
  ListOrdered,
  FileStack,
  Quote,
  Archive,
  TableOfContents,
  GraduationCap,
  PenLine,
  Download,
  Share2,
} from 'lucide-react';

const specialties = [
  { id: 'medicine', name: 'الطب والعلوم الصحية' },
  { id: 'engineering', name: 'الهندسة والتكنولوجيا' },
  { id: 'science', name: 'العلوم الطبيعية' },
  { id: 'arts', name: 'الآداب والعلوم الإنسانية' },
  { id: 'business', name: 'إدارة الأعمال والاقتصاد' },
  { id: 'education', name: 'التربية والتعليم' },
  { id: 'law', name: 'القانون والعلوم السياسية' },
  { id: 'agriculture', name: 'الزراعة والعلوم البيئية' },
  { id: 'it', name: 'تقنية المعلومات وعلوم الحاسب' },
  { id: 'social', name: 'العلوم الاجتماعية' },
];

const researchTypes = [
  { id: 'descriptive', name: 'وصفي' },
  { id: 'experimental', name: 'تجريبي' },
  { id: 'correlational', name: 'ارتباطي' },
  { id: 'qualitative', name: 'نوعي' },
  { id: 'mixed', name: 'منهج مختلط' },
  { id: 'historical', name: 'تاريخي' },
  { id: 'case_study', name: 'دراسة حالة' },
];

interface ResearchPlanData {
  title: string;
  titleEn?: string;
  introduction: {
    opening: string;
    context: string;
    importance: string;
    objectives: string;
  };
  literatureReview: {
    overview: string;
    arabicSources: string[];
    foreignSources: string[];
    previousStudies: {
      title: string;
      objective: string;
      methodology: string;
      results: string;
      gap: string;
    }[];
    researchGap: string;
  };
  chaptersCount: number;
  chaptersCountJustification: string;
  chapters: {
    number: number;
    title: string;
    points: string[];
    description: string;
  }[];
  conclusion: {
    summary: string;
    mainFindings: string[];
    recommendations: string[];
    futureResearch: string[];
  };
  appendices: {
    hasAppendices: boolean;
    items: {
      title: string;
      description: string;
    }[];
  };
  references: {
    style: string;
    arabicReferences: string[];
    foreignReferences: string[];
  };
  tableOfContents: {
    title: string;
    page: string;
  }[];
}

export default function ResearchPlan() {
  const [title, setTitle] = useState('');
  const [field, setField] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [researchType, setResearchType] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [plan, setPlan] = useState<ResearchPlanData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('structure');

  const canGenerate = title.trim() || field.trim() || specialty;

  const handleGeneratePlan = async () => {
    if (!canGenerate) {
      setError('يرجى إدخال عنوان البحث أو مجال البحث أو اختيار التخصص');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/research-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          title, 
          field, 
          specialty, 
          researchType, 
          additionalNotes 
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء إنشاء خطة البحث');
      }

      if (data.plan) {
        setPlan(data.plan);
        setActiveTab('structure');
      } else {
        throw new Error('لم يتم استلام خطة البحث');
      }
    } catch (err: any) {
      console.error('Plan generation error:', err);
      setError(err.message || 'حدث خطأ غير متوقع');
    } finally {
      setIsLoading(false);
    }
  };

  const copySection = (sectionName: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedSection(sectionName);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const copyFullPlan = () => {
    if (!plan) return;
    
    let fullPlan = `═══════════════════════════════════════════════════
              خطة البحث المقترحة
═══════════════════════════════════════════════════

【عنوان البحث】
${plan.title}
${plan.titleEn ? plan.titleEn : ''}

═══════════════════════════════════════════════════
【التقديم / المقدمة】
═══════════════════════════════════════════════════

الافتتاحية:
${plan.introduction?.opening || ''}

السياق العام:
${plan.introduction?.context || ''}

أهمية الدراسة:
${plan.introduction?.importance || ''}

أهداف المقدمة:
${plan.introduction?.objectives || ''}

═══════════════════════════════════════════════════
【دراسة تمهيدية للمصادر والمراجع】
═══════════════════════════════════════════════════

نظرة عامة:
${plan.literatureReview?.overview || ''}

المصادر العربية:
${plan.literatureReview?.arabicSources?.map((s, i) => `${i + 1}. ${s}`).join('\n') || ''}

المصادر الأجنبية:
${plan.literatureReview?.foreignSources?.map((s, i) => `${i + 1}. ${s}`).join('\n') || ''}

الفجوة البحثية:
${plan.literatureReview?.researchGap || ''}

═══════════════════════════════════════════════════
【عدد فصول الرسالة】
═══════════════════════════════════════════════════

عدد الفصول: ${plan.chaptersCount} فصول
التبرير: ${plan.chaptersCountJustification || ''}

═══════════════════════════════════════════════════
【الفصول والنقاط】
═══════════════════════════════════════════════════

${plan.chapters?.map((ch) => `
الفصل ${toArabicNumber(ch.number)}: ${ch.title}
─────────────────────────────────────
${ch.description}

النقاط الرئيسية:
${ch.points?.map((p, i) => `  ${i + 1}. ${p}`).join('\n') || ''}
`).join('\n') || ''}

═══════════════════════════════════════════════════
【الخاتمة】
═══════════════════════════════════════════════════

الملخص:
${plan.conclusion?.summary || ''}

النتائج الرئيسية:
${plan.conclusion?.mainFindings?.map((f, i) => `${i + 1}. ${f}`).join('\n') || ''}

التوصيات:
${plan.conclusion?.recommendations?.map((r, i) => `${i + 1}. ${r}`).join('\n') || ''}

الدراسات المستقبلية:
${plan.conclusion?.futureResearch?.map((f, i) => `${i + 1}. ${f}`).join('\n') || ''}

═══════════════════════════════════════════════════
【الملاحق】
═══════════════════════════════════════════════════

${plan.appendices?.hasAppendices ? plan.appendices?.items?.map((a, i) => `${i + 1}. ${a.title}\n   ${a.description}`).join('\n\n') : 'لا توجد ملاحق'}

═══════════════════════════════════════════════════
【قائمة المصادر والمراجع】
═══════════════════════════════════════════════════

نظام التوثيق: ${plan.references?.style || 'APA'}

المراجع العربية:
${plan.references?.arabicReferences?.map((r, i) => `${i + 1}. ${r}`).join('\n') || ''}

المراجع الأجنبية:
${plan.references?.foreignReferences?.map((r, i) => `${i + 1}. ${r}`).join('\n') || ''}

═══════════════════════════════════════════════════
【الفهرس】
═══════════════════════════════════════════════════

${plan.tableOfContents?.map((item) => `${item.title} ...................... ${item.page}`).join('\n') || ''}
`.trim();
    
    navigator.clipboard.writeText(fullPlan);
    setCopiedSection('full');
    setTimeout(() => setCopiedSection(null), 2000);
  };

  // Helper function
  const toArabicNumber = (num: number): string => {
    const arabicNumerals = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];
    return arabicNumerals[num - 1] || num.toString();
  };

  return (
    <section id="research-plan" className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-indigo-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                <ClipboardList className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">خطة البحث المتكاملة</CardTitle>
                <CardDescription>
                  أنشئ خطة بحث أكاديمية شاملة وفق المعايير العلمية المعتمدة
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {/* Error Alert */}
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Input Form */}
            <div className="space-y-4 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">عنوان البحث المقترح</label>
                <Input
                  placeholder="مثال: فاعلية استخدام الذكاء الاصطناعي في تحسين التعليم الجامعي"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="h-11"
                  disabled={isLoading}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">مجال البحث</label>
                  <Input
                    placeholder="مثال: التعليم الإلكتروني"
                    value={field}
                    onChange={(e) => setField(e.target.value)}
                    className="h-11"
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">التخصص العام</label>
                  <Select value={specialty} onValueChange={setSpecialty} disabled={isLoading}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="اختر التخصص" />
                    </SelectTrigger>
                    <SelectContent>
                      {specialties.map((spec) => (
                        <SelectItem key={spec.id} value={spec.id}>
                          {spec.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">نوع البحث</label>
                  <Select value={researchType} onValueChange={setResearchType} disabled={isLoading}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="اختر نوع البحث" />
                    </SelectTrigger>
                    <SelectContent>
                      {researchTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">ملاحظات إضافية</label>
                  <Input
                    placeholder="مثال: بحث ماجستير"
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    className="h-11"
                    disabled={isLoading}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={handleGeneratePlan}
                disabled={isLoading}
                className="min-w-[200px]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin ml-2" />
                    جاري إنشاء الخطة...
                  </>
                ) : (
                  <>
                    <ClipboardList className="h-4 w-4 ml-2" />
                    إنشاء خطة البحث
                  </>
                )}
              </Button>
              
              {plan && (
                <>
                  <Button variant="outline" size="lg" onClick={handleGeneratePlan} disabled={isLoading}>
                    <RefreshCw className={`h-4 w-4 ml-2 ${isLoading ? 'animate-spin' : ''}`} />
                    خطة جديدة
                  </Button>
                  <Button variant="secondary" size="lg" onClick={copyFullPlan}>
                    {copiedSection === 'full' ? (
                      <Check className="h-4 w-4 ml-2 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4 ml-2" />
                    )}
                    نسخ الخطة كاملة
                  </Button>
                </>
              )}
            </div>

            {/* Generated Plan */}
            {plan && (
              <div className="mt-8">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-2 h-auto p-1">
                    <TabsTrigger value="structure" className="flex items-center gap-2 py-2">
                      <FileStack className="h-4 w-4" />
                      هيكل الخطة
                    </TabsTrigger>
                    <TabsTrigger value="chapters" className="flex items-center gap-2 py-2">
                      <BookOpen className="h-4 w-4" />
                      الفصول
                    </TabsTrigger>
                    <TabsTrigger value="literature" className="flex items-center gap-2 py-2">
                      <BookMarked className="h-4 w-4" />
                      المصادر
                    </TabsTrigger>
                    <TabsTrigger value="references" className="flex items-center gap-2 py-2">
                      <Quote className="h-4 w-4" />
                      المراجع
                    </TabsTrigger>
                    <TabsTrigger value="toc" className="flex items-center gap-2 py-2">
                      <ListOrdered className="h-4 w-4" />
                      الفهرس
                    </TabsTrigger>
                  </TabsList>

                  {/* Tab 1: هيكل الخطة */}
                  <TabsContent value="structure" className="mt-6">
                    <Accordion type="multiple" defaultValue={['title', 'introduction', 'chapters-count', 'conclusion', 'appendices']} className="space-y-4">
                      {/* عنوان البحث */}
                      <AccordionItem value="title" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <PenLine className="h-5 w-5 text-indigo-500" />
                            <span className="font-medium">عنوان البحث</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="space-y-2">
                            <p className="text-lg font-semibold text-primary">{plan.title}</p>
                            {plan.titleEn && (
                              <p className="text-sm text-muted-foreground italic">{plan.titleEn}</p>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* التقديم / المقدمة */}
                      <AccordionItem value="introduction" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-emerald-500" />
                            <span className="font-medium">التقديم / المقدمة</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="space-y-4">
                            <div className="bg-muted/30 p-4 rounded-lg">
                              <h4 className="font-medium text-emerald-600 mb-2">الافتتاحية</h4>
                              <p className="text-sm leading-relaxed">{plan.introduction?.opening}</p>
                            </div>
                            <div className="bg-muted/30 p-4 rounded-lg">
                              <h4 className="font-medium text-emerald-600 mb-2">السياق العام</h4>
                              <p className="text-sm leading-relaxed">{plan.introduction?.context}</p>
                            </div>
                            <div className="bg-muted/30 p-4 rounded-lg">
                              <h4 className="font-medium text-emerald-600 mb-2">أهمية الدراسة</h4>
                              <p className="text-sm leading-relaxed">{plan.introduction?.importance}</p>
                            </div>
                            <div className="bg-muted/30 p-4 rounded-lg">
                              <h4 className="font-medium text-emerald-600 mb-2">أهداف المقدمة</h4>
                              <p className="text-sm leading-relaxed">{plan.introduction?.objectives}</p>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* عدد الفصول */}
                      <AccordionItem value="chapters-count" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <GraduationCap className="h-5 w-5 text-purple-500" />
                            <span className="font-medium">عدد فصول الرسالة</span>
                            <Badge variant="secondary" className="mr-2">{plan.chaptersCount} فصول</Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="w-16 h-16 rounded-xl bg-purple-500/10 flex items-center justify-center">
                              <span className="text-2xl font-bold text-purple-600">{plan.chaptersCount}</span>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm leading-relaxed">{plan.chaptersCountJustification}</p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {plan.chapters?.map((ch) => (
                              <Badge key={ch.number} variant="outline" className="px-3 py-1">
                                الفصل {toArabicNumber(ch.number)}: {ch.title}
                              </Badge>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* الخاتمة */}
                      <AccordionItem value="conclusion" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <Target className="h-5 w-5 text-cyan-500" />
                            <span className="font-medium">الخاتمة</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="space-y-4">
                            <div className="bg-muted/30 p-4 rounded-lg">
                              <h4 className="font-medium text-cyan-600 mb-2">ملخص الخاتمة</h4>
                              <p className="text-sm leading-relaxed">{plan.conclusion?.summary}</p>
                            </div>
                            
                            <div>
                              <h4 className="font-medium mb-2 flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                النتائج الرئيسية
                              </h4>
                              <ul className="space-y-2">
                                {plan.conclusion?.mainFindings?.map((finding, index) => (
                                  <li key={index} className="flex items-start gap-2 text-sm bg-green-50 dark:bg-green-950/30 p-3 rounded-lg">
                                    <Badge variant="outline" className="flex-shrink-0">{index + 1}</Badge>
                                    <span>{finding}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2 flex items-center gap-2">
                                <Lightbulb className="h-4 w-4 text-amber-500" />
                                التوصيات
                              </h4>
                              <ul className="space-y-2">
                                {plan.conclusion?.recommendations?.map((rec, index) => (
                                  <li key={index} className="flex items-start gap-2 text-sm bg-amber-50 dark:bg-amber-950/30 p-3 rounded-lg">
                                    <div className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600 text-xs flex-shrink-0">
                                      {index + 1}
                                    </div>
                                    <span>{rec}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2 flex items-center gap-2">
                                <BookOpen className="h-4 w-4 text-blue-500" />
                                الدراسات المستقبلية المقترحة
                              </h4>
                              <ul className="space-y-2">
                                {plan.conclusion?.futureResearch?.map((research, index) => (
                                  <li key={index} className="flex items-start gap-2 text-sm">
                                    <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                                    <span>{research}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* الملاحق */}
                      <AccordionItem value="appendices" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <Archive className="h-5 w-5 text-gray-500" />
                            <span className="font-medium">الملاحق</span>
                            {plan.appendices?.hasAppendices && (
                              <Badge variant="secondary" className="mr-2">{plan.appendices?.items?.length || 0}</Badge>
                            )}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          {plan.appendices?.hasAppendices ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {plan.appendices?.items?.map((item, index) => (
                                <Card key={index} className="border-dashed">
                                  <CardContent className="p-4">
                                    <div className="flex items-start gap-3">
                                      <div className="w-8 h-8 rounded-lg bg-gray-500/10 flex items-center justify-center text-gray-600 flex-shrink-0">
                                        {index + 1}
                                      </div>
                                      <div>
                                        <h4 className="font-medium text-sm">{item.title}</h4>
                                        <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          ) : (
                            <p className="text-muted-foreground text-center py-4">لا توجد ملاحق</p>
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </TabsContent>

                  {/* Tab 2: الفصول */}
                  <TabsContent value="chapters" className="mt-6">
                    <div className="space-y-4">
                      {plan.chapters?.map((chapter) => (
                        <Card key={chapter.number} className="overflow-hidden">
                          <div className="bg-gradient-to-l from-indigo-500/10 to-transparent p-4 border-b">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 font-bold">
                                {chapter.number}
                              </div>
                              <div>
                                <h3 className="font-semibold text-lg">الفصل {toArabicNumber(chapter.number)}: {chapter.title}</h3>
                                <p className="text-sm text-muted-foreground">{chapter.description}</p>
                              </div>
                            </div>
                          </div>
                          <CardContent className="p-4">
                            <h4 className="font-medium mb-3 flex items-center gap-2">
                              <ListOrdered className="h-4 w-4 text-indigo-500" />
                              النقاط الرئيسية
                            </h4>
                            <ul className="space-y-2">
                              {chapter.points?.map((point, index) => (
                                <li key={index} className="flex items-start gap-3 text-sm p-3 bg-muted/30 rounded-lg">
                                  <div className="w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-600 text-xs flex-shrink-0">
                                    {index + 1}
                                  </div>
                                  <span className="pt-0.5">{point}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  {/* Tab 3: المصادر */}
                  <TabsContent value="literature" className="mt-6">
                    <Accordion type="multiple" defaultValue={['overview', 'arabic', 'foreign', 'studies', 'gap']} className="space-y-4">
                      {/* نظرة عامة */}
                      <AccordionItem value="overview" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <BookMarked className="h-5 w-5 text-teal-500" />
                            <span className="font-medium">نظرة عامة على المصادر والمراجع</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <p className="text-sm leading-relaxed">{plan.literatureReview?.overview}</p>
                        </AccordionContent>
                      </AccordionItem>

                      {/* المصادر العربية */}
                      <AccordionItem value="arabic" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-emerald-500" />
                            <span className="font-medium">المصادر العربية</span>
                            <Badge variant="secondary">{plan.literatureReview?.arabicSources?.length || 0}</Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <ul className="space-y-3">
                            {plan.literatureReview?.arabicSources?.map((source, index) => (
                              <li key={index} className="flex items-start gap-3 text-sm p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
                                <Badge variant="outline" className="flex-shrink-0">{index + 1}</Badge>
                                <span className="leading-relaxed">{source}</span>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>

                      {/* المصادر الأجنبية */}
                      <AccordionItem value="foreign" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <Globe className="h-5 w-5 text-blue-500" />
                            <span className="font-medium">المصادر الأجنبية</span>
                            <Badge variant="secondary">{plan.literatureReview?.foreignSources?.length || 0}</Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <ul className="space-y-3">
                            {plan.literatureReview?.foreignSources?.map((source, index) => (
                              <li key={index} className="flex items-start gap-3 text-sm p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg" dir="ltr">
                                <Badge variant="outline" className="flex-shrink-0">{index + 1}</Badge>
                                <span className="leading-relaxed">{source}</span>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>

                      {/* الدراسات السابقة */}
                      <AccordionItem value="studies" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <GraduationCap className="h-5 w-5 text-purple-500" />
                            <span className="font-medium">الدراسات السابقة</span>
                            <Badge variant="secondary">{plan.literatureReview?.previousStudies?.length || 0}</Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="space-y-4">
                            {plan.literatureReview?.previousStudies?.map((study, index) => (
                              <Card key={index} className="border-dashed">
                                <CardContent className="p-4">
                                  <h4 className="font-medium text-purple-600 mb-3">{study.title}</h4>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                    <div className="bg-muted/30 p-3 rounded-lg">
                                      <span className="text-muted-foreground">الهدف: </span>
                                      {study.objective}
                                    </div>
                                    <div className="bg-muted/30 p-3 rounded-lg">
                                      <span className="text-muted-foreground">المنهج: </span>
                                      {study.methodology}
                                    </div>
                                    <div className="bg-green-50 dark:bg-green-950/30 p-3 rounded-lg">
                                      <span className="text-muted-foreground">النتائج: </span>
                                      {study.results}
                                    </div>
                                    <div className="bg-amber-50 dark:bg-amber-950/30 p-3 rounded-lg">
                                      <span className="text-muted-foreground">الفجوة: </span>
                                      {study.gap}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* الفجوة البحثية */}
                      <AccordionItem value="gap" className="border rounded-lg bg-card">
                        <AccordionTrigger className="px-4 hover:no-underline">
                          <div className="flex items-center gap-2">
                            <Target className="h-5 w-5 text-rose-500" />
                            <span className="font-medium">الفجوة البحثية</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="bg-rose-50 dark:bg-rose-950/30 p-4 rounded-lg">
                            <p className="text-sm leading-relaxed">{plan.literatureReview?.researchGap}</p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </TabsContent>

                  {/* Tab 4: المراجع */}
                  <TabsContent value="references" className="mt-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base flex items-center gap-2">
                            <Quote className="h-5 w-5 text-violet-500" />
                            قائمة المصادر والمراجع
                          </CardTitle>
                          <Badge variant="outline">{plan.references?.style}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Tabs defaultValue="arabic" className="w-full">
                          <TabsList className="mb-4">
                            <TabsTrigger value="arabic" className="gap-2">
                              <BookOpen className="h-4 w-4" />
                              المراجع العربية ({plan.references?.arabicReferences?.length || 0})
                            </TabsTrigger>
                            <TabsTrigger value="foreign" className="gap-2">
                              <Globe className="h-4 w-4" />
                              المراجع الأجنبية ({plan.references?.foreignReferences?.length || 0})
                            </TabsTrigger>
                          </TabsList>
                          
                          <TabsContent value="arabic">
                            <ul className="space-y-3">
                              {plan.references?.arabicReferences?.map((ref, index) => (
                                <li key={index} className="flex items-start gap-3 text-sm p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                                  <div className="w-6 h-6 rounded-full bg-violet-500/10 flex items-center justify-center text-violet-600 text-xs flex-shrink-0">
                                    {index + 1}
                                  </div>
                                  <span className="leading-relaxed">{ref}</span>
                                </li>
                              ))}
                            </ul>
                          </TabsContent>
                          
                          <TabsContent value="foreign">
                            <ul className="space-y-3">
                              {plan.references?.foreignReferences?.map((ref, index) => (
                                <li key={index} className="flex items-start gap-3 text-sm p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors" dir="ltr">
                                  <div className="w-6 h-6 rounded-full bg-violet-500/10 flex items-center justify-center text-violet-600 text-xs flex-shrink-0">
                                    {index + 1}
                                  </div>
                                  <span className="leading-relaxed">{ref}</span>
                                </li>
                              ))}
                            </ul>
                          </TabsContent>
                        </Tabs>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Tab 5: الفهرس */}
                  <TabsContent value="toc" className="mt-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                          <TableOfContents className="h-5 w-5 text-teal-500" />
                          فهرس المحتويات
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="border rounded-lg overflow-hidden">
                          <table className="w-full">
                            <thead>
                              <tr className="bg-muted/50">
                                <th className="text-right p-3 font-medium">المحتوى</th>
                                <th className="text-center p-3 font-medium w-24">الصفحة</th>
                              </tr>
                            </thead>
                            <tbody>
                              {plan.tableOfContents?.map((item, index) => (
                                <tr key={index} className="border-t hover:bg-muted/30 transition-colors">
                                  <td className="p-3 text-sm">{item.title}</td>
                                  <td className="p-3 text-sm text-center text-muted-foreground">{item.page}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            )}

            {!plan && !isLoading && (
              <div className="text-center py-16 text-muted-foreground mt-8 border-2 border-dashed rounded-xl">
                <ClipboardList className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">أدخل معلومات البحث لإنشاء خطة متكاملة</p>
                <p className="text-sm mt-1">يمكنك إدخال عنوان البحث أو مجاله أو اختيار التخصص</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  <Badge variant="outline" className="px-3 py-1">عنوان البحث</Badge>
                  <Badge variant="outline" className="px-3 py-1">التقديم</Badge>
                  <Badge variant="outline" className="px-3 py-1">المصادر والمراجع</Badge>
                  <Badge variant="outline" className="px-3 py-1">الفصول</Badge>
                  <Badge variant="outline" className="px-3 py-1">الخاتمة</Badge>
                  <Badge variant="outline" className="px-3 py-1">الملاحق</Badge>
                  <Badge variant="outline" className="px-3 py-1">الفهرس</Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

// Helper component for Globe icon
function Globe({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}
