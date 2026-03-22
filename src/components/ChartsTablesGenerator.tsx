'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  BarChart3,
  Loader2,
  Upload,
  FileText,
  TableIcon,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Download,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Image as ImageIcon,
  Copy,
  Check,
  X,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { toPng } from 'html-to-image';

const chartTypes = [
  { id: 'bar', name: 'رسم بياني عمودي', icon: <BarChart3 className="h-4 w-4" /> },
  { id: 'pie', name: 'رسم دائري', icon: <PieChartIcon className="h-4 w-4" /> },
  { id: 'line', name: 'رسم خطي', icon: <LineChartIcon className="h-4 w-4" /> },
  { id: 'area', name: 'رسم مساحي', icon: <BarChart3 className="h-4 w-4" /> },
  { id: 'radar', name: 'رسم راداري', icon: <BarChart3 className="h-4 w-4" /> },
];

const COLORS = [
  '#4A1D96', '#059669', '#1E3A8A', '#DC2626', '#D97706', 
  '#7C3AED', '#0891B2', '#BE185D', '#059669', '#4F46E5'
];

interface DataTable {
  headers: string[];
  rows: string[][];
  title?: string;
}

interface ChartData {
  type: string;
  title: string;
  data: Record<string, any>[];
  xKey?: string;
  dataKeys?: string[];
  colors?: string[];
}

interface AnalysisResult {
  tables: DataTable[];
  charts: ChartData[];
  summary: string;
}

export default function ChartsTablesGenerator() {
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState('input');
  const [selectedChartType, setSelectedChartType] = useState('bar');
  const [copiedTable, setCopiedTable] = useState<number | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setIsLoading(true);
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
        throw new Error(data.error || 'فشل في قراءة الملف');
      }

      setContent(data.text || '');
    } catch (err: any) {
      console.error('File upload error:', err);
      setError(err.message || 'حدث خطأ أثناء قراءة الملف');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!content.trim()) {
      setError('يرجى إدخال المحتوى أو رفع ملف');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/charts-tables', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء التحليل');
      }

      if (data.result) {
        setResult(data.result);
        setActiveTab('tables');
      }
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError(err.message || 'حدث خطأ أثناء التحليل');
    } finally {
      setIsLoading(false);
    }
  };

  const copyTableToClipboard = (tableIndex: number) => {
    if (!result?.tables[tableIndex]) return;
    
    const table = result.tables[tableIndex];
    const csv = [
      table.headers.join('\t'),
      ...table.rows.map(row => row.join('\t'))
    ].join('\n');
    
    navigator.clipboard.writeText(csv);
    setCopiedTable(tableIndex);
    setTimeout(() => setCopiedTable(null), 2000);
  };

  const exportChartAsImage = async () => {
    if (!chartRef.current) return;
    
    try {
      const dataUrl = await toPng(chartRef.current, {
        backgroundColor: '#ffffff',
        pixelRatio: 2,
      });
      
      const link = document.createElement('a');
      link.download = 'chart.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export error:', err);
    }
  };

  const renderChart = (chart: ChartData, chartType?: string) => {
    const type = chartType || chart.type || selectedChartType;
    const data = chart.data || [];
    const xKey = chart.xKey || 'name';
    const dataKeys = chart.dataKeys || Object.keys(data[0] || {}).filter(k => k !== xKey);

    if (data.length === 0) {
      return (
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          لا توجد بيانات لعرضها
        </div>
      );
    }

    switch (type) {
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                dataKey={dataKeys[0] || 'value'}
                nameKey={xKey}
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );
      
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip />
              <Legend />
              {dataKeys.map((key, index) => (
                <Line 
                  key={key}
                  type="monotone" 
                  dataKey={key} 
                  stroke={COLORS[index % COLORS.length]}
                  strokeWidth={2}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip />
              <Legend />
              {dataKeys.map((key, index) => (
                <Area 
                  key={key}
                  type="monotone" 
                  dataKey={key} 
                  fill={COLORS[index % COLORS.length]}
                  stroke={COLORS[index % COLORS.length]}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        );
      
      case 'radar':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={data}>
              <PolarGrid />
              <PolarAngleAxis dataKey={xKey} />
              <PolarRadiusAxis />
              {dataKeys.map((key, index) => (
                <Radar 
                  key={key}
                  name={key}
                  dataKey={key} 
                  stroke={COLORS[index % COLORS.length]}
                  fill={COLORS[index % COLORS.length]}
                  fillOpacity={0.5}
                />
              ))}
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        );
      
      default: // bar
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xKey} />
              <YAxis />
              <Tooltip />
              <Legend />
              {dataKeys.map((key, index) => (
                <Bar 
                  key={key}
                  dataKey={key} 
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );
    }
  };

  const clearAll = () => {
    setContent('');
    setFileName('');
    setResult(null);
    setError(null);
    setActiveTab('input');
  };

  return (
    <section id="charts-tables" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-emerald-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">إنشاء الرسومات البيانية والجداول</CardTitle>
                <CardDescription>
                  قم برفع ملف أو إدخال نص للحصول على رسومات بيانية وجداول احترافية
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
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="input">
                  <Upload className="h-4 w-4 ml-2" />
                  إدخال البيانات
                </TabsTrigger>
                <TabsTrigger value="tables" disabled={!result}>
                  <TableIcon className="h-4 w-4 ml-2" />
                  الجداول
                </TabsTrigger>
                <TabsTrigger value="charts" disabled={!result}>
                  <BarChart3 className="h-4 w-4 ml-2" />
                  الرسومات البيانية
                </TabsTrigger>
              </TabsList>

              {/* Input Tab */}
              <TabsContent value="input" className="space-y-6">
                {/* File Upload */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">رفع ملف (PDF, Word, Text)</label>
                  <div className="flex items-center gap-4">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,.txt,.rtf"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isLoading}
                    >
                      <Upload className="h-4 w-4 ml-2" />
                      اختيار ملف
                    </Button>
                    {fileName && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        <span>{fileName}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => {
                            setFileName('');
                            setContent('');
                          }}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">أو</span>
                  </div>
                </div>

                {/* Text Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">إدخال النص مباشرة</label>
                  <Textarea
                    placeholder="أدخل المحتوى العلمي هنا... يمكنك لصق النتائج الإحصائية أو البيانات أو أي محتوى تريد تحويله إلى رسومات بيانية وجداول..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-48"
                    disabled={isLoading}
                  />
                  <p className="text-xs text-muted-foreground">
                    يمكنك لصق البيانات الإحصائية، نتائج الاستبيانات، المقارنات، أو أي محتوى علمي
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4">
                  <Button
                    size="lg"
                    onClick={handleAnalyze}
                    disabled={isLoading || !content.trim()}
                    className="min-w-[200px]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin ml-2" />
                        جاري التحليل...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 ml-2" />
                        تحليل وإنشاء
                      </>
                    )}
                  </Button>
                  {(content || fileName) && (
                    <Button
                      variant="outline"
                      onClick={clearAll}
                      disabled={isLoading}
                    >
                      <Trash2 className="h-4 w-4 ml-2" />
                      مسح الكل
                    </Button>
                  )}
                </div>
              </TabsContent>

              {/* Tables Tab */}
              <TabsContent value="tables" className="space-y-6">
                {result?.tables && result.tables.length > 0 ? (
                  <div className="space-y-6">
                    {result.tables.map((table, tableIndex) => (
                      <Card key={tableIndex} className="overflow-hidden">
                        <CardHeader className="bg-muted/50 py-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base">
                              {table.title || `جدول ${tableIndex + 1}`}
                            </CardTitle>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyTableToClipboard(tableIndex)}
                            >
                              {copiedTable === tableIndex ? (
                                <Check className="h-4 w-4 ml-2 text-green-500" />
                              ) : (
                                <Copy className="h-4 w-4 ml-2" />
                              )}
                              نسخ الجدول
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="overflow-x-auto">
                            <Table>
                              <TableHeader>
                                <TableRow className="bg-muted/30">
                                  {table.headers.map((header, headerIndex) => (
                                    <TableHead key={headerIndex} className="font-bold text-center">
                                      {header}
                                    </TableHead>
                                  ))}
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {table.rows.map((row, rowIndex) => (
                                  <TableRow key={rowIndex}>
                                    {row.map((cell, cellIndex) => (
                                      <TableCell key={cellIndex} className="text-center">
                                        {cell}
                                      </TableCell>
                                    ))}
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <TableIcon className="h-16 w-16 mx-auto mb-4 opacity-20" />
                    <p>لا توجد جداول مستخرجة</p>
                  </div>
                )}
              </TabsContent>

              {/* Charts Tab */}
              <TabsContent value="charts" className="space-y-6">
                {result?.charts && result.charts.length > 0 ? (
                  <div className="space-y-6">
                    {/* Chart Type Selector */}
                    <div className="flex items-center gap-4 flex-wrap">
                      <label className="text-sm font-medium">نوع الرسم:</label>
                      <div className="flex gap-2 flex-wrap">
                        {chartTypes.map((type) => (
                          <Button
                            key={type.id}
                            variant={selectedChartType === type.id ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setSelectedChartType(type.id)}
                          >
                            {type.icon}
                            <span className="mr-2">{type.name}</span>
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Charts */}
                    {result.charts.map((chart, chartIndex) => (
                      <Card key={chartIndex} className="overflow-hidden">
                        <CardHeader className="bg-muted/50 py-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base">
                              {chart.title || `رسم بياني ${chartIndex + 1}`}
                            </CardTitle>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={exportChartAsImage}
                            >
                              <Download className="h-4 w-4 ml-2" />
                              تصدير كصورة
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="p-4">
                          <div ref={chartRef} className="bg-white p-4 rounded-lg">
                            {renderChart(chart, selectedChartType)}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <BarChart3 className="h-16 w-16 mx-auto mb-4 opacity-20" />
                    <p>لا توجد رسومات بيانية مستخرجة</p>
                  </div>
                )}

                {/* Custom Chart Builder */}
                {result?.tables && result.tables.length > 0 && (
                  <Card className="mt-8">
                    <CardHeader>
                      <CardTitle className="text-base">إنشاء رسم بياني مخصص</CardTitle>
                      <CardDescription>
                        اختر جدولاً لتحويله إلى رسم بياني
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select onValueChange={(value) => {
                          const tableIndex = parseInt(value);
                          if (result.tables[tableIndex]) {
                            const table = result.tables[tableIndex];
                            const newChart: ChartData = {
                              type: selectedChartType,
                              title: table.title || `رسم من الجدول ${tableIndex + 1}`,
                              data: table.rows.map(row => {
                                const obj: Record<string, any> = {};
                                table.headers.forEach((header, i) => {
                                  obj[header] = isNaN(parseFloat(row[i])) ? row[i] : parseFloat(row[i]);
                                });
                                return obj;
                              }),
                              xKey: table.headers[0],
                              dataKeys: table.headers.slice(1),
                            };
                            setResult(prev => prev ? {
                              ...prev,
                              charts: [...prev.charts, newChart]
                            } : null);
                          }
                        }}>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر جدولاً" />
                          </SelectTrigger>
                          <SelectContent>
                            {result.tables.map((table, index) => (
                              <SelectItem key={index} value={index.toString()}>
                                {table.title || `جدول ${index + 1}`}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground flex items-center">
                          سيتم إنشاء رسم بياني من الجدول المختار
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>

            {/* Summary */}
            {result?.summary && (
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">ملخص التحليل:</h4>
                <p className="text-sm text-muted-foreground">{result.summary}</p>
              </div>
            )}

            {/* Empty State */}
            {!result && !isLoading && activeTab === 'input' && (
              <div className="text-center py-12 text-muted-foreground mt-6 border-2 border-dashed rounded-xl">
                <BarChart3 className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">أدخل المحتوى العلمي</p>
                <p className="text-sm mt-1">ارفع ملفاً أو انسخ النص لتحويله إلى رسومات بيانية وجداول</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tips Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/30">
            <CardContent className="p-4">
              <BarChart3 className="h-8 w-8 text-emerald-500 mb-2" />
              <h4 className="font-medium mb-1">رسومات متنوعة</h4>
              <p className="text-xs text-muted-foreground">
                رسومات عمودية، دائرية، خطية، مساحية، ورادارية
              </p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30">
            <CardContent className="p-4">
              <TableIcon className="h-8 w-8 text-blue-500 mb-2" />
              <h4 className="font-medium mb-1">جداول منسقة</h4>
              <p className="text-xs text-muted-foreground">
                جداول احترافية قابلة للنسخ والتصدير
              </p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30">
            <CardContent className="p-4">
              <Download className="h-8 w-8 text-purple-500 mb-2" />
              <h4 className="font-medium mb-1">تصدير سهل</h4>
              <p className="text-xs text-muted-foreground">
                تصدير الرسومات كصور عالية الجودة
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
