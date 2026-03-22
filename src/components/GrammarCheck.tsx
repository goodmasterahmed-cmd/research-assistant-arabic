'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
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
  SpellCheck,
  Loader2,
  Copy,
  Check,
  AlertCircle,
  Info,
  ChevronRight,
  BookOpen,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Globe,
  FileText,
  ListChecks,
  BarChart3,
  Languages as LanguagesIcon,
  Upload,
  File,
  X,
  FileUp,
  Download,
} from 'lucide-react';

interface Language {
  code: string;
  name: string;
  nameEn: string;
  rtl: boolean;
  rulesCount: number;
  grammarRulesCount: number;
}

interface GrammarError {
  original: string;
  corrected: string;
  type: string;
  explanation: string;
  position: { start: number; end: number };
  context: string;
}

interface GrammarResult {
  success: boolean;
  originalText: string;
  correctedText: string;
  errors: GrammarError[];
  errorsByType: Record<string, GrammarError[]>;
  errorCount: number;
  wordCount: number;
  characterCount: number;
  sentenceCount: number;
  score: number;
  language: {
    code: string;
    name: string;
    nameEn: string;
    rtl: boolean;
  };
  grammarRules: { name: string; description: string }[];
}

interface UploadedFile {
  name: string;
  type: string;
  size: number;
  text: string;
}

const SUPPORTED_FILE_TYPES = [
  { ext: '.pdf', name: 'PDF', mime: 'application/pdf' },
  { ext: '.docx', name: 'Word (DOCX)', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  { ext: '.doc', name: 'Word (DOC)', mime: 'application/msword' },
  { ext: '.txt', name: 'نص عادي', mime: 'text/plain' },
  { ext: '.rtf', name: 'RTF', mime: 'application/rtf' },
  { ext: '.odt', name: 'OpenDocument', mime: 'application/vnd.oasis.opendocument.text' },
];

export default function GrammarCheck() {
  const [text, setText] = useState('');
  const [language, setLanguage] = useState('ar');
  const [languages, setLanguages] = useState<Language[]>([]);
  const [result, setResult] = useState<GrammarResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('input');
  
  // File upload state
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch supported languages on mount
  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await fetch('/api/grammar');
        const data = await response.json();
        if (data.success) {
          setLanguages(data.languages);
        }
      } catch (err) {
        console.error('Failed to fetch languages:', err);
      }
    };
    fetchLanguages();
  }, []);

  // Handle file upload
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file size (max 20MB)
    if (file.size > 20 * 1024 * 1024) {
      setError('حجم الملف كبير جداً. الحد الأقصى 20 ميجابايت');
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

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء قراءة الملف');
      }

      setUploadedFile({
        name: file.name,
        type: extension.toUpperCase().replace('.', ''),
        size: file.size,
        text: data.text,
      });

      setText(data.text);

    } catch (err: any) {
      console.error('File upload error:', err);
      setError(err.message || 'حدث خطأ أثناء رفع الملف');
    } finally {
      setIsUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Remove uploaded file
  const removeUploadedFile = () => {
    setUploadedFile(null);
    setText('');
    setResult(null);
  };

  const handleCheck = async () => {
    if (!text.trim()) {
      setError('يرجى إدخال النص للتدقيق');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/grammar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language, useAI: true }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء التدقيق');
      }

      setResult(data);
      setActiveTab('result');
    } catch (err: any) {
      console.error('Grammar check error:', err);
      setError(err.message || 'حدث خطأ غير متوقع');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (textToCopy: string, id: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  // Render text with highlighted errors
  const renderHighlightedText = (originalText: string, errors: GrammarError[], isCorrected: boolean) => {
    if (!errors || errors.length === 0) {
      return <span>{originalText}</span>;
    }

    let result = [];
    let lastIndex = 0;
    
    // Sort errors by position
    const sortedErrors = [...errors].sort((a, b) => a.position.start - b.position.start);

    for (const err of sortedErrors) {
      // Add text before the error
      if (err.position.start > lastIndex) {
        result.push(
          <span key={`text-${lastIndex}`}>
            {originalText.substring(lastIndex, err.position.start)}
          </span>
        );
      }

      // Add the error/correction with highlighting
      if (isCorrected) {
        result.push(
          <mark
            key={`correction-${err.position.start}`}
            className="bg-green-200 dark:bg-green-800/50 text-green-900 dark:text-green-100 px-1 rounded font-medium"
            title={err.explanation}
          >
            {err.corrected}
          </mark>
        );
      } else {
        result.push(
          <mark
            key={`error-${err.position.start}`}
            className="bg-red-200 dark:bg-red-800/50 text-red-900 dark:text-red-100 px-1 rounded line-through cursor-help"
            title={err.explanation}
          >
            {err.original}
          </mark>
        );
      }

      lastIndex = err.position.end;
    }

    // Add remaining text after last error
    if (lastIndex < originalText.length) {
      result.push(
        <span key={`text-${lastIndex}`}>
          {originalText.substring(lastIndex)}
        </span>
      );
    }

    return result;
  };

  // Get score color
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-amber-500';
    return 'text-red-500';
  };

  // Get error type icon
  const getErrorTypeIcon = (type: string) => {
    const typeLower = type.toLowerCase();
    if (typeLower.includes('إملائي') || typeLower.includes('spelling')) {
      return <AlertCircle className="h-4 w-4 text-red-500" />;
    }
    if (typeLower.includes('نحوي') || typeLower.includes('grammar')) {
      return <AlertTriangle className="h-4 w-4 text-amber-500" />;
    }
    if (typeLower.includes('مسافات') || typeLower.includes('space')) {
      return <Info className="h-4 w-4 text-blue-500" />;
    }
    return <AlertCircle className="h-4 w-4 text-purple-500" />;
  };

  const selectedLang = languages.find(l => l.code === language);

  return (
    <section id="grammar" className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-green-500/10 to-transparent border-b">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-600">
                  <SpellCheck className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl">التدقيق اللغوي الشامل</CardTitle>
                  <CardDescription>
                    تصحيح نحوي وإملائي متقدم مع دعم جميع اللغات ورفع الملفات
                  </CardDescription>
                </div>
              </div>
              {languages.length > 0 && (
                <Badge variant="outline" className="px-3 py-1">
                  <Globe className="h-4 w-4 ml-2" />
                  {languages.length} لغة مدعومة
                </Badge>
              )}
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

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid grid-cols-2 w-full max-w-md mb-6">
                <TabsTrigger value="input" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  إدخال النص
                </TabsTrigger>
                <TabsTrigger value="result" className="flex items-center gap-2" disabled={!result}>
                  <ListChecks className="h-4 w-4" />
                  النتائج
                </TabsTrigger>
              </TabsList>

              {/* Input Tab */}
              <TabsContent value="input" className="space-y-4">
                {/* Language Selection */}
                <div className="flex flex-wrap gap-4 items-end">
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-sm font-medium mb-2 block flex items-center gap-2">
                      <LanguagesIcon className="h-4 w-4" />
                      اختر اللغة
                    </label>
                    <Select value={language} onValueChange={setLanguage} disabled={isLoading}>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="اختر اللغة" />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.code} value={lang.code}>
                            <div className="flex items-center justify-between gap-4">
                              <span>{lang.name}</span>
                              <span className="text-muted-foreground text-xs">{lang.nameEn}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {selectedLang && (
                    <div className="flex gap-2">
                      <Badge variant="outline">{selectedLang.rulesCount} قاعدة</Badge>
                      <Badge variant="secondary">{selectedLang.rtl ? 'RTL' : 'LTR'}</Badge>
                    </div>
                  )}
                </div>

                {/* File Upload Section */}
                <div className="space-y-3">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    رفع ملف (اختياري)
                  </label>
                  
                  {/* Uploaded File Display */}
                  {uploadedFile ? (
                    <Card className="border-dashed bg-muted/30">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                              <File className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{uploadedFile.name}</p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Badge variant="outline" className="text-xs">{uploadedFile.type}</Badge>
                                <span>{formatFileSize(uploadedFile.size)}</span>
                                <span>•</span>
                                <span>{uploadedFile.text.length} حرف</span>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={removeUploadedFile}
                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer hover:border-green-500/50 hover:bg-green-50/50 dark:hover:bg-green-950/20 transition-all"
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        accept=".pdf,.docx,.doc,.txt,.rtf,.odt"
                        className="hidden"
                      />
                      {isUploading ? (
                        <div className="flex flex-col items-center gap-3">
                          <Loader2 className="h-10 w-10 text-green-500 animate-spin" />
                          <p className="text-sm text-muted-foreground">جاري قراءة الملف...</p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center">
                            <FileUp className="h-7 w-7 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium">اضغط لرفع ملف أو اسحب الملف هنا</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              PDF, Word (DOC, DOCX), TXT, RTF, ODT
                            </p>
                          </div>
                          <div className="flex flex-wrap justify-center gap-2 mt-2">
                            {SUPPORTED_FILE_TYPES.map((type) => (
                              <Badge key={type.ext} variant="secondary" className="text-xs">
                                {type.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Text Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    النص المراد تدقيقه
                  </label>
                  <Textarea
                    placeholder={
                      language === 'ar' 
                        ? 'أدخل النص العربي للتدقيق اللغوي والإملائي، أو ارفع ملف...'
                        : language === 'en'
                        ? 'Enter text for grammar and spelling check, or upload a file...'
                        : `Enter ${selectedLang?.name || 'text'} for grammar check...`
                    }
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      if (uploadedFile) {
                        setUploadedFile(null);
                      }
                    }}
                    className="min-h-[250px] text-base leading-relaxed"
                    dir={selectedLang?.rtl ? 'rtl' : 'ltr'}
                    disabled={isLoading}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{text.split(/\s+/).filter(w => w.length > 0).length} كلمة</span>
                    <span>{text.length} حرف</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    onClick={handleCheck}
                    disabled={isLoading || !text.trim()}
                    className="min-w-[180px]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin ml-2" />
                        جاري التدقيق...
                      </>
                    ) : (
                      <>
                        <SpellCheck className="h-4 w-4 ml-2" />
                        تدقيق النص
                      </>
                    )}
                  </Button>
                  {text.trim() && (
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => {
                        setText('');
                        setResult(null);
                        setError(null);
                        setUploadedFile(null);
                      }}
                      disabled={isLoading}
                    >
                      <RefreshCw className="h-4 w-4 ml-2" />
                      نص جديد
                    </Button>
                  )}
                </div>
              </TabsContent>

              {/* Result Tab */}
              <TabsContent value="result" className="space-y-6">
                {result && (
                  <>
                    {/* Score and Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {/* Score Card */}
                      <Card className="md:col-span-1">
                        <CardContent className="p-6 text-center">
                          <div className="relative w-24 h-24 mx-auto mb-3">
                            <svg className="w-24 h-24 transform -rotate-90">
                              <circle
                                cx="48"
                                cy="48"
                                r="40"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="none"
                                className="text-muted/20"
                              />
                              <circle
                                cx="48"
                                cy="48"
                                r="40"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="none"
                                strokeDasharray={`${result.score * 2.51} 251`}
                                className={getScoreColor(result.score)}
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className={`text-2xl font-bold ${getScoreColor(result.score)}`}>
                                {result.score}%
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">درجة النص</p>
                          <Badge className={`mt-2 ${result.score >= 80 ? 'bg-green-500' : result.score >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}>
                            {result.score >= 80 ? 'ممتاز' : result.score >= 60 ? 'جيد' : 'يحتاج تحسين'}
                          </Badge>
                        </CardContent>
                      </Card>

                      {/* Stats Cards */}
                      <Card className="border-red-200 bg-red-50 dark:bg-red-950/30">
                        <CardContent className="p-6 text-center">
                          <XCircle className="h-8 w-8 mx-auto mb-2 text-red-500" />
                          <p className="text-3xl font-bold text-red-500">{result.errorCount}</p>
                          <p className="text-sm text-muted-foreground">خطأ موجود</p>
                        </CardContent>
                      </Card>

                      <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/30">
                        <CardContent className="p-6 text-center">
                          <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                          <p className="text-3xl font-bold text-blue-500">{result.wordCount}</p>
                          <p className="text-sm text-muted-foreground">كلمة</p>
                        </CardContent>
                      </Card>

                      <Card className="border-purple-200 bg-purple-50 dark:bg-purple-950/30">
                        <CardContent className="p-6 text-center">
                          <BarChart3 className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                          <p className="text-3xl font-bold text-purple-500">{result.sentenceCount}</p>
                          <p className="text-sm text-muted-foreground">جملة</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Text Comparison */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Original Text with Errors Highlighted */}
                      <Card>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base flex items-center gap-2">
                              <XCircle className="h-5 w-5 text-red-500" />
                              النص الأصلي (مع الأخطاء)
                            </CardTitle>
                            <Badge variant="destructive">{result.errorCount} خطأ</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div 
                            className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg min-h-[150px] text-sm leading-relaxed overflow-auto max-h-[400px]"
                            dir={result.language.rtl ? 'rtl' : 'ltr'}
                          >
                            {renderHighlightedText(result.originalText, result.errors, false)}
                          </div>
                          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="inline-block w-3 h-3 bg-red-200 dark:bg-red-800 rounded"></span>
                            <span>النص الملغي</span>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Corrected Text */}
                      <Card>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base flex items-center gap-2">
                              <CheckCircle className="h-5 w-5 text-green-500" />
                              النص المصحح
                            </CardTitle>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => copyToClipboard(result.correctedText, 'corrected')}
                            >
                              {copied === 'corrected' ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div 
                            className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg min-h-[150px] text-sm leading-relaxed overflow-auto max-h-[400px]"
                            dir={result.language.rtl ? 'rtl' : 'ltr'}
                          >
                            {renderHighlightedText(result.originalText, result.errors, true)}
                          </div>
                          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="inline-block w-3 h-3 bg-green-200 dark:bg-green-800 rounded"></span>
                            <span>النص المُصحَّح</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Errors List by Type */}
                    {Object.keys(result.errorsByType).length > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <ListChecks className="h-5 w-5 text-indigo-500" />
                            تفاصيل الأخطاء والتصحيحات
                          </CardTitle>
                          <CardDescription>
                            قائمة بجميع الأخطاء المكتشفة مع الشرح والتصحيح المقترح
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Accordion type="multiple" className="space-y-2">
                            {Object.entries(result.errorsByType).map(([type, errors]) => (
                              <AccordionItem key={type} value={type} className="border rounded-lg">
                                <AccordionTrigger className="px-4 hover:no-underline">
                                  <div className="flex items-center gap-3">
                                    {getErrorTypeIcon(type)}
                                    <span className="font-medium">{type}</span>
                                    <Badge variant="secondary">{errors.length}</Badge>
                                  </div>
                                </AccordionTrigger>
                                <AccordionContent className="px-4 pb-4">
                                  <div className="space-y-3">
                                    {errors.map((err, index) => (
                                      <div key={index} className="p-4 bg-muted/30 rounded-lg space-y-3">
                                        {/* Original vs Corrected */}
                                        <div className="flex flex-wrap items-center gap-3">
                                          <div className="flex items-center gap-2">
                                            <span className="text-xs text-muted-foreground">الأصل:</span>
                                            <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded text-sm font-mono">
                                              {err.original}
                                            </span>
                                          </div>
                                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                          <div className="flex items-center gap-2">
                                            <span className="text-xs text-muted-foreground">التصحيح:</span>
                                            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded text-sm font-mono">
                                              {err.corrected}
                                            </span>
                                          </div>
                                        </div>
                                        
                                        {/* Context */}
                                        <div className="text-sm text-muted-foreground">
                                          <span className="font-medium">السياق: </span>
                                          <span className="italic">"{err.context}"</span>
                                        </div>

                                        {/* Explanation */}
                                        <div className="flex items-start gap-2 text-sm bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                                          <Info className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                          <span>{err.explanation}</span>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </AccordionContent>
                              </AccordionItem>
                            ))}
                          </Accordion>
                        </CardContent>
                      </Card>
                    )}

                    {/* Grammar Rules Reference */}
                    {result.grammarRules && result.grammarRules.length > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-teal-500" />
                            قواعد {result.language.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {result.grammarRules.map((rule, index) => (
                              <div key={index} className="p-3 bg-muted/30 rounded-lg">
                                <h4 className="font-medium text-sm text-teal-600 dark:text-teal-400">{rule.name}</h4>
                                <p className="text-xs text-muted-foreground mt-1">{rule.description}</p>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <Button
                        onClick={() => {
                          copyToClipboard(result.correctedText, 'full-corrected');
                        }}
                        className="gap-2"
                      >
                        {copied === 'full-corrected' ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        نسخ النص المصحح
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setActiveTab('input')}
                        className="gap-2"
                      >
                        <RefreshCw className="h-4 w-4" />
                        نص جديد
                      </Button>
                    </div>
                  </>
                )}
              </TabsContent>
            </Tabs>

            {/* Empty State */}
            {!result && !isLoading && activeTab === 'input' && !text.trim() && (
              <div className="text-center py-12 text-muted-foreground mt-6 border-2 border-dashed rounded-xl">
                <SpellCheck className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">أدخل النص أو ارفع ملفاً للتدقيق اللغوي</p>
                <p className="text-sm mt-1">يدعم جميع اللغات مع قواعد نحوية وإملائية متخصصة</p>
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  <Badge variant="outline" className="gap-1">
                    <Upload className="h-3 w-3" />
                    رفع ملفات
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    إملائي
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    نحوي
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    أسلوب
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    ترقيم
                  </Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
