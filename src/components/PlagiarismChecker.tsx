'use client';

import { useState, useRef } from 'react';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  FileCheck,
  Loader2,
  AlertTriangle,
  Copy,
  RefreshCw,
  CheckCircle,
  ExternalLink,
  Shield,
  AlertCircle,
  Info,
  Globe,
  Upload,
  File,
  FileSpreadsheet,
  FileCode,
  FileText,
  X,
  FileUp,
  Eye,
  EyeOff,
  Play,
  Wand2,
  Check,
  BookOpen,
  University,
  Sparkles,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { globalPlagiarismLimits } from '@/lib/plagiarism-limits';

interface MatchedSource {
  text: string;
  source: string;
  sourceUrl: string;
  similarity: number;
  context?: string;
}

interface PlagiarismResult {
  similarityPercentage: number;
  uniquePercentage: number;
  matchedSources: MatchedSource[];
  paraphrasingSuggestions: string[];
  rewrittenText?: string;
  rewrittenSimilarity?: number;
  analyzedText: string;
  wordCount: number;
  riskLevel: 'low' | 'medium' | 'high';
  recommendations: string[];
  plagiarismLimit: number;
  evaluation: {
    status: string;
    message: string;
    limit: number;
    recommendation: string;
  };
  applicableStandards: any[];
  strategies: any[];
}

interface UploadedFile {
  name: string;
  type: string;
  size: number;
  charCount: number;
  text: string;
}

const supportedFileTypes = [
  { ext: 'PDF', icon: File, color: 'text-red-500' },
  { ext: 'DOCX', icon: FileText, color: 'text-blue-500' },
  { ext: 'DOC', icon: FileText, color: 'text-blue-500' },
  { ext: 'XLSX', icon: FileSpreadsheet, color: 'text-green-500' },
  { ext: 'XLS', icon: FileSpreadsheet, color: 'text-green-500' },
  { ext: 'TXT', icon: FileCode, color: 'text-gray-500' },
  { ext: 'CSV', icon: FileSpreadsheet, color: 'text-emerald-500' },
  { ext: 'RTF', icon: FileText, color: 'text-purple-500' },
];

const countries = [
  { id: 'Egypt', name: 'مصر', limit: 20 },
  { id: 'Saudi Arabia', name: 'السعودية', limit: 20 },
  { id: 'UAE', name: 'الإمارات', limit: 20 },
  { id: 'Jordan', name: 'الأردن', limit: 20 },
  { id: 'United Kingdom', name: 'بريطانيا', limit: 15 },
  { id: 'United States', name: 'أمريكا', limit: 15 },
  { id: 'Germany', name: 'ألمانيا', limit: 15 },
  { id: 'France', name: 'فرنسا', limit: 15 },
  { id: 'Canada', name: 'كندا', limit: 15 },
  { id: 'Australia', name: 'أستراليا', limit: 15 },
  { id: 'China', name: 'الصين', limit: 20 },
  { id: 'Japan', name: 'اليابان', limit: 20 },
];

const documentTypes = [
  { id: 'thesis', name: 'رسالة ماجستير' },
  { id: 'dissertation', name: 'أطروحة دكتوراه' },
  { id: 'article', name: 'مقال علمي' },
  { id: 'assignment', name: 'بحث جامعي' },
];

export default function PlagiarismChecker() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<PlagiarismResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string>('Egypt');
  const [selectedDocType, setSelectedDocType] = useState<string>('thesis');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showRewriteDialog, setShowRewriteDialog] = useState(false);
  
  // File upload states
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getCombinedText = (): string => {
    let combined = '';
    if (uploadedFile?.text) {
      combined = uploadedFile.text;
    }
    if (text.trim()) {
      if (combined) {
        combined += '\n\n' + text;
      } else {
        combined = text;
      }
    }
    return combined;
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploadProgress(0);
    setIsUploading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 100);

      const response = await fetch('/api/file-extract', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء رفع الملف');
      }

      setUploadedFile({
        name: data.fileName,
        type: data.fileType,
        size: data.fileSize,
        charCount: data.charCount,
        text: data.text,
      });

    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'حدث خطأ أثناء رفع الملف');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeUploadedFile = () => {
    setUploadedFile(null);
    setUploadError(null);
    setResult(null);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} بايت`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} كيلوبايت`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} ميجابايت`;
  };

  const getFileIcon = (fileType: string) => {
    const found = supportedFileTypes.find(t => t.ext === fileType);
    if (found) {
      const Icon = found.icon;
      return <Icon className={`h-5 w-5 ${found.color}`} />;
    }
    return <File className="h-5 w-5 text-gray-500" />;
  };

  const handleCheck = async () => {
    const combinedText = getCombinedText();
    if (!combinedText.trim()) return;
    
    setIsLoading(true);
    setResult(null);
    
    try {
      const response = await fetch('/api/plagiarism', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          text: combinedText,
          country: selectedCountry,
          documentType: selectedDocType
        }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Plagiarism check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, index?: number) => {
    navigator.clipboard.writeText(text);
    if (index !== undefined) {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  const applyRewrittenText = () => {
    if (result?.rewrittenText) {
      setText(result.rewrittenText);
      setShowRewriteDialog(false);
      setResult(null);
    }
  };

  const getSimilarityColor = (percentage: number, limit: number = 20) => {
    if (percentage <= limit * 0.5) return 'text-green-500';
    if (percentage <= limit) return 'text-amber-500';
    return 'text-red-500';
  };

  const getSimilarityBgColor = (percentage: number, limit: number = 20) => {
    if (percentage <= limit * 0.5) return 'bg-green-500';
    if (percentage <= limit) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getRiskInfo = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low':
        return { 
          label: 'آمن', 
          color: 'text-green-500', 
          bgColor: 'bg-green-100 dark:bg-green-950/30',
          borderColor: 'border-green-200',
          icon: <CheckCircle className="h-5 w-5 text-green-500" />
        };
      case 'medium':
        return { 
          label: 'تحذير', 
          color: 'text-amber-500', 
          bgColor: 'bg-amber-100 dark:bg-amber-950/30',
          borderColor: 'border-amber-200',
          icon: <AlertTriangle className="h-5 w-5 text-amber-500" />
        };
      case 'high':
        return { 
          label: 'خطر', 
          color: 'text-red-500', 
          bgColor: 'bg-red-100 dark:bg-red-950/30',
          borderColor: 'border-red-200',
          icon: <AlertCircle className="h-5 w-5 text-red-500" />
        };
    }
  };

  const selectedCountryData = countries.find(c => c.id === selectedCountry);
  const combinedText = getCombinedText();
  const wordCount = combinedText.trim().split(/\s+/).filter(Boolean).length;
  const hasContent = uploadedFile?.text || text.trim();

  return (
    <section id="plagiarism" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-rose-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-600">
                <FileCheck className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">قياس نسبة الاقتباس والتدقيق العلمي</CardTitle>
                <CardDescription>
                  فحص شامل مع اقتراحات إعادة الصياغة التلقائية لتقليل نسبة التشابه
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {/* Country and Document Type Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <Card className="border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className="h-5 w-5 text-primary" />
                    <label className="text-sm font-medium">اختر الدولة</label>
                  </div>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.id} value={country.id}>
                          <div className="flex items-center justify-between gap-4">
                            <span>{country.name}</span>
                            <Badge variant="outline" className="text-xs">
                              الحد: {country.limit}%
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <label className="text-sm font-medium">نوع المستند</label>
                  </div>
                  <Select value={selectedDocType} onValueChange={setSelectedDocType}>
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {documentTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            </div>

            {/* Info Alert */}
            <Alert className="mb-6 bg-blue-50 dark:bg-blue-950/20 border-blue-200">
              <Info className="h-4 w-4 text-blue-500" />
              <AlertDescription className="text-sm">
                <strong>نسبة الاقتباس المسموح بها في {selectedCountryData?.name}:</strong> {selectedCountryData?.limit}% للـ {documentTypes.find(d => d.id === selectedDocType)?.name}
                <br />
                <span className="text-muted-foreground">سيتم اقتراح تعديلات تلقائية إذا تجاوزت النص هذه النسبة</span>
              </AlertDescription>
            </Alert>

            {/* File Upload Section */}
            <div className="space-y-3 mb-6">
              <label className="text-sm font-medium flex items-center gap-2">
                <Upload className="h-4 w-4" />
                رفع ملف البحث
              </label>
              
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  {supportedFileTypes.slice(0, 5).map((type) => {
                    const Icon = type.icon;
                    return (
                      <Badge key={type.ext} variant="outline" className="text-xs">
                        <Icon className={`h-3 w-3 ml-1 ${type.color}`} />
                        {type.ext}
                      </Badge>
                    );
                  })}
                  <Badge variant="outline" className="text-xs text-muted-foreground">
                    +{supportedFileTypes.length - 5} أخرى
                  </Badge>
                </div>

                <div 
                  className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer
                    ${isUploading ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50'}
                    ${uploadError ? 'border-red-300 bg-red-50' : ''}`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.csv,.rtf,.odt,.ods"
                    onChange={handleFileSelect}
                    disabled={isUploading}
                  />
                  
                  {isUploading ? (
                    <div className="space-y-3">
                      <Loader2 className="h-10 w-10 mx-auto text-primary animate-spin" />
                      <p className="text-sm text-muted-foreground">جاري استخراج المحتوى...</p>
                      <Progress value={uploadProgress} className="w-48 mx-auto h-2" />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <FileUp className="h-10 w-10 mx-auto text-muted-foreground" />
                      <p className="text-sm font-medium">اضغط لرفع الملف أو اسحبه هنا</p>
                      <p className="text-xs text-muted-foreground">
                        الحد الأقصى 20 ميجابايت • PDF, Word, Excel, TXT
                      </p>
                    </div>
                  )}
                </div>

                {uploadError && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span>{uploadError}</span>
                  </div>
                )}

                {uploadedFile && (
                  <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      {getFileIcon(uploadedFile.type)}
                      <div>
                        <p className="text-sm font-medium text-green-800">{uploadedFile.name}</p>
                        <p className="text-xs text-green-600">
                          {formatFileSize(uploadedFile.size)} • {uploadedFile.charCount.toLocaleString('ar-EG')} حرف
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPreview(!showPreview)}
                        className="text-green-600 hover:text-green-700 hover:bg-green-100"
                      >
                        {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={removeUploadedFile}
                        className="text-red-600 hover:text-red-700 hover:bg-red-100"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {uploadedFile && showPreview && (
                  <div className="p-4 bg-muted/50 border rounded-lg max-h-[200px] overflow-auto">
                    <p className="text-xs text-muted-foreground mb-2">معاينة المحتوى:</p>
                    <p className="text-sm whitespace-pre-wrap font-mono">{uploadedFile.text.substring(0, 1000)}{uploadedFile.text.length > 1000 ? '...' : ''}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground">أو أضف نصاً إضافياً</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Additional text input */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">إضافة نص إضافي (اختياري)</label>
                <Badge variant="outline">{wordCount} كلمة</Badge>
              </div>
              <Textarea
                placeholder="أضف نصاً إضافياً للتحقق من نسبة الاقتباس..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-[120px] resize-none"
                disabled={isLoading}
              />
            </div>

            {/* Check Button */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <Button
                size="lg"
                onClick={handleCheck}
                disabled={isLoading || !hasContent}
                className="min-w-[180px]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin ml-2" />
                    جاري الفحص...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 ml-2" />
                    فحص الاقتباس
                  </>
                )}
              </Button>
              {result && (
                <>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setResult(null);
                      setUploadedFile(null);
                      setText('');
                    }}
                    disabled={isLoading}
                  >
                    <RefreshCw className="h-4 w-4 ml-2" />
                    نص جديد
                  </Button>
                  {result.rewrittenText && (
                    <Button
                      variant="secondary"
                      onClick={() => setShowRewriteDialog(true)}
                    >
                      <Wand2 className="h-4 w-4 ml-2" />
                      النص المعاد صياغته
                    </Button>
                  )}
                </>
              )}
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="text-center py-12">
                <Loader2 className="h-12 w-12 mx-auto animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">جاري البحث في المصادر وتحليل النص...</p>
                <p className="text-xs text-muted-foreground mt-1">سيتم اقتراح تعديلات تلقائية إذا لزم الأمر</p>
              </div>
            )}

            {/* Results */}
            {result && !isLoading && (
              <div className="space-y-6 border-t pt-6">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  نتائج فحص الاقتباس
                </h3>

                {/* Risk Level Alert */}
                <Alert className={`${getRiskInfo(result.riskLevel).bgColor} ${getRiskInfo(result.riskLevel).borderColor} border`}>
                  <div className="flex items-center gap-3">
                    {getRiskInfo(result.riskLevel).icon}
                    <div>
                      <AlertDescription className="font-medium">
                        مستوى الخطر: {getRiskInfo(result.riskLevel).label}
                      </AlertDescription>
                      <AlertDescription className="text-xs mt-1">
                        {result.evaluation?.message} - {result.evaluation?.recommendation}
                      </AlertDescription>
                    </div>
                  </div>
                </Alert>

                {/* Similarity Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="relative overflow-hidden">
                    <div className={`absolute top-0 right-0 left-0 h-1 ${getSimilarityBgColor(result.similarityPercentage, result.plagiarismLimit)}`} />
                    <CardContent className="p-6 text-center">
                      <p className="text-sm text-muted-foreground mb-2">نسبة الاقتباس</p>
                      <p className={`text-4xl font-bold ${getSimilarityColor(result.similarityPercentage, result.plagiarismLimit)}`}>
                        {result.similarityPercentage}%
                      </p>
                      <Progress value={result.similarityPercentage} className="mt-4 h-2" />
                    </CardContent>
                  </Card>
                  <Card className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 left-0 h-1 bg-green-500" />
                    <CardContent className="p-6 text-center">
                      <p className="text-sm text-muted-foreground mb-2">نسبة التفرد</p>
                      <p className="text-4xl font-bold text-green-500">
                        {result.uniquePercentage}%
                      </p>
                      <Progress value={result.uniquePercentage} className="mt-4 h-2" />
                    </CardContent>
                  </Card>
                  <Card className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 left-0 h-1 bg-blue-500" />
                    <CardContent className="p-6 text-center">
                      <p className="text-sm text-muted-foreground mb-2">الحد المسموح</p>
                      <p className="text-4xl font-bold text-blue-500">
                        {result.plagiarismLimit}%
                      </p>
                      <p className="text-xs text-muted-foreground mt-4">
                        في {selectedCountryData?.name}
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 left-0 h-1 bg-purple-500" />
                    <CardContent className="p-6 text-center">
                      <p className="text-sm text-muted-foreground mb-2">المصادر المكتشفة</p>
                      <p className="text-4xl font-bold text-purple-500">
                        {result.matchedSources?.length || 0}
                      </p>
                      <p className="text-xs text-muted-foreground mt-4">
                        مصدر مشابه
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Auto Rewrite Suggestion */}
                {result.rewrittenText && result.similarityPercentage > result.plagiarismLimit && (
                  <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-green-500" />
                        تم إعادة صياغة النص تلقائياً
                      </CardTitle>
                      <CardDescription>
                        النص الجديد يقلل نسبة التشابه إلى ~{result.rewrittenSimilarity}%
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        <Button onClick={() => setShowRewriteDialog(true)}>
                          <Eye className="h-4 w-4 ml-2" />
                          عرض النص المعاد صياغته
                        </Button>
                        <Button variant="outline" onClick={() => copyToClipboard(result.rewrittenText!)}>
                          <Copy className="h-4 w-4 ml-2" />
                          نسخ
                        </Button>
                        <Button variant="secondary" onClick={applyRewrittenText}>
                          <Check className="h-4 w-4 ml-2" />
                          استخدام النص الجديد
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Matched Sources */}
                {result.matchedSources && result.matchedSources.length > 0 && (
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Globe className="h-5 w-5 text-primary" />
                        المصادر المشابهة المكتشفة
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {result.matchedSources.map((source, index) => (
                          <div key={index} className="flex items-start justify-between gap-4 p-4 border rounded-lg hover:border-primary/50 transition-colors">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <Badge 
                                  variant="outline" 
                                  className={getSimilarityColor(source.similarity, result.plagiarismLimit)}
                                >
                                  تشابه {source.similarity}%
                                </Badge>
                                <Badge variant="secondary">
                                  {source.source}
                                </Badge>
                              </div>
                              <p className="text-sm bg-red-50 dark:bg-red-950/30 p-3 rounded-lg mb-2 border-r-2 border-red-300">
                                "{source.text}"
                              </p>
                              {source.context && (
                                <p className="text-xs text-muted-foreground">
                                  السياق: {source.context}
                                </p>
                              )}
                            </div>
                            {source.sourceUrl && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => window.open(source.sourceUrl, '_blank')}
                                className="flex-shrink-0"
                              >
                                <ExternalLink className="h-4 w-4 ml-1" />
                                زيارة
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Paraphrasing Suggestions */}
                {result.paraphrasingSuggestions && result.paraphrasingSuggestions.length > 0 && (
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-blue-500" />
                        اقتراحات إعادة الصياغة
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {result.paraphrasingSuggestions.map((suggestion, index) => (
                          <div key={index} className="flex items-start justify-between gap-4 p-4 border rounded-lg hover:border-primary/50 transition-colors group">
                            <div className="flex items-start gap-3 flex-1">
                              <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600 flex-shrink-0 mt-0.5">
                                {index + 1}
                              </div>
                              <p className="text-sm leading-relaxed whitespace-pre-wrap">{suggestion}</p>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => copyToClipboard(suggestion, index)}
                              className={`flex-shrink-0 ${copiedIndex === index ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`}
                            >
                              {copiedIndex === index ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Recommendations */}
                {result.recommendations && result.recommendations.length > 0 && (
                  <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Shield className="h-5 w-5 text-blue-500" />
                        توصيات لتحسين النص
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {result.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <ArrowRight className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {/* Empty State */}
            {!result && !isLoading && !hasContent && (
              <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl">
                <FileCheck className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">ارفع ملف البحث للتحقق من نسبة الاقتباس</p>
                <p className="text-sm mt-1 max-w-md mx-auto">
                  سيتم اقتراح تعديلات تلقائية إذا تجاوزت نسبة الاقتباس الحد المسموح
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Rewrite Dialog */}
      <Dialog open={showRewriteDialog} onOpenChange={setShowRewriteDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-primary" />
              النص المعاد صياغته تلقائياً
            </DialogTitle>
            <DialogDescription>
              تم إعادة صياغة النص للحفاظ على المعنى مع تقليل نسبة التشابه إلى ~{result?.rewrittenSimilarity}%
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm whitespace-pre-wrap leading-relaxed">{result?.rewrittenText}</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => copyToClipboard(result?.rewrittenText || '')}>
                <Copy className="h-4 w-4 ml-2" />
                نسخ النص
              </Button>
              <Button variant="secondary" onClick={applyRewrittenText}>
                <Check className="h-4 w-4 ml-2" />
                استخدام هذا النص
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
