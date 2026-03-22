'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Languages,
  Loader2,
  Copy,
  Check,
  AlertCircle,
  RefreshCw,
  ArrowRightLeft,
  Globe,
  FileText,
  BookOpen,
  Sparkles,
  Zap,
  ChevronRight,
  Upload,
  File,
  X,
  FileUp,
} from 'lucide-react';

interface Language {
  code: string;
  name: string;
  nameNative: string;
  rtl: boolean;
  family: string;
  dictionarySize: number;
  academicTermsSize: number;
  commonPhrasesSize: number;
}

interface TranslationResult {
  success: boolean;
  originalText: string;
  translatedText: string;
  sourceLanguage: {
    code: string;
    name: string;
    nameNative: string;
    rtl: boolean;
    detected?: boolean;
  };
  targetLanguage: {
    code: string;
    name: string;
    nameNative: string;
    rtl: boolean;
  };
  confidence: number;
  dictionaryMatches: { original: string; translated: string; type: string }[];
  wordCount: number;
  characterCount: number;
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

export default function Translator() {
  const [text, setText] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('ar');
  const [languages, setLanguages] = useState<Language[]>([]);
  const [result, setResult] = useState<TranslationResult | null>(null);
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
        const response = await fetch('/api/translate');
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

  const handleTranslate = async () => {
    if (!text.trim()) {
      setError('يرجى إدخال النص للترجمة');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          sourceLang: sourceLang === 'auto' ? undefined : sourceLang,
          targetLang,
          useAI: true,
          autoDetect: sourceLang === 'auto',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء الترجمة');
      }

      setResult(data);
      setActiveTab('result');
    } catch (err: any) {
      console.error('Translation error:', err);
      setError(err.message || 'حدث خطأ غير متوقع');
    } finally {
      setIsLoading(false);
    }
  };

  const swapLanguages = () => {
    if (sourceLang !== 'auto' && result) {
      const temp = sourceLang;
      setSourceLang(targetLang);
      setTargetLang(temp);
      setText(result.translatedText);
      setResult(null);
    } else if (sourceLang !== 'auto') {
      const temp = sourceLang;
      setSourceLang(targetLang);
      setTargetLang(temp);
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

  const getLanguageName = (code: string) => {
    if (code === 'auto') return 'كشف تلقائي';
    const lang = languages.find((l) => l.code === code);
    return lang ? `${lang.name} (${lang.nameNative})` : code;
  };

  const getSelectedLangRtl = (code: string) => {
    if (code === 'auto') return false;
    const lang = languages.find((l) => l.code === code);
    return lang?.rtl || false;
  };

  // Group languages by family
  const groupedLanguages = languages.reduce((acc, lang) => {
    const family = lang.family || 'Other';
    if (!acc[family]) acc[family] = [];
    acc[family].push(lang);
    return acc;
  }, {} as Record<string, Language[]>);

  const familyOrder = ['Semitic', 'Germanic', 'Romance', 'Slavic', 'Sino-Tibetan', 'Japonic', 'Koreanic', 'Indo-Iranian', 'Indo-Aryan', 'Turkic', 'Other'];

  return (
    <section id="translate" className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-violet-500/10 to-transparent border-b">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-600">
                  <Languages className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl">الترجمة الأكاديمية الشاملة</CardTitle>
                  <CardDescription>
                    ترجمة احترافية مع معاجم دقيقة لجميع لغات العالم ورفع الملفات
                  </CardDescription>
                </div>
              </div>
              {languages.length > 0 && (
                <Badge variant="outline" className="px-3 py-1">
                  <Globe className="h-4 w-4 ml-2" />
                  {languages.length} لغة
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
                  <Languages className="h-4 w-4" />
                  النتيجة
                </TabsTrigger>
              </TabsList>

              {/* Input Tab */}
              <TabsContent value="input" className="space-y-4">
                {/* Language Selection */}
                <div className="flex flex-wrap items-center gap-4">
                  {/* Source Language */}
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-sm font-medium mb-2 block">من لغة</label>
                    <Select value={sourceLang} onValueChange={setSourceLang} disabled={isLoading}>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="اختر اللغة المصدر" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">
                          <div className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-amber-500" />
                            <span>كشف تلقائي</span>
                          </div>
                        </SelectItem>
                        {familyOrder.map((family) => {
                          const langs = groupedLanguages[family];
                          if (!langs || langs.length === 0) return null;
                          return (
                            <div key={family}>
                              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted">
                                {family}
                              </div>
                              {langs.map((lang) => (
                                <SelectItem key={lang.code} value={lang.code}>
                                  <div className="flex items-center justify-between gap-4">
                                    <span>{lang.name}</span>
                                    <span className="text-muted-foreground text-xs">{lang.nameNative}</span>
                                  </div>
                                </SelectItem>
                              ))}
                            </div>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Swap Button */}
                  <Button
                    variant="outline"
                    size="icon"
                    className="mt-6"
                    onClick={swapLanguages}
                    disabled={sourceLang === 'auto' || isLoading}
                  >
                    <ArrowRightLeft className="h-4 w-4" />
                  </Button>

                  {/* Target Language */}
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-sm font-medium mb-2 block">إلى لغة</label>
                    <Select value={targetLang} onValueChange={setTargetLang} disabled={isLoading}>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="اختر اللغة الهدف" />
                      </SelectTrigger>
                      <SelectContent>
                        {familyOrder.map((family) => {
                          const langs = groupedLanguages[family];
                          if (!langs || langs.length === 0) return null;
                          return (
                            <div key={family}>
                              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted">
                                {family}
                              </div>
                              {langs.map((lang) => (
                                <SelectItem key={lang.code} value={lang.code}>
                                  <div className="flex items-center justify-between gap-4">
                                    <span>{lang.name}</span>
                                    <span className="text-muted-foreground text-xs">{lang.nameNative}</span>
                                  </div>
                                </SelectItem>
                              ))}
                            </div>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Language Info */}
                {sourceLang !== 'auto' && targetLang && (
                  <div className="flex flex-wrap gap-2">
                    {languages.find(l => l.code === sourceLang) && (
                      <Badge variant="outline" className="gap-1">
                        <BookOpen className="h-3 w-3" />
                        {languages.find(l => l.code === sourceLang)?.dictionarySize} مصطلح
                      </Badge>
                    )}
                    <Badge variant="secondary">
                      {getSelectedLangRtl(sourceLang) ? 'RTL' : 'LTR'} → {getSelectedLangRtl(targetLang) ? 'RTL' : 'LTR'}
                    </Badge>
                  </div>
                )}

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
                            <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center">
                              <File className="h-5 w-5 text-violet-600" />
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
                      className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer hover:border-violet-500/50 hover:bg-violet-50/50 dark:hover:bg-violet-950/20 transition-all"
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
                          <Loader2 className="h-10 w-10 text-violet-500 animate-spin" />
                          <p className="text-sm text-muted-foreground">جاري قراءة الملف...</p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-14 h-14 rounded-xl bg-violet-500/10 flex items-center justify-center">
                            <FileUp className="h-7 w-7 text-violet-600" />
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
                    النص المراد ترجمته
                  </label>
                  <Textarea
                    placeholder="أدخل النص للترجمة الأكاديمية..."
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      if (uploadedFile) {
                        setUploadedFile(null);
                      }
                    }}
                    className="min-h-[200px] text-base leading-relaxed"
                    dir={getSelectedLangRtl(sourceLang === 'auto' ? 'ar' : sourceLang) ? 'rtl' : 'ltr'}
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
                    onClick={handleTranslate}
                    disabled={isLoading || !text.trim()}
                    className="min-w-[180px]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin ml-2" />
                        جاري الترجمة...
                      </>
                    ) : (
                      <>
                        <Languages className="h-4 w-4 ml-2" />
                        ترجمة النص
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
                    {/* Language Info */}
                    <div className="flex flex-wrap items-center gap-3 p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="px-3 py-1">
                          {result.sourceLanguage.nameNative}
                        </Badge>
                        {result.sourceLanguage.detected && (
                          <Badge variant="secondary" className="gap-1">
                            <Sparkles className="h-3 w-3" />
                            مكتشف
                          </Badge>
                        )}
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      <Badge variant="default" className="px-3 py-1">
                        {result.targetLanguage.nameNative}
                      </Badge>
                      <div className="mr-auto flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">دقة الترجمة:</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full ${result.confidence >= 80 ? 'bg-green-500' : result.confidence >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                              style={{ width: `${result.confidence}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{result.confidence}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Translation Comparison */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Original Text */}
                      <Card>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base flex items-center gap-2">
                              <span className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 text-sm font-bold">
                                {result.sourceLanguage.nameNative.slice(0, 2)}
                              </span>
                              النص الأصلي
                            </CardTitle>
                            <Badge variant="outline">{result.wordCount} كلمة</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div
                            className="p-4 bg-muted/30 rounded-lg min-h-[150px] text-sm leading-relaxed overflow-auto max-h-[400px]"
                            dir={result.sourceLanguage.rtl ? 'rtl' : 'ltr'}
                          >
                            {result.originalText}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Translated Text */}
                      <Card className="border-violet-200">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base flex items-center gap-2">
                              <span className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-600 text-sm font-bold">
                                {result.targetLanguage.nameNative.slice(0, 2)}
                              </span>
                              النص المترجم
                            </CardTitle>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(result.translatedText, 'translation')}
                            >
                              {copied === 'translation' ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div
                            className="p-4 bg-violet-50 dark:bg-violet-950/20 rounded-lg min-h-[150px] text-sm leading-relaxed overflow-auto max-h-[400px]"
                            dir={result.targetLanguage.rtl ? 'rtl' : 'ltr'}
                          >
                            {result.translatedText}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Dictionary Matches */}
                    {result.dictionaryMatches && result.dictionaryMatches.length > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-teal-500" />
                            المصطلحات المترجمة
                          </CardTitle>
                          <CardDescription>
                            قائمة بالمصطلحات الأكاديمية والكلمات المترجمة من المعاجم
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {result.dictionaryMatches.map((match, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 px-3 py-2 bg-muted/30 rounded-lg"
                              >
                                <span className="font-medium">{match.original}</span>
                                <ChevronRight className="h-3 w-3 text-muted-foreground" />
                                <span className="text-primary">{match.translated}</span>
                                <Badge
                                  variant="outline"
                                  className={`text-xs ${
                                    match.type === 'academic'
                                      ? 'border-purple-500 text-purple-500'
                                      : match.type === 'phrase'
                                      ? 'border-blue-500 text-blue-500'
                                      : 'border-teal-500 text-teal-500'
                                  }`}
                                >
                                  {match.type === 'academic' ? 'أكاديمي' : match.type === 'phrase' ? 'عبارة' : 'معجم'}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card className="text-center">
                        <CardContent className="p-4">
                          <FileText className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                          <p className="text-xl font-bold">{result.wordCount}</p>
                          <p className="text-xs text-muted-foreground">كلمة</p>
                        </CardContent>
                      </Card>
                      <Card className="text-center">
                        <CardContent className="p-4">
                          <BookOpen className="h-6 w-6 mx-auto mb-2 text-teal-500" />
                          <p className="text-xl font-bold">{result.dictionaryMatches?.length || 0}</p>
                          <p className="text-xs text-muted-foreground">مصطلح مترجم</p>
                        </CardContent>
                      </Card>
                      <Card className="text-center">
                        <CardContent className="p-4">
                          <Globe className="h-6 w-6 mx-auto mb-2 text-violet-500" />
                          <p className="text-xl font-bold">{result.sourceLanguage.name}</p>
                          <p className="text-xs text-muted-foreground">من</p>
                        </CardContent>
                      </Card>
                      <Card className="text-center">
                        <CardContent className="p-4">
                          <Languages className="h-6 w-6 mx-auto mb-2 text-green-500" />
                          <p className="text-xl font-bold">{result.targetLanguage.name}</p>
                          <p className="text-xs text-muted-foreground">إلى</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <Button
                        onClick={() => copyToClipboard(result.translatedText, 'full-translation')}
                        className="gap-2"
                      >
                        {copied === 'full-translation' ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        نسخ الترجمة
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setText(result.translatedText);
                          setSourceLang(result.targetLanguage.code);
                          setTargetLang(result.sourceLanguage.code);
                          setResult(null);
                          setActiveTab('input');
                        }}
                        className="gap-2"
                      >
                        <ArrowRightLeft className="h-4 w-4" />
                        ترجمة عكسية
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
                <Languages className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">أدخل النص أو ارفع ملفاً للترجمة الأكاديمية</p>
                <p className="text-sm mt-1">يدعم جميع لغات العالم مع معاجم دقيقة</p>
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  <Badge variant="outline" className="gap-1">
                    <Upload className="h-3 w-3" />
                    رفع ملفات
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Sparkles className="h-3 w-3" />
                    كشف تلقائي
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Zap className="h-3 w-3" />
                    ذكاء اصطناعي
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <BookOpen className="h-3 w-3" />
                    معاجم دقيقة
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Globe className="h-3 w-3" />
                    مصطلحات أكاديمية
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
