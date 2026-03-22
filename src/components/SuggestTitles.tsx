'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Lightbulb, Loader2, Copy, RefreshCw, CheckCircle } from 'lucide-react';

const safeCopy = async (text: string) => {
  if (typeof window !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
  }
};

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

interface Suggestion {
  title: string;
  points: string[];
}

export default function SuggestTitles() {
  const [field, setField] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleSuggest = async () => {
    if (!field.trim() && !specialty) return;
    setIsLoading(true);
    try {
      const response = await fetch('/api/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ field, specialty }),
      });
      const data = await response.json();
      setSuggestions(data.suggestions || []);
    } catch (error) {
      console.error('Suggestion error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyTitle = async (title: string, index: number) => {
    await safeCopy(title);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section id="suggest" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-amber-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600">
                <Lightbulb className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">اقتراح عناوين البحث</CardTitle>
                <CardDescription>
                  احصل على اقتراحات ذكية لعناوين بحثية ونقاط رئيسية
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">مجال البحث / التخصص</label>
                <Input
                  placeholder="مثال: الذكاء الاصطناعي في التعليم"
                  value={field}
                  onChange={(e) => setField(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">التخصص العام</label>
                <Select value={specialty} onValueChange={setSpecialty}>
                  <SelectTrigger>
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
            </div>
            <Button
              size="lg"
              onClick={handleSuggest}
              disabled={isLoading || (!field.trim() && !specialty)}
              className="w-full md:w-auto"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin ml-2" />
              ) : (
                <Lightbulb className="h-4 w-4 ml-2" />
              )}
              اقترح العناوين
            </Button>

            {suggestions.length > 0 ? (
              <div className="mt-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">العناوين المقترحة</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSuggest}
                    disabled={isLoading}
                  >
                    <RefreshCw className="h-4 w-4 ml-2" />
                    اقتراحات أخرى
                  </Button>
                </div>
                <div className="space-y-4">
                  {suggestions.map((suggestion, index) => (
                    <Card key={index} className="hover:border-primary/30 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="secondary">عنوان {index + 1}</Badge>
                            </div>
                            <h4 className="font-medium text-lg mb-3">{suggestion.title}</h4>
                            {suggestion.points && suggestion.points.length > 0 && (
                              <div>
                                <p className="text-sm font-medium text-muted-foreground mb-2">
                                  النقاط الرئيسية للبحث:
                                </p>
                                <ul className="space-y-1">
                                  {suggestion.points.map((point, pIndex) => (
                                    <li key={pIndex} className="flex items-start gap-2 text-sm">
                                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => copyTitle(suggestion.title, index)}
                            title="نسخ العنوان"
                          >
                            {copiedIndex === index ? (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground mt-8">
                <Lightbulb className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p>أدخل مجال البحث أو اختر التخصص للحصول على اقتراحات</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
