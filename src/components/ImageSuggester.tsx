'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Image as ImageIcon,
  Loader2,
  Search,
  ExternalLink,
  Download,
  Info,
  CheckCircle,
  AlertCircle,
  Grid3X3,
  List,
  Sparkles,
  Lightbulb,
  Copy,
  Check,
  BookOpen,
  Mic,
  FileImage,
  BarChart3,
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
  Globe,
} from 'lucide-react';

const researchFields = [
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

const imageTypes = [
  { id: 'illustration', name: 'شكل توضيحي', icon: FileImage, desc: 'رسومات توضيحية للمفاهيم والأفكار' },
  { id: 'diagram', name: 'مخطط ورسوم بيانية', icon: BarChart3, desc: 'مخططات انسيابية ورسوم بيانية' },
  { id: 'photo', name: 'صورة توثيقية', icon: ImageIcon, desc: 'صور حقيقية للأشخاص والأماكن والحدث' },
  { id: 'scientific', name: 'صورة علمية', icon: BookOpen, desc: 'صور علمية ومعملية ومجهرية' },
  { id: 'infographic', name: 'إنفوجرافيك', icon: Lightbulb, desc: 'رسومات معلوماتية تفاعلية' },
  { id: 'presentation', name: 'صورة للعروض', icon: Mic, desc: 'صور مناسبة للعروض التقديمية' },
];

const licenseTypes = [
  { id: 'all', name: 'جميع التراخيص' },
  { id: 'cc0', name: 'مجانية تماماً (CC0)' },
  { id: 'cc-by', name: 'مع ذكر المصدر (CC BY)' },
  { id: 'public', name: 'ملكية عامة' },
  { id: 'academic', name: 'للاستخدام الأكاديمي فقط' },
];

const supportedFileTypes = [
  { ext: 'PDF', icon: File, color: 'text-red-500' },
  { ext: 'DOCX', icon: FileText, color: 'text-blue-500' },
  { ext: 'DOC', icon: FileText, color: 'text-blue-500' },
  { ext: 'XLSX', icon: FileSpreadsheet, color: 'text-green-500' },
  { ext: 'TXT', icon: FileCode, color: 'text-gray-500' },
];

const imageSources = [
  { id: 'unsplash', name: 'Unsplash', url: 'https://unsplash.com', license: 'CC0', bestFor: 'صور عالية الجودة' },
  { id: 'pexels', name: 'Pexels', url: 'https://www.pexels.com', license: 'Pexels License', bestFor: 'صور للأعمال' },
  { id: 'pixabay', name: 'Pixabay', url: 'https://pixabay.com', license: 'Pixabay License', bestFor: 'رسوم توضيحية' },
  { id: 'wikimedia', name: 'Wikimedia Commons', url: 'https://commons.wikimedia.org', license: 'CC متعددة', bestFor: 'صور تاريخية وعلمية' },
  { id: 'nasa', name: 'NASA Images', url: 'https://images.nasa.gov', license: 'مجانية', bestFor: 'صور الفضاء والعلوم' },
  { id: 'wellcome', name: 'Wellcome Collection', url: 'https://wellcomecollection.org', license: 'CC BY', bestFor: 'صور طبية' },
];

interface ImageResult {
  id: string;
  title: string;
  description?: string;
  source: string;
  sourceUrl: string;
  thumbnailUrl: string;
  license: string;
  photographer?: string;
  dimensions?: string;
  downloadUrl: string;
  relevance?: number;
  suggestedUse?: string;
}

interface AISuggestion {
  searchTerm: string;
  arabicTerm: string;
  description: string;
  imageType: string;
}

interface UploadedFile {
  name: string;
  type: string;
  size: number;
  charCount: number;
  text: string;
}

export default function ImageSuggester() {
  const [researchField, setResearchField] = useState('');
  const [imageType, setImageType] = useState('');
  const [licenseFilter, setLicenseFilter] = useState('all');
  const [results, setResults] = useState<ImageResult[]>([]);
  const [aiSuggestions, setAiSuggestions] = useState<AISuggestion[]>([]);
  const [researchAnalysis, setResearchAnalysis] = useState<{title: string; keywords: string[]; topics: string[]} | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedImage, setSelectedImage] = useState<ImageResult | null>(null);
  const [copiedCitation, setCopiedCitation] = useState<string | null>(null);
  
  // File upload states
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploadProgress(0);
    setIsUploading(true);
    setResults([]);
    setAiSuggestions([]);
    setResearchAnalysis(null);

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
      console.error('Upload error:', error);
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
    setResults([]);
    setAiSuggestions([]);
    setResearchAnalysis(null);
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

  const handleSearch = async () => {
    if (!uploadedFile?.text) return;
    
    setIsLoading(true);
    setResults([]);
    
    try {
      const response = await fetch('/api/image-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          researchText: uploadedFile.text,
          researchField,
          imageType,
          licenseFilter,
        }),
      });
      const data = await response.json();
      setResults(data.images || []);
      setAiSuggestions(data.aiSuggestions || []);
      setResearchAnalysis(data.researchAnalysis || null);
    } catch (error) {
      console.error('Image search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const openImageSource = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const copyCitation = (image: ImageResult) => {
    const citation = image.photographer 
      ? `${image.photographer} (${new Date().getFullYear()}). "${image.title}". ${image.source}. متاح على: ${image.sourceUrl}`
      : `"${image.title}". ${image.source} (${new Date().getFullYear()}). متاح على: ${image.sourceUrl}. الترخيص: ${image.license}`;
    
    navigator.clipboard.writeText(citation);
    setCopiedCitation(image.id);
    setTimeout(() => setCopiedCitation(null), 2000);
  };

  const handleSuggestionClick = (suggestion: AISuggestion) => {
    // Search with this specific suggestion
    setIsLoading(true);
    fetch('/api/image-search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        researchText: uploadedFile?.text,
        researchField,
        imageType,
        licenseFilter,
        specificTopic: suggestion.searchTerm,
      }),
    })
      .then(res => res.json())
      .then(data => {
        setResults(data.images || []);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  };

  return (
    <section id="images" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-pink-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-600">
                <ImageIcon className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">اقتراح صور موثقة للبحث</CardTitle>
                <CardDescription>
                  ارفع ملف البحث للحصول على صور متخصصة من مصادر موثوقة مع مراجعة مصادر البحث
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs defaultValue="search" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="search" className="flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  البحث المتخصص
                </TabsTrigger>
                <TabsTrigger value="sources" className="flex items-center gap-2">
                  <Grid3X3 className="h-4 w-4" />
                  مصادر الصور
                </TabsTrigger>
              </TabsList>

              {/* Search Tab */}
              <TabsContent value="search">
                {/* File Upload Section */}
                <div className="space-y-3 mb-6">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    رفع ملف البحث
                  </label>
                  
                  <div className="flex flex-col gap-3">
                    {/* Supported file types */}
                    <div className="flex flex-wrap gap-2">
                      {supportedFileTypes.map((type) => {
                        const Icon = type.icon;
                        return (
                          <Badge key={type.ext} variant="outline" className="text-xs">
                            <Icon className={`h-3 w-3 ml-1 ${type.color}`} />
                            {type.ext}
                          </Badge>
                        );
                      })}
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
                          <p className="text-sm text-muted-foreground">جاري استخراج المحتوى وتحليل البحث...</p>
                          <Progress value={uploadProgress} className="w-48 mx-auto h-2" />
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <FileUp className="h-10 w-10 mx-auto text-muted-foreground" />
                          <p className="text-sm font-medium">اضغط لرفع ملف البحث</p>
                          <p className="text-xs text-muted-foreground">
                            سيتم تحليل البحث واقتراح صور مناسبة من المصادر الموثوقة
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

                    {/* File preview */}
                    {uploadedFile && showPreview && (
                      <div className="p-4 bg-muted/50 border rounded-lg max-h-[200px] overflow-auto">
                        <p className="text-xs text-muted-foreground mb-2">معاينة المحتوى:</p>
                        <p className="text-sm whitespace-pre-wrap font-mono">{uploadedFile.text.substring(0, 1000)}{uploadedFile.text.length > 1000 ? '...' : ''}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Filters */}
                {uploadedFile && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">مجال البحث</label>
                      <Select value={researchField} onValueChange={setResearchField} disabled={isLoading}>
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
                    <div className="space-y-2">
                      <label className="text-sm font-medium">نوع الصورة</label>
                      <Select value={imageType} onValueChange={setImageType} disabled={isLoading}>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="اختر نوع الصورة" />
                        </SelectTrigger>
                        <SelectContent>
                          {imageTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              <div className="flex items-center gap-2">
                                <type.icon className="h-4 w-4" />
                                {type.name}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">فلترة حسب الترخيص</label>
                      <Select value={licenseFilter} onValueChange={setLicenseFilter} disabled={isLoading}>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="اختر نوع الترخيص" />
                        </SelectTrigger>
                        <SelectContent>
                          {licenseTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {/* Search Button */}
                {uploadedFile && (
                  <Button
                    size="lg"
                    onClick={handleSearch}
                    disabled={isLoading}
                    className="w-full md:w-auto mb-6"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin ml-2" />
                        جاري البحث...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 ml-2" />
                        البحث عن صور متخصصة
                      </>
                    )}
                  </Button>
                )}

                {/* Research Analysis */}
                {researchAnalysis && (
                  <Alert className="mb-6 border-blue-200 bg-blue-50 dark:bg-blue-950/20">
                    <BookOpen className="h-4 w-4 text-blue-600" />
                    <AlertDescription>
                      <div className="space-y-2">
                        <p className="font-medium text-blue-700 dark:text-blue-400">
                          تحليل البحث: {researchAnalysis.title}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          <span className="text-xs text-blue-600">الكلمات المفتاحية:</span>
                          {researchAnalysis.keywords?.slice(0, 10).map((kw, i) => (
                            <Badge key={i} variant="outline" className="text-xs">{kw}</Badge>
                          ))}
                        </div>
                      </div>
                    </AlertDescription>
                  </Alert>
                )}

                {/* AI Suggestions */}
                {aiSuggestions.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-500" />
                      اقتراحات بحثية مبنية على تحليل البحث
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {aiSuggestions.map((suggestion, index) => (
                        <Card 
                          key={index}
                          className="cursor-pointer hover:border-primary/50 transition-all group"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          <CardContent className="p-3">
                            <div className="flex items-start gap-2">
                              <Badge variant="outline" className="flex-shrink-0">
                                {suggestion.imageType}
                              </Badge>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm group-hover:text-primary transition-colors">
                                  {suggestion.arabicTerm}
                                </p>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  {suggestion.searchTerm}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                  {suggestion.description}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Loading State */}
                {isLoading && (
                  <div className="text-center py-16">
                    <Loader2 className="h-12 w-12 mx-auto animate-spin text-primary mb-4" />
                    <p className="text-muted-foreground">جاري تحليل البحث والبحث عن صور مناسبة...</p>
                    <p className="text-xs text-muted-foreground mt-1">يتم مراجعة المصادر الموثوقة</p>
                  </div>
                )}

                {/* View Toggle */}
                {results.length > 0 && !isLoading && (
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-muted-foreground">
                      تم العثور على <span className="font-semibold text-foreground">{results.length}</span> صورة متخصصة
                    </p>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={viewMode === 'grid' ? 'default' : 'ghost'}
                        size="icon"
                        onClick={() => setViewMode('grid')}
                      >
                        <Grid3X3 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={viewMode === 'list' ? 'default' : 'ghost'}
                        size="icon"
                        onClick={() => setViewMode('list')}
                      >
                        <List className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Results Grid/List */}
                {results.length > 0 && !isLoading ? (
                  viewMode === 'grid' ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {results.map((image) => (
                        <Card
                          key={image.id}
                          className="group overflow-hidden cursor-pointer hover:border-primary/50 transition-all"
                          onClick={() => setSelectedImage(image)}
                        >
                          <div className="aspect-square bg-muted relative overflow-hidden">
                            <img
                              src={image.thumbnailUrl}
                              alt={image.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            {image.relevance && (
                              <div className="absolute top-2 right-2">
                                <Badge className="bg-green-500 text-white text-[10px]">
                                  {image.relevance}% مطابقة
                                </Badge>
                              </div>
                            )}
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <Button
                                size="icon"
                                variant="secondary"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openImageSource(image.downloadUrl);
                                }}
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button
                                size="icon"
                                variant="secondary"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openImageSource(image.sourceUrl);
                                }}
                              >
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <CardContent className="p-3">
                            <p className="text-xs font-medium line-clamp-2 mb-1">{image.title}</p>
                            {image.suggestedUse && (
                              <p className="text-[10px] text-muted-foreground mb-1 line-clamp-1">
                                {image.suggestedUse}
                              </p>
                            )}
                            <div className="flex items-center gap-1 flex-wrap">
                              <Badge variant="outline" className="text-[10px] px-1">
                                {image.source}
                              </Badge>
                              <Badge variant="secondary" className="text-[10px] px-1">
                                {image.license}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {results.map((image) => (
                        <Card
                          key={image.id}
                          className="flex items-center gap-4 p-4 hover:border-primary/50 cursor-pointer"
                          onClick={() => setSelectedImage(image)}
                        >
                          <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0 relative">
                            <img
                              src={image.thumbnailUrl}
                              alt={image.title}
                              className="w-full h-full object-cover"
                            />
                            {image.relevance && (
                              <Badge className="absolute top-1 right-1 bg-green-500 text-white text-[10px]">
                                {image.relevance}%
                              </Badge>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium mb-1">{image.title}</p>
                            {image.description && (
                              <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{image.description}</p>
                            )}
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <Badge variant="outline">{image.source}</Badge>
                              <Badge variant="secondary">{image.license}</Badge>
                              {image.photographer && (
                                <span className="text-xs text-muted-foreground">
                                  المصور: {image.photographer}
                                </span>
                              )}
                            </div>
                            {image.suggestedUse && (
                              <p className="text-xs text-primary">
                                💡 {image.suggestedUse}
                              </p>
                            )}
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                copyCitation(image);
                              }}
                            >
                              {copiedCitation === image.id ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                openImageSource(image.downloadUrl);
                              }}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )
                ) : !isLoading && !uploadedFile && (
                  <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl">
                    <ImageIcon className="h-16 w-16 mx-auto mb-4 opacity-20" />
                    <p className="text-lg font-medium">ارفع ملف البحث للحصول على صور متخصصة</p>
                    <p className="text-sm mt-1">سيتم تحليل البحث واقتراح صور مناسبة من المصادر الموثوقة</p>
                  </div>
                )}

                {/* Image Detail Modal */}
                {selectedImage && (
                  <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
                    <Card className="max-w-4xl w-full max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
                      <div className="relative">
                        <img
                          src={selectedImage.thumbnailUrl}
                          alt={selectedImage.title}
                          className="w-full max-h-[40vh] object-contain bg-muted"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 left-2 bg-white/80 hover:bg-white"
                          onClick={() => setSelectedImage(null)}
                        >
                          ×
                        </Button>
                        {selectedImage.relevance && (
                          <Badge className="absolute top-2 right-2 bg-green-500 text-white">
                            {selectedImage.relevance}% مطابقة لموضوع البحث
                          </Badge>
                        )}
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-lg mb-2">{selectedImage.title}</h3>
                        {selectedImage.description && (
                          <p className="text-sm text-muted-foreground mb-3">{selectedImage.description}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          <Badge variant="outline">{selectedImage.source}</Badge>
                          <Badge variant="secondary">{selectedImage.license}</Badge>
                          {selectedImage.photographer && (
                            <span className="text-sm text-muted-foreground">
                              المصور: {selectedImage.photographer}
                            </span>
                          )}
                        </div>
                        {selectedImage.suggestedUse && (
                          <Alert className="mb-4">
                            <Lightbulb className="h-4 w-4 text-amber-500" />
                            <AlertDescription>
                              <span className="font-medium">الاستخدام المقترح: </span>
                              {selectedImage.suggestedUse}
                            </AlertDescription>
                          </Alert>
                        )}
                        <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg mb-4">
                          <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                            <Info className="h-4 w-4 text-blue-500" />
                            صيغة الاستشهاد بالصورة
                          </h4>
                          <p className="text-xs text-muted-foreground mb-2">
                            {selectedImage.photographer 
                              ? `${selectedImage.photographer} (${new Date().getFullYear()}). "${selectedImage.title}". ${selectedImage.source}. متاح على: ${selectedImage.sourceUrl}`
                              : `"${selectedImage.title}". ${selectedImage.source} (${new Date().getFullYear()}). متاح على: ${selectedImage.sourceUrl}. الترخيص: ${selectedImage.license}`
                            }
                          </p>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => copyCitation(selectedImage)}
                          >
                            {copiedCitation === selectedImage.id ? (
                              <>
                                <Check className="h-4 w-4 ml-1 text-green-500" />
                                تم النسخ
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4 ml-1" />
                                نسخ الاستشهاد
                              </>
                            )}
                          </Button>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Button onClick={() => openImageSource(selectedImage.downloadUrl)}>
                            <Download className="h-4 w-4 ml-2" />
                            تحميل الصورة
                          </Button>
                          <Button variant="outline" onClick={() => openImageSource(selectedImage.sourceUrl)}>
                            <ExternalLink className="h-4 w-4 ml-2" />
                            فتح المصدر
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </TabsContent>

              {/* Sources Tab */}
              <TabsContent value="sources">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {imageSources.map((source) => (
                    <Card key={source.id} className="hover:border-primary/50 transition-colors cursor-pointer group">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-600 flex-shrink-0 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                            <Globe className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-medium">{source.name}</h4>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 flex-shrink-0"
                                onClick={() => openImageSource(source.url)}
                              >
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              <Badge variant="outline" className="text-xs">{source.license}</Badge>
                              <Badge variant="secondary" className="text-xs">{source.bestFor}</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Tips */}
                <Card className="mt-6">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Info className="h-5 w-5 text-blue-500" />
                      نصائح لاستخدام الصور في البحث العلمي
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm">تحقق من الترخيص قبل الاستخدام</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm">اذكر المصدر دائماً في البحث</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm">اختر صور بدقة 300 DPI للطباعة</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm">تجنب صور الأشخاص بدون إذن</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm">احفظ معلومات الترخيص مع الصورة</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm">أضف تعليقاً توضيحياً لكل صورة</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
