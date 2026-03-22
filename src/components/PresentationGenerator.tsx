'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import {
  Presentation,
  Loader2,
  Copy,
  Download,
  CheckCircle,
  FileText,
  BookOpen,
  Target,
  Lightbulb,
  BarChart3,
  Calendar,
  Users,
  Check,
  AlertCircle,
  Sparkles,
  Eye,
  FileDown,
  Upload,
  File,
  X,
  FileUp,
  RefreshCw,
  User,
  Building2,
  Clock,
  Palette,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';

const documentTypes = [
  { id: 'thesis', name: 'الرسالة العلمية', icon: '📚', description: 'عرض شامل للرسالة (ماجستير/دكتوراه)' },
  { id: 'research', name: 'البحث العلمي', icon: '📄', description: 'عرض متكامل للبحث العلمي' },
  { id: 'plan', name: 'خطة البحث', icon: '📋', description: 'عرض خطة البحث المقترحة' },
];

const SUPPORTED_FILE_TYPES = [
  { ext: '.pdf', name: 'PDF', mime: 'application/pdf' },
  { ext: '.docx', name: 'Word (DOCX)', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  { ext: '.doc', name: 'Word (DOC)', mime: 'application/msword' },
  { ext: '.txt', name: 'نص عادي', mime: 'text/plain' },
  { ext: '.rtf', name: 'RTF', mime: 'application/rtf' },
  { ext: '.odt', name: 'OpenDocument', mime: 'application/vnd.oasis.opendocument.text' },
];

interface UploadedFile {
  name: string;
  type: string;
  size: number;
  text: string;
}

const presentationStyles = [
  { id: 'academic', name: 'الأكاديمي الرسمي', description: 'مناسب للمناقشات والمؤتمرات', color: 'bg-purple-500' },
  { id: 'visual', name: 'البصري التفاعلي', description: 'تركيز على الرسوم والصور', color: 'bg-blue-500' },
  { id: 'minimal', name: 'المبسط الأنيق', description: 'تصميم نظيف ومختصر', color: 'bg-green-500' },
  { id: 'detailed', name: 'التفصيلي الشامل', description: 'يتضمن جميع التفاصيل', color: 'bg-amber-500' },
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
  { id: 'social', name: 'العلوم الاجتماعية' },
  { id: 'islamic', name: 'الدراسات الإسلامية' },
  { id: 'media', name: 'الإعلام والاتصال' },
  { id: 'agriculture', name: 'العلوم الزراعية' },
];

const slideStructures = {
  thesis: [
    { id: 'title', name: 'شريحة العنوان', required: true },
    { id: 'intro', name: 'المقدمة وأهمية الدراسة', required: true },
    { id: 'problem', name: 'مشكلة الدراسة وأسئلتها', required: true },
    { id: 'objectives', name: 'أهداف وفرضيات الدراسة', required: true },
    { id: 'literature', name: 'الدراسات السابقة', required: true },
    { id: 'methodology', name: 'منهجية الدراسة', required: true },
    { id: 'sample', name: 'عينة الدراسة وأدواتها', required: true },
    { id: 'results', name: 'نتائج الدراسة', required: true },
    { id: 'discussion', name: 'مناقشة النتائج', required: true },
    { id: 'recommendations', name: 'التوصيات والمقترحات', required: true },
    { id: 'references', name: 'المراجع', required: false },
    { id: 'acknowledgments', name: 'الشكر والتقدير', required: false },
  ],
  research: [
    { id: 'title', name: 'شريحة العنوان', required: true },
    { id: 'abstract', name: 'الملخص', required: true },
    { id: 'intro', name: 'المقدمة', required: true },
    { id: 'methodology', name: 'المنهجية', required: true },
    { id: 'results', name: 'النتائج', required: true },
    { id: 'discussion', name: 'المناقشة', required: true },
    { id: 'conclusion', name: 'الخلاصة', required: true },
    { id: 'references', name: 'المراجع', required: false },
  ],
  plan: [
    { id: 'title', name: 'شريحة العنوان', required: true },
    { id: 'problem', name: 'مشكلة البحث', required: true },
    { id: 'objectives', name: 'الأهداف والأسئلة', required: true },
    { id: 'hypotheses', name: 'الفرضيات', required: true },
    { id: 'methodology', name: 'المنهجية', required: true },
    { id: 'timeline', name: 'الجدول الزمني', required: true },
    { id: 'expected', name: 'النتائج المتوقعة', required: true },
    { id: 'references', name: 'المراجع الأولية', required: false },
  ],
};

interface Slide {
  id: string;
  title: string;
  content: string[];
  notes?: string;
  type: 'title' | 'content' | 'bullet' | 'image' | 'chart' | 'table';
  layout?: string;
}

interface PresentationData {
  title: string;
  subtitle?: string;
  author?: string;
  institution?: string;
  date?: string;
  slides: Slide[];
  totalSlides: number;
  estimatedTime: string;
  theme?: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
}

export default function PresentationGenerator() {
  const [documentType, setDocumentType] = useState('thesis');
  const [presentationStyle, setPresentationStyle] = useState('academic');
  const [specialty, setSpecialty] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [presentationTime, setPresentationTime] = useState('20');
  const [selectedSlides, setSelectedSlides] = useState<string[]>([]);
  const [presentation, setPresentation] = useState<PresentationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedSlide, setCopiedSlide] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('input');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // New fields for author and institution
  const [author, setAuthor] = useState('');
  const [institution, setInstitution] = useState('');
  
  // File upload state
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canGenerate = title.trim() || content.trim();

  // Handle file upload
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file size (max 25MB)
    if (file.size > 25 * 1024 * 1024) {
      setError('حجم الملف كبير جداً. الحد الأقصى 25 ميجابايت');
      return;
    }

    // Check file type
    const extension = '.' + file.name.split('.').pop()?.toLowerCase();
    const isSupported = SUPPORTED_FILE_TYPES.some(type => type.ext === extension);
    
    if (!isSupported) {
      setError(`نوع الملف غير مدعوم. الأنواع المدعومة: ${SUPPORTED_FILE_TYPES.map(t => t.name).join(', ')}`);
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/file-extract', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'حدث خطأ أثناء قراءة الملف');
      }

      const extractedText = data.text || '';
      
      if (!extractedText.trim()) {
        throw new Error('لم يتم استخراج أي نص من الملف');
      }

      setUploadedFile({
        name: file.name,
        type: extension.toUpperCase().replace('.', ''),
        size: file.size,
        text: extractedText,
      });

      setContent(extractedText);

    } catch (err: any) {
      console.error('File upload error:', err);
      setError(err.message || 'حدث خطأ أثناء رفع الملف');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Remove uploaded file
  const removeUploadedFile = () => {
    setUploadedFile(null);
    setContent('');
    setPresentation(null);
  };

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handleSlideToggle = (slideId: string) => {
    setSelectedSlides(prev => 
      prev.includes(slideId) 
        ? prev.filter(id => id !== slideId)
        : [...prev, slideId]
    );
  };

  const handleGeneratePresentation = async () => {
    if (!canGenerate) {
      setError('يرجى إدخال عنوان البحث أو رفع ملف الوثيقة');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/presentation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentType,
          presentationStyle,
          specialty,
          title,
          content,
          presentationTime,
          selectedSlides: selectedSlides.length > 0 ? selectedSlides : undefined,
          author,
          institution,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء إنشاء العرض التقديمي');
      }

      if (data.presentation) {
        setPresentation(data.presentation);
        setCurrentSlideIndex(0);
        setActiveTab('preview');
      } else {
        throw new Error('لم يتم استلام العرض التقديمي');
      }
    } catch (err: any) {
      console.error('Presentation generation error:', err);
      setError(err.message || 'حدث خطأ غير متوقع');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadPPTX = async () => {
    if (!presentation) return;
    
    setIsLoading(true);
    try {
      const response = await fetch('/api/presentation/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ presentation }),
      });

      if (!response.ok) {
        throw new Error('فشل في إنشاء الملف');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${presentation.title || 'presentation'}.pptx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err: any) {
      setError(err.message || 'حدث خطأ أثناء تحميل الملف');
    } finally {
      setIsLoading(false);
    }
  };

  const copySlide = (slideId: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedSlide(slideId);
    setTimeout(() => setCopiedSlide(null), 2000);
  };

  const copyAllSlides = () => {
    if (!presentation) return;
    
    const allContent = presentation.slides.map(slide => 
      `=== ${slide.title} ===\n${slide.content.join('\n')}`
    ).join('\n\n');
    
    navigator.clipboard.writeText(allContent);
    setCopiedSlide('all');
    setTimeout(() => setCopiedSlide(null), 2000);
  };

  const nextSlide = () => {
    if (presentation && currentSlideIndex < presentation.slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  const currentSlideStructure = slideStructures[documentType as keyof typeof slideStructures] || slideStructures.thesis;

  // Render slide preview
  const renderSlidePreview = (slide: Slide, index: number) => {
    const isTitleSlide = slide.type === 'title' || index === 0;
    
    return (
      <div 
        className={`aspect-[16/9] rounded-xl overflow-hidden shadow-2xl ${
          isTitleSlide 
            ? 'bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800' 
            : 'bg-white dark:bg-gray-900'
        }`}
      >
        {isTitleSlide ? (
          // Title slide design
          <div className="h-full flex flex-col justify-center items-center p-8 text-white text-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
              {slide.content[0] || presentation?.title}
            </h1>
            {slide.content[1] && (
              <p className="text-lg opacity-90 mb-6">{slide.content[1]}</p>
            )}
            <div className="mt-4 space-y-1">
              {slide.content.slice(2).map((item, i) => (
                <p key={i} className="text-sm opacity-80">{item}</p>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-indigo-900/50" />
          </div>
        ) : (
          // Content slide design
          <div className="h-full flex flex-col">
            {/* Header bar */}
            <div className="bg-purple-600 px-4 py-2">
              <h2 className="text-white font-medium text-sm truncate">{slide.title}</h2>
            </div>
            
            {/* Content area */}
            <div className="flex-1 p-6 overflow-hidden">
              <ul className="space-y-3">
                {slide.content.filter(c => c?.trim()).map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Footer */}
            <div className="bg-purple-50 dark:bg-purple-900/30 px-4 py-2 flex justify-between items-center">
              <span className="text-xs text-purple-600 dark:text-purple-300">مساعد الباحث</span>
              <span className="text-xs text-gray-500">{index + 1} / {presentation?.totalSlides}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="presentation" className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-xl">
          <CardHeader className="bg-gradient-to-l from-purple-600 via-purple-500 to-indigo-600 text-white rounded-t-lg">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur">
                <Presentation className="h-7 w-7" />
              </div>
              <div>
                <CardTitle className="text-2xl">إنشاء العروض التقديمية العلمية</CardTitle>
                <CardDescription className="text-purple-100">
                  إنشاء عرض تقديمي احترافي متكامل للرسائل والبحوث وخطط البحث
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

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6 h-12">
                <TabsTrigger value="input" className="text-base">
                  <FileText className="h-5 w-5 ml-2" />
                  إدخال البيانات
                </TabsTrigger>
                <TabsTrigger value="preview" disabled={!presentation} className="text-base">
                  <Eye className="h-5 w-5 ml-2" />
                  معاينة العرض
                </TabsTrigger>
              </TabsList>

              {/* Input Tab */}
              <TabsContent value="input" className="space-y-6">
                {/* Document Type Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-purple-500" />
                    نوع الوثيقة العلمية
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {documentTypes.map((type) => (
                      <Card
                        key={type.id}
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          documentType === type.id 
                            ? 'border-2 border-purple-500 bg-purple-50 dark:bg-purple-950/30 shadow-md' 
                            : 'hover:border-purple-300'
                        }`}
                        onClick={() => setDocumentType(type.id)}
                      >
                        <CardContent className="p-5 text-center">
                          <div className="text-4xl mb-2">{type.icon}</div>
                          <h4 className="font-semibold text-base">{type.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Presentation Style */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <Palette className="h-4 w-4 text-purple-500" />
                    نمط العرض التقديمي
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {presentationStyles.map((style) => (
                      <Card
                        key={style.id}
                        className={`cursor-pointer transition-all ${
                          presentationStyle === style.id 
                            ? 'border-2 border-purple-500 shadow-md' 
                            : 'hover:border-purple-300'
                        }`}
                        onClick={() => setPresentationStyle(style.id)}
                      >
                        <CardContent className="p-3 text-center">
                          <div className={`w-8 h-8 rounded-full ${style.color} mx-auto mb-2`} />
                          <h4 className="font-medium text-sm">{style.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{style.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Title, Specialty, Author, Institution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <Target className="h-4 w-4 text-purple-500" />
                      عنوان البحث / الرسالة
                    </label>
                    <Input
                      placeholder="مثال: فاعلية استخدام الذكاء الاصطناعي في التعليم الجامعي"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="h-12"
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">التخصص العام</label>
                    <Select value={specialty} onValueChange={setSpecialty} disabled={isLoading}>
                      <SelectTrigger className="h-12">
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
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <User className="h-4 w-4 text-purple-500" />
                      اسم الباحث
                    </label>
                    <Input
                      placeholder="مثال: أحمد محمد أحمد"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="h-12"
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-purple-500" />
                      الجامعة / الجهة
                    </label>
                    <Input
                      placeholder="مثال: جامعة الملك سعود"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      className="h-12"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* Presentation Time */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <Clock className="h-4 w-4 text-purple-500" />
                    مدة العرض التقديمي
                  </label>
                  <Select value={presentationTime} onValueChange={setPresentationTime}>
                    <SelectTrigger className="h-12 w-full md:w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10 دقائق</SelectItem>
                      <SelectItem value="15">15 دقيقة</SelectItem>
                      <SelectItem value="20">20 دقيقة</SelectItem>
                      <SelectItem value="30">30 دقيقة</SelectItem>
                      <SelectItem value="45">45 دقيقة</SelectItem>
                      <SelectItem value="60">60 دقيقة</SelectItem>
                      <SelectItem value="90">90 دقيقة</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* File Upload Section */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <Upload className="h-4 w-4 text-purple-500" />
                    رفع ملف {documentType === 'thesis' ? 'الرسالة' : documentType === 'research' ? 'البحث' : 'خطة البحث'}
                  </label>
                  
                  {uploadedFile ? (
                    <Card className="border-dashed bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                              <File className="h-6 w-6 text-purple-600" />
                            </div>
                            <div>
                              <p className="font-semibold">{uploadedFile.name}</p>
                              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Badge variant="secondary">{uploadedFile.type}</Badge>
                                <span>{formatFileSize(uploadedFile.size)}</span>
                                <span>•</span>
                                <span>{uploadedFile.text.length.toLocaleString('ar-SA')} حرف</span>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={removeUploadedFile}
                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          >
                            <X className="h-5 w-5" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed rounded-xl p-10 text-center cursor-pointer hover:border-purple-500 hover:bg-purple-50/50 dark:hover:bg-purple-950/20 transition-all"
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        accept=".pdf,.docx,.doc,.txt,.rtf,.odt"
                        className="hidden"
                      />
                      {isUploading ? (
                        <div className="flex flex-col items-center gap-4">
                          <Loader2 className="h-12 w-12 text-purple-500 animate-spin" />
                          <p className="text-muted-foreground">جاري قراءة الملف واستخراج المحتوى...</p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                            <FileUp className="h-8 w-8 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-lg">اضغط لرفع ملف {documentType === 'thesis' ? 'الرسالة' : documentType === 'research' ? 'البحث' : 'خطة البحث'}</p>
                            <p className="text-sm text-muted-foreground mt-1">
                              سيتم استخراج المحتوى تلقائياً وإنشاء عرض تقديمي احترافي
                            </p>
                          </div>
                          <div className="flex flex-wrap justify-center gap-2 mt-2">
                            {SUPPORTED_FILE_TYPES.map((type) => (
                              <Badge key={type.ext} variant="outline" className="text-xs">
                                {type.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Document Content */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <FileText className="h-4 w-4 text-purple-500" />
                    محتوى الوثيقة (اختياري)
                  </label>
                  <Textarea
                    placeholder={uploadedFile 
                      ? "تم استخراج المحتوى من الملف. يمكنك تعديله أو إضافة معلومات..."
                      : "أدخل ملخص البحث أو الرسالة أو خطة البحث هنا، أو ارفع ملفاً لاستخراج المحتوى تلقائياً..."
                    }
                    value={content}
                    onChange={(e) => {
                      setContent(e.target.value);
                      if (uploadedFile) {
                        setUploadedFile(null);
                      }
                    }}
                    className="min-h-40 text-base"
                    disabled={isLoading}
                  />
                  <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <span>يمكنك لصق محتوى البحث كاملاً وسيتم استخلاص النقاط الرئيسية</span>
                    <span className="font-medium">{content.split(/\s+/).filter(w => w.length > 0).length.toLocaleString('ar-SA')} كلمة</span>
                  </div>
                </div>

                <Separator />

                {/* Slides Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold">شرائح العرض المطلوبة</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {currentSlideStructure.map((slide) => (
                      <Badge
                        key={slide.id}
                        variant={selectedSlides.includes(slide.id) ? 'default' : 'outline'}
                        className={`cursor-pointer justify-start py-3 px-4 text-sm ${
                          slide.required ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/30' : ''
                        } ${selectedSlides.includes(slide.id) ? 'bg-purple-500 text-white hover:bg-purple-600' : ''}`}
                        onClick={() => handleSlideToggle(slide.id)}
                      >
                        <CheckCircle className={`h-4 w-4 ml-2 ${
                          selectedSlides.includes(slide.id) || slide.required 
                            ? 'text-white' 
                            : 'text-muted-foreground'
                        }`} />
                        {slide.name}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    الشرائح المطلوبة محددة بإطار أرجواني. انقر لإضافة أو إزالة الشرائح الاختيارية.
                  </p>
                </div>

                {/* Generate Button */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button
                    size="lg"
                    onClick={handleGeneratePresentation}
                    disabled={isLoading || !canGenerate}
                    className="min-w-[250px] h-14 text-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin ml-2" />
                        جاري إنشاء العرض التقديمي...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-5 w-5 ml-2" />
                        إنشاء العرض التقديمي
                      </>
                    )}
                  </Button>
                  
                  {(title || content) && (
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => {
                        setTitle('');
                        setContent('');
                        setPresentation(null);
                        setUploadedFile(null);
                        setAuthor('');
                        setInstitution('');
                        setSelectedSlides([]);
                      }}
                      disabled={isLoading}
                      className="h-14"
                    >
                      <RefreshCw className="h-5 w-5 ml-2" />
                      إعادة تعيين
                    </Button>
                  )}
                </div>
              </TabsContent>

              {/* Preview Tab */}
              <TabsContent value="preview" className="space-y-6">
                {presentation && (
                  <>
                    {/* Presentation Info */}
                    <div className="flex items-center justify-between flex-wrap gap-4 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30 p-5 rounded-xl">
                      <div className="flex items-center gap-4">
                        <Badge variant="secondary" className="text-base px-4 py-2">
                          {presentation.totalSlides} شريحة
                        </Badge>
                        <Badge variant="outline" className="text-base px-4 py-2">
                          <Clock className="h-4 w-4 ml-2" />
                          {presentation.estimatedTime} دقيقة
                        </Badge>
                        <Badge className="bg-purple-500 text-base px-4 py-2">
                          {documentTypes.find(t => t.id === documentType)?.name}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={copyAllSlides}
                        >
                          {copiedSlide === 'all' ? (
                            <Check className="h-4 w-4 ml-2 text-green-500" />
                          ) : (
                            <Copy className="h-4 w-4 ml-2" />
                          )}
                          نسخ الكل
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleDownloadPPTX}
                          disabled={isLoading}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin ml-2" />
                          ) : (
                            <FileDown className="h-4 w-4 ml-2" />
                          )}
                          تحميل PowerPoint
                        </Button>
                      </div>
                    </div>

                    {/* Slide Preview with Navigation */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">معاينة الشرائح</h3>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={prevSlide}
                            disabled={currentSlideIndex === 0}
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                          <span className="text-sm font-medium min-w-[100px] text-center">
                            {currentSlideIndex + 1} / {presentation.slides.length}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={nextSlide}
                            disabled={currentSlideIndex === presentation.slides.length - 1}
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      {/* Current Slide Preview */}
                      <div className="max-w-4xl mx-auto">
                        {renderSlidePreview(presentation.slides[currentSlideIndex], currentSlideIndex)}
                      </div>
                      
                      {/* Slide Notes */}
                      {presentation.slides[currentSlideIndex].notes && (
                        <Card className="bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <Lightbulb className="h-5 w-5 text-amber-600 mt-0.5" />
                              <div>
                                <p className="font-semibold text-amber-700 dark:text-amber-300 mb-1">ملاحظات المُلقي</p>
                                <p className="text-amber-600 dark:text-amber-400">{presentation.slides[currentSlideIndex].notes}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>

                    {/* Slides List */}
                    <Accordion type="multiple" className="space-y-2">
                      {presentation.slides.map((slide, index) => (
                        <AccordionItem 
                          key={slide.id} 
                          value={`slide-${index}`}
                          className={`border rounded-lg ${
                            index === currentSlideIndex 
                              ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/20' 
                              : 'bg-card'
                          }`}
                        >
                          <AccordionTrigger 
                            className="px-4 hover:no-underline"
                            onClick={() => setCurrentSlideIndex(index)}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${
                                slide.type === 'title' || index === 0
                                  ? 'bg-purple-500 text-white'
                                  : 'bg-purple-100 dark:bg-purple-900/30 text-purple-600'
                              }`}>
                                {index + 1}
                              </div>
                              <div className="text-right">
                                <span className="font-medium">{slide.title}</span>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="outline" className="text-xs">
                                    {slide.type === 'title' ? 'عنوان' : 
                                     slide.type === 'bullet' ? 'نقاط' :
                                     slide.type === 'chart' ? 'رسم بياني' :
                                     slide.type === 'table' ? 'جدول' : 'محتوى'}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4">
                            <div className="space-y-3">
                              <div className="bg-muted/30 p-4 rounded-lg">
                                <ul className="space-y-2">
                                  {slide.content.filter(c => c?.trim()).map((item, itemIndex) => (
                                    <li key={itemIndex} className="flex items-start gap-2 text-sm">
                                      <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => copySlide(slide.id, `${slide.title}\n${slide.content.join('\n')}`)}
                              >
                                {copiedSlide === slide.id ? (
                                  <Check className="h-4 w-4 ml-2 text-green-500" />
                                ) : (
                                  <Copy className="h-4 w-4 ml-2" />
                                )}
                                نسخ الشريحة
                              </Button>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>

                    {/* Action Buttons */}
                    <div className="flex justify-center gap-4 pt-4">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setActiveTab('input')}
                      >
                        تعديل البيانات
                      </Button>
                      <Button
                        size="lg"
                        onClick={handleGeneratePresentation}
                        disabled={isLoading}
                        className="bg-gradient-to-r from-purple-600 to-indigo-600"
                      >
                        <RefreshCw className="h-5 w-5 ml-2" />
                        إنشاء عرض جديد
                      </Button>
                    </div>
                  </>
                )}
              </TabsContent>
            </Tabs>

            {/* Empty State */}
            {!presentation && !isLoading && activeTab === 'input' && !title && !content && (
              <div className="text-center py-16 text-muted-foreground mt-8 border-2 border-dashed rounded-xl bg-gradient-to-b from-purple-50/50 to-transparent dark:from-purple-950/20">
                <div className="w-20 h-20 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mx-auto mb-6">
                  <Presentation className="h-10 w-10 text-purple-500" />
                </div>
                <p className="text-xl font-semibold mb-2">أنشئ عرضاً تقديمياً احترافياً</p>
                <p className="text-muted-foreground max-w-md mx-auto">
                  أدخل عنوان البحث أو ارفع ملف الوثيقة للحصول على عرض تقديمي منظم وفق المعايير الأكاديمية
                </p>
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                  <Badge variant="outline" className="gap-2 px-4 py-2">
                    <Upload className="h-4 w-4" />
                    رفع ملفات
                  </Badge>
                  <Badge variant="outline" className="gap-2 px-4 py-2">
                    <User className="h-4 w-4" />
                    معلومات الباحث
                  </Badge>
                  <Badge variant="outline" className="gap-2 px-4 py-2">
                    <Clock className="h-4 w-4" />
                    تحديد الوقت
                  </Badge>
                  <Badge variant="outline" className="gap-2 px-4 py-2">
                    <FileDown className="h-4 w-4" />
                    تصدير PPTX
                  </Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tips Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30 border-purple-200 dark:border-purple-800">
            <CardContent className="p-6">
              <Target className="h-10 w-10 text-purple-500 mb-4" />
              <h4 className="font-semibold text-lg mb-2">معايير أكاديمية عالمية</h4>
              <p className="text-sm text-muted-foreground">
                العرض يتبع أحدث المعايير الأكاديمية العالمية في تقديم البحوث والرسائل العلمية
              </p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border-blue-200 dark:border-blue-800">
            <CardContent className="p-6">
              <Lightbulb className="h-10 w-10 text-blue-500 mb-4" />
              <h4 className="font-semibold text-lg mb-2">ملاحظات المُلقي الذكية</h4>
              <p className="text-sm text-muted-foreground">
                كل شريحة تتضمن ملاحظات مفصلة للمُلقي لمساعدتك في الإلقاء بثقة واحترافية
              </p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800">
            <CardContent className="p-6">
              <FileDown className="h-10 w-10 text-green-500 mb-4" />
              <h4 className="font-semibold text-lg mb-2">تصدير PowerPoint احترافي</h4>
              <p className="text-sm text-muted-foreground">
                يمكنك تحميل العرض كملف PowerPoint جاهز للتعديل والعرض مع تصميم احترافي
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
