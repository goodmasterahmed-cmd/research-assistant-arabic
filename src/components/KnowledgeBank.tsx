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
  BookOpen,
  Search,
  Loader2,
  ExternalLink,
  Download,
  FileText,
  Database,
  Globe,
  Filter,
  RefreshCw,
  Quote,
  Bookmark,
  Eye,
  Copy,
  CheckCircle,
  GraduationCap,
  Building2,
  Newspaper,
  Archive,
  Microscope,
  Scale,
  Palette,
  Laptop,
  Leaf,
  Heart,
  Stethoscope,
  FlaskConical,
  Sparkles,
  Calendar,
} from 'lucide-react';

interface Database {
  id: string;
  name: string;
  nameEn: string;
  url: string;
  description: string;
  type: string;
  count: string;
}

interface Discipline {
  id: string;
  name: string;
  nameEn: string;
}

interface SearchResult {
  title: string;
  authors: string[];
  abstract: string;
  journal: string;
  year: string;
  volume: string;
  issue: string;
  pages: string;
  doi: string;
  url: string;
  pdfUrl: string | null;
  source: string;
  keywords: string[];
  type: string;
}

export default function KnowledgeBank() {
  const [databases, setDatabases] = useState<Database[]>([]);
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const [selectedDatabase, setSelectedDatabase] = useState('ekb-journals');
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [savedArticles, setSavedArticles] = useState<SearchResult[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState({ journals: '', articles: '', downloads: '' });

  // تحميل البيانات الأولية
  useEffect(() => {
    fetchDatabases();
    loadSavedArticles();
  }, []);

  const fetchDatabases = async () => {
    try {
      const response = await fetch('/api/knowledge-bank?action=databases');
      const data = await response.json();
      setDatabases(data.databases || []);
      setDisciplines(data.disciplines || []);
      setStats(data.stats || { journals: '788+', articles: '216,000+', downloads: '53 مليون+' });
    } catch (error) {
      console.error('Error fetching databases:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadSavedArticles = () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('savedArticles');
      if (saved) {
        setSavedArticles(JSON.parse(saved));
      }
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setResults([]);
    
    try {
      const params = new URLSearchParams({
        action: 'search',
        query: searchQuery,
        database: selectedDatabase,
        discipline: selectedDiscipline,
      });
      
      const response = await fetch(`/api/knowledge-bank?${params}`);
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSaveArticle = (article: SearchResult) => {
    const newSaved = [...savedArticles];
    const exists = newSaved.findIndex(a => a.url === article.url);
    
    if (exists >= 0) {
      newSaved.splice(exists, 1);
    } else {
      newSaved.push(article);
    }
    
    setSavedArticles(newSaved);
    if (typeof window !== 'undefined') {
      localStorage.setItem('savedArticles', JSON.stringify(newSaved));
    }
  };

  const isArticleSaved = (article: SearchResult) => {
    return savedArticles.some(a => a.url === article.url);
  };

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      console.error('Copy error:', error);
    }
  };

  const getDatabaseIcon = (type: string) => {
    switch (type) {
      case 'journals': return <Newspaper className="h-5 w-5" />;
      case 'publisher': return <Building2 className="h-5 w-5" />;
      case 'database': return <Database className="h-5 w-5" />;
      case 'archive': return <Archive className="h-5 w-5" />;
      default: return <BookOpen className="h-5 w-5" />;
    }
  };

  const getDisciplineIcon = (id: string) => {
    switch (id) {
      case 'medicine': return <Heart className="h-4 w-4" />;
      case 'engineering': return <Laptop className="h-4 w-4" />;
      case 'science': return <FlaskConical className="h-4 w-4" />;
      case 'agriculture': return <Leaf className="h-4 w-4" />;
      case 'social': return <GraduationCap className="h-4 w-4" />;
      case 'law': return <Scale className="h-4 w-4" />;
      case 'arts': return <Palette className="h-4 w-4" />;
      case 'pharmacy': return <Microscope className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  return (
    <section id="knowledge-bank" className="py-16 bg-gradient-to-b from-teal-50/50 to-white dark:from-teal-950/20 dark:to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-xl">
          <CardHeader className="bg-gradient-to-l from-teal-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-teal-500/10 flex items-center justify-center text-teal-600">
                <Database className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-2xl">بنك المعرفة المصري</CardTitle>
                <CardDescription className="text-base">
                  ابحث في ملايين الأبحاث والمراجع العلمية من قواعد البيانات العالمية
                </CardDescription>
              </div>
              <div className="hidden md:flex gap-4 text-center">
                <div className="px-4 py-2 bg-teal-50 dark:bg-teal-950/30 rounded-lg">
                  <p className="text-2xl font-bold text-teal-600">{stats.journals}</p>
                  <p className="text-xs text-muted-foreground">مجلة علمية</p>
                </div>
                <div className="px-4 py-2 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{stats.articles}</p>
                  <p className="text-xs text-muted-foreground">مقال</p>
                </div>
                <div className="px-4 py-2 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
                  <p className="text-2xl font-bold text-amber-600">{stats.downloads}</p>
                  <p className="text-xs text-muted-foreground">تحميل</p>
                </div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-6">
            {/* Search Section */}
            <div className="mb-6">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="ابحث عن أبحاث علمية، مقالات، كتب..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-12 pr-10 pl-4 rounded-lg border bg-background text-base"
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <Button 
                  onClick={handleSearch} 
                  disabled={isSearching || !searchQuery.trim()}
                  className="h-12 px-8 bg-teal-600 hover:bg-teal-700"
                >
                  {isSearching ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <Search className="h-5 w-5 ml-2" />
                      بحث
                    </>
                  )}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowFilters(!showFilters)}
                  className="h-12"
                >
                  <Filter className="h-5 w-5 ml-2" />
                  فلاتر
                </Button>
              </div>

              {/* Filters */}
              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 p-4 bg-muted/30 rounded-lg">
                  <div>
                    <label className="text-sm font-medium mb-2 block">قاعدة البيانات</label>
                    <Select value={selectedDatabase} onValueChange={setSelectedDatabase}>
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {databases.map((db) => (
                          <SelectItem key={db.id} value={db.id}>
                            {db.name} ({db.count})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">التخصص</label>
                    <Select value={selectedDiscipline} onValueChange={setSelectedDiscipline}>
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {disciplines.map((disc) => (
                          <SelectItem key={disc.id} value={disc.id}>
                            {disc.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Access Databases */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {databases.slice(0, 4).map((db) => (
                <a
                  key={db.id}
                  href={db.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-lg border transition-all hover:shadow-md ${
                    selectedDatabase === db.id 
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30' 
                      : 'border-border hover:border-teal-300'
                  }`}
                  onClick={() => setSelectedDatabase(db.id)}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {getDatabaseIcon(db.type)}
                    <span className="font-medium text-sm">{db.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{db.count}</p>
                </a>
              ))}
            </div>

            {/* Search Results */}
            {isSearching ? (
              <div className="text-center py-16">
                <Loader2 className="h-12 w-12 mx-auto animate-spin text-teal-600 mb-4" />
                <p className="text-muted-foreground">جاري البحث في بنك المعرفة...</p>
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold flex items-center gap-2">
                    <FileText className="h-5 w-5 text-teal-600" />
                    نتائج البحث ({results.length})
                  </h3>
                  <Button variant="outline" size="sm" onClick={() => setResults([])}>
                    مسح النتائج
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {results.map((result, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex flex-col md:flex-row gap-4">
                          <div className="flex-1">
                            <h4 className="font-semibold text-lg mb-2 line-clamp-2">
                              <a 
                                href={result.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="hover:text-teal-600 transition-colors"
                              >
                                {result.title}
                              </a>
                            </h4>
                            
                            {result.authors.length > 0 && (
                              <p className="text-sm text-muted-foreground mb-2">
                                <strong>المؤلفون:</strong> {result.authors.slice(0, 3).join('، ')}
                                {result.authors.length > 3 && ` وآخرون (${result.authors.length - 3})`}
                              </p>
                            )}
                            
                            {result.abstract && (
                              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                {result.abstract}
                              </p>
                            )}
                            
                            <div className="flex flex-wrap gap-2 text-xs">
                              {result.journal && (
                                <Badge variant="outline">
                                  <Newspaper className="h-3 w-3 ml-1" />
                                  {result.journal}
                                </Badge>
                              )}
                              {result.year && (
                                <Badge variant="outline">
                                  <Calendar className="h-3 w-3 ml-1" />
                                  {result.year}
                                </Badge>
                              )}
                              {result.source && (
                                <Badge variant="secondary">
                                  <Globe className="h-3 w-3 ml-1" />
                                  {result.source}
                                </Badge>
                              )}
                              {result.doi && (
                                <Badge variant="outline" className="font-mono">
                                  DOI: {result.doi}
                                </Badge>
                              )}
                            </div>

                            {result.keywords.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-2">
                                {result.keywords.slice(0, 5).map((kw, i) => (
                                  <Badge key={i} variant="outline" className="text-xs">
                                    {kw}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                          
                          <div className="flex md:flex-col gap-2 justify-end">
                            {result.pdfUrl ? (
                              <Button asChild size="sm" className="bg-teal-600 hover:bg-teal-700">
                                <a href={result.pdfUrl} target="_blank" rel="noopener noreferrer">
                                  <Download className="h-4 w-4 ml-1" />
                                  PDF
                                </a>
                              </Button>
                            ) : (
                              <Button asChild size="sm" variant="outline">
                                <a href={result.url} target="_blank" rel="noopener noreferrer">
                                  <Eye className="h-4 w-4 ml-1" />
                                  عرض
                                </a>
                              </Button>
                            )}
                            
                            <Button 
                              size="sm" 
                              variant={isArticleSaved(result) ? "default" : "outline"}
                              onClick={() => handleSaveArticle(result)}
                            >
                              <Bookmark className={`h-4 w-4 ml-1 ${isArticleSaved(result) ? 'fill-current' : ''}`} />
                              {isArticleSaved(result) ? 'محفوظ' : 'حفظ'}
                            </Button>
                            
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => copyToClipboard(result.url, index)}
                            >
                              {copiedIndex === index ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Database className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">ابحث في بنك المعرفة المصري</p>
                <p className="text-sm mt-1">أدخل كلمات مفتاحية للبحث في ملايين الأبحاث والمراجع العلمية</p>
              </div>
            )}

            {/* Saved Articles Section */}
            {savedArticles.length > 0 && (
              <div className="mt-8 pt-6 border-t">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Bookmark className="h-5 w-5 text-amber-500" />
                  المقالات المحفوظة ({savedArticles.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {savedArticles.slice(0, 6).map((article, index) => (
                    <div key={index} className="p-3 bg-muted/30 rounded-lg flex items-start gap-3">
                      <FileText className="h-5 w-5 text-teal-500 flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <a 
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-sm line-clamp-1 hover:text-teal-600"
                        >
                          {article.title}
                        </a>
                        {article.year && (
                          <p className="text-xs text-muted-foreground">{article.year}</p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSaveArticle(article)}
                      >
                        <RefreshCw className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Official Links */}
            <div className="mt-8 pt-6 border-t">
              <Alert className="border-teal-200 bg-teal-50 dark:bg-teal-950/20">
                <Database className="h-4 w-4 text-teal-500" />
                <AlertTitle className="text-teal-700 dark:text-teal-400">
                  روابط بنك المعرفة المصري
                </AlertTitle>
                <AlertDescription className="text-teal-600 dark:text-teal-300">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                    <a 
                      href="https://journals.ekb.eg" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm hover:underline"
                    >
                      <Globe className="h-4 w-4" />
                      المجلات العلمية
                    </a>
                    <a 
                      href="https://www.springernature.com/gp/librarians/landing/ekb" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm hover:underline"
                    >
                      <BookOpen className="h-4 w-4" />
                      Springer Nature
                    </a>
                    <a 
                      href="https://www.sciencedirect.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm hover:underline"
                    >
                      <Sparkles className="h-4 w-4" />
                      Science Direct
                    </a>
                    <a 
                      href="https://www.jstor.org" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm hover:underline"
                    >
                      <Archive className="h-4 w-4" />
                      JSTOR
                    </a>
                  </div>
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
