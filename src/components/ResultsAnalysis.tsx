'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BarChart3,
  Loader2,
  Copy,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  PieChart,
  LineChart,
  FileText,
  Lightbulb,
  Target,
  Check,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  HelpCircle,
  Upload,
  File,
  FileSpreadsheet,
  FileCode,
  X,
  FileUp,
  AlertCircle,
  Play,
  Eye,
  EyeOff,
} from 'lucide-react';

const analysisTypes = [
  { id: 'quantitative', name: 'تحليل كمي' },
  { id: 'qualitative', name: 'تحليل نوعي' },
  { id: 'mixed', name: 'تحليل مختلط' },
  { id: 'comparative', name: 'تحليل مقارن' },
  { id: 'statistical', name: 'تحليل إحصائي' },
];

const researchFields = [
  { id: 'medicine', name: 'الطب والعلوم الصحية' },
  { id: 'engineering', name: 'الهندسة والتكنولوجيا' },
  { id: 'science', name: 'العلوم الطبيعية' },
  { id: 'arts', name: 'الآداب والعلوم الإنسانية' },
  { id: 'business', name: 'إدارة الأعمال والاقتصاد' },
  { id: 'education', name: 'التربية والتعليم' },
  { id: 'social', name: 'العلوم الاجتماعية' },
  { id: 'other', name: 'أخرى' },
];

const supportedFileTypes = [
  { ext: 'PDF', icon: File, color: 'text-red-500' },
  { ext: 'DOCX', icon: FileText, color: 'text-blue-500' },
  { ext: 'DOC', icon: FileText, color: 'text-blue-500' },
  { ext: 'XLSX', icon: FileSpreadsheet, color: 'text-green-500' },
  { ext: 'XLS', icon: FileSpreadsheet, color: 'text-green-500' },
  { ext: 'TXT', icon: FileCode, color: 'text-gray-500' },
  { ext: 'CSV', icon: FileSpreadsheet, color: 'text-emerald-500' },
  { ext: 'RTF', icon: FileText, color: 'text-purple-500' },
  { ext: 'ODT', icon: FileText, color: 'text-orange-500' },
  { ext: 'ODS', icon: FileSpreadsheet, color: 'text-teal-500' },
];

interface AnalysisResult {
  summary: string;
  keyFindings: {
    finding: string;
    significance: 'high' | 'medium' | 'low';
    percentage?: number;
  }[];
  statisticalAnalysis: {
    description: string;
    recommendations: string[];
  };
  interpretations: string[];
  comparisons: {
    aspect: string;
    result: string;
    trend: 'up' | 'down' | 'stable';
  }[];
  recommendations: string[];
  limitations: string[];
  suggestions: string[];
  conclusion: string;
  reliability: number;
  validityScore: number;
}

interface UploadedFile {
  name: string;
  type: string;
  size: number;
  charCount: number;
  text: string;
}

export default function ResultsAnalysis() {
  const [results, setResults] = useState('');
  const [researchQuestions, setResearchQuestions] = useState('');
  const [hypotheses, setHypotheses] = useState('');
  const [analysisType, setAnalysisType] = useState('');
  const [researchField, setResearchField] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  
  // File upload states
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Combine text from file and manual input
  const getCombinedText = (): string => {
    let combined = '';
    if (uploadedFile?.text) {
      combined = uploadedFile.text;
    }
    if (results.trim()) {
      if (combined) {
        combined += '\n\n' + results;
      } else {
        combined = results;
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
    setAnalysis(null); // Clear previous analysis

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Simulate progress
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
      console.error('Upload error:', error);
      setUploadError(error instanceof Error ? error.message : 'حدث خطأ أثناء رفع الملف');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeUploadedFile = () => {
    setUploadedFile(null);
    setUploadError(null);
    setAnalysis(null);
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

  const handleAnalyze = async () => {
    const combinedText = getCombinedText();
    if (!combinedText.trim()) return;
    
    setIsLoading(true);
    try {
      const response = await fetch('/api/results-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          results: combinedText, 
          researchQuestions, 
          hypotheses,
          analysisType, 
          researchField 
        }),
      });
      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (error) {
      console.error('Analysis error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const copySection = (sectionName: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedSection(sectionName);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const getSignificanceColor = (significance: string) => {
    switch (significance) {
      case 'high':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'medium':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getSignificanceLabel = (significance: string) => {
    switch (significance) {
      case 'high':
        return 'أهمية عالية';
      case 'medium':
        return 'أهمية متوسطة';
      case 'low':
        return 'أهمية منخفضة';
      default:
        return significance;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <ArrowUpRight className="h-4 w-4 text-green-500" />;
      case 'down':
        return <ArrowDownRight className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const hasContent = uploadedFile?.text || results.trim();

  return (
    <section id="analysis" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-emerald-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">تحليل نتائج البحث</CardTitle>
                <CardDescription>
                  ارفع ملف البحث للحصول على تحليل علمي متكامل للنتائج
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {/* Input Form */}
            <div className="space-y-4 mb-6">
              {/* File Upload Section */}
              <div className="space-y-3">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  رفع ملف البحث
                </label>
                
                <div className="flex flex-col gap-3">
                  {/* Supported file types */}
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

                  {/* Upload area */}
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
                          الحد الأقصى 20 ميجابايت • PDF, Word, Excel, TXT, CSV
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Upload error */}
                  {uploadError && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                      <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      <span>{uploadError}</span>
                    </div>
                  )}

                  {/* Uploaded file info */}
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
                          title={showPreview ? "إخفاء المعاينة" : "معاينة المحتوى"}
                        >
                          {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={removeUploadedFile}
                          className="text-red-600 hover:text-red-700 hover:bg-red-100"
                          title="إزالة الملف"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* File preview (hidden by default) */}
                  {uploadedFile && showPreview && (
                    <div className="p-4 bg-muted/50 border rounded-lg max-h-[200px] overflow-auto">
                      <p className="text-xs text-muted-foreground mb-2">معاينة المحتوى:</p>
                      <p className="text-sm whitespace-pre-wrap font-mono">{uploadedFile.text.substring(0, 1000)}{uploadedFile.text.length > 1000 ? '...' : ''}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground">أو أضف نتائج إضافية</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Additional text input (optional) */}
              <div className="space-y-2">
                <label className="text-sm font-medium">إضافة نتائج إضافية (اختياري)</label>
                <Textarea
                  placeholder="أضف ملاحظات أو نتائج إضافية لتضمينها في التحليل..."
                  value={results}
                  onChange={(e) => setResults(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">أسئلة البحث (اختياري)</label>
                  <Textarea
                    placeholder="أدخل أسئلة البحث الرئيسية..."
                    value={researchQuestions}
                    onChange={(e) => setResearchQuestions(e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">فرضيات البحث (اختياري)</label>
                  <Textarea
                    placeholder="أدخل فرضيات البحث..."
                    value={hypotheses}
                    onChange={(e) => setHypotheses(e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">نوع التحليل</label>
                  <Select value={analysisType} onValueChange={setAnalysisType}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="اختر نوع التحليل" />
                    </SelectTrigger>
                    <SelectContent>
                      {analysisTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">مجال البحث</label>
                  <Select value={researchField} onValueChange={setResearchField}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="اختر مجال البحث" />
                    </SelectTrigger>
                    <SelectContent>
                      {researchFields.map((field) => (
                        <SelectItem key={field.id} value={field.id}>
                          {field.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Analyze Button */}
            <Button
              size="lg"
              onClick={handleAnalyze}
              disabled={isLoading || !hasContent}
              className="w-full md:w-auto"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin ml-2" />
              ) : (
                <Play className="h-4 w-4 ml-2" />
              )}
              {isLoading ? 'جاري التحليل...' : 'تحليل نتائج البحث'}
            </Button>

            {/* Analysis Results */}
            {analysis && (
              <div className="mt-8 space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card className="bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-950/50 dark:to-green-900/30 border-green-200/50">
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold text-green-600">{analysis.keyFindings.length}</p>
                      <p className="text-sm text-green-700 dark:text-green-400">نتيجة رئيسية</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 border-blue-200/50">
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold text-blue-600">{analysis.reliability}%</p>
                      <p className="text-sm text-blue-700 dark:text-blue-400">معدل الثبات</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 border-purple-200/50">
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold text-purple-600">{analysis.validityScore}%</p>
                      <p className="text-sm text-purple-700 dark:text-purple-400">الصدق</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 border-amber-200/50">
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold text-amber-600">{analysis.recommendations.length}</p>
                      <p className="text-sm text-amber-700 dark:text-amber-400">توصية</p>
                    </CardContent>
                  </Card>
                </div>

                <Tabs defaultValue="summary" className="w-full">
                  <TabsList className="mb-6 flex flex-wrap h-auto gap-1 bg-transparent">
                    <TabsTrigger value="summary" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <FileText className="h-4 w-4 ml-1" />
                      الملخص
                    </TabsTrigger>
                    <TabsTrigger value="findings" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Target className="h-4 w-4 ml-1" />
                      النتائج الرئيسية
                    </TabsTrigger>
                    <TabsTrigger value="interpretations" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <PieChart className="h-4 w-4 ml-1" />
                      التفسيرات
                    </TabsTrigger>
                    <TabsTrigger value="recommendations" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Lightbulb className="h-4 w-4 ml-1" />
                      التوصيات
                    </TabsTrigger>
                  </TabsList>

                  {/* Summary Tab */}
                  <TabsContent value="summary">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <h3 className="font-semibold text-lg">ملخص التحليل</h3>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copySection('summary', analysis.summary)}
                          >
                            {copiedSection === 'summary' ? (
                              <Check className="h-4 w-4 text-green-500" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{analysis.summary}</p>
                        
                        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                          <h4 className="font-medium mb-2">الخلاصة</h4>
                          <p className="text-sm">{analysis.conclusion}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Key Findings Tab */}
                  <TabsContent value="findings">
                    <div className="space-y-4">
                      {analysis.keyFindings.map((finding, index) => (
                        <Card key={index} className="overflow-hidden">
                          <CardContent className="p-0">
                            <div className="flex items-stretch">
                              <div className={`w-2 ${finding.significance === 'high' ? 'bg-green-500' : finding.significance === 'medium' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                              <div className="flex-1 p-4">
                                <div className="flex items-start justify-between gap-4">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                      <Badge variant="outline" className={getSignificanceColor(finding.significance)}>
                                        {getSignificanceLabel(finding.significance)}
                                      </Badge>
                                      {finding.percentage !== undefined && (
                                        <Badge variant="secondary">{finding.percentage}%</Badge>
                                      )}
                                    </div>
                                    <p className="text-sm">{finding.finding}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Statistical Analysis */}
                    <Card className="mt-6">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                          <LineChart className="h-5 w-5 text-blue-500" />
                          التحليل الإحصائي
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm mb-4">{analysis.statisticalAnalysis.description}</p>
                        <div className="space-y-2">
                          {analysis.statisticalAnalysis.recommendations.map((rec, index) => (
                            <div key={index} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span>{rec}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Interpretations Tab */}
                  <TabsContent value="interpretations">
                    <div className="space-y-6">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base flex items-center gap-2">
                            <PieChart className="h-5 w-5 text-purple-500" />
                            تفسيرات النتائج
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {analysis.interpretations.map((interpretation, index) => (
                              <div key={index} className="flex items-start gap-3 p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
                                <div className="w-6 h-6 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs flex-shrink-0">
                                  {index + 1}
                                </div>
                                <p className="text-sm">{interpretation}</p>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Comparisons */}
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-cyan-500" />
                            المقارنات والاتجاهات
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {analysis.comparisons.map((comparison, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-2">
                                  {getTrendIcon(comparison.trend)}
                                  <span className="font-medium text-sm">{comparison.aspect}</span>
                                </div>
                                <span className="text-sm text-muted-foreground">{comparison.result}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* Recommendations Tab */}
                  <TabsContent value="recommendations">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base flex items-center gap-2 text-green-600">
                            <Lightbulb className="h-5 w-5" />
                            التوصيات
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {analysis.recommendations.map((rec, index) => (
                              <div key={index} className="flex items-start gap-2 p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm">{rec}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <div className="space-y-6">
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base flex items-center gap-2 text-amber-600">
                              <AlertTriangle className="h-5 w-5" />
                              حدود الدراسة
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2">
                              {analysis.limitations.map((limitation, index) => (
                                <div key={index} className="flex items-start gap-2 text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                                  <span>{limitation}</span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base flex items-center gap-2 text-blue-600">
                              <HelpCircle className="h-5 w-5" />
                              اقتراحات لدراسات مستقبلية
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2">
                              {analysis.suggestions.map((suggestion, index) => (
                                <div key={index} className="flex items-start gap-2 text-sm">
                                  <ArrowUpRight className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                  <span>{suggestion}</span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            )}

            {!analysis && !isLoading && !hasContent && (
              <div className="text-center py-16 text-muted-foreground mt-8 border-2 border-dashed rounded-xl">
                <BarChart3 className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">ارفع ملف البحث للحصول على تحليل متكامل</p>
                <p className="text-sm mt-1">سيتم تحليل النتائج وتقديم تفسيرات وتوصيات علمية</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
