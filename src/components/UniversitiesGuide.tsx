'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { GraduationCap, ExternalLink, Search, Globe, MapPin, Star } from 'lucide-react';

const countries = [
  { code: 'all', name: 'الكل' },
  { code: 'us', name: 'الولايات المتحدة' },
  { code: 'uk', name: 'المملكة المتحدة' },
  { code: 'de', name: 'ألمانيا' },
  { code: 'fr', name: 'فرنسا' },
  { code: 'ca', name: 'كندا' },
  { code: 'au', name: 'أستراليا' },
  { code: 'jp', name: 'اليابان' },
  { code: 'sa', name: 'السعودية' },
  { code: 'ae', name: 'الإمارات' },
  { code: 'eg', name: 'مصر' },
];

const specialties = [
  { code: 'all', name: 'الكل' },
  { code: 'medicine', name: 'الطب' },
  { code: 'engineering', name: 'الهندسة' },
  { code: 'science', name: 'العلوم' },
  { code: 'business', name: 'إدارة الأعمال' },
  { code: 'arts', name: 'الآداب' },
  { code: 'it', name: 'تقنية المعلومات' },
  { code: 'law', name: 'القانون' },
];

const universities = [
  {
    id: 1,
    name: 'Harvard University',
    nameAr: 'جامعة هارفارد',
    country: 'us',
    countryName: 'الولايات المتحدة',
    specialties: ['medicine', 'law', 'business', 'arts', 'science'],
    ranking: 1,
    url: 'https://www.harvard.edu',
    description: 'إحدى أعرق الجامعات الأمريكية والعالمية',
  },
  {
    id: 2,
    name: 'University of Oxford',
    nameAr: 'جامعة أكسفورد',
    country: 'uk',
    countryName: 'المملكة المتحدة',
    specialties: ['medicine', 'science', 'arts', 'law', 'business'],
    ranking: 2,
    url: 'https://www.ox.ac.uk',
    description: 'أقدم جامعة ناطقة بالإنجليزية في العالم',
  },
  {
    id: 3,
    name: 'MIT',
    nameAr: 'معهد ماساتشوستس للتكنولوجيا',
    country: 'us',
    countryName: 'الولايات المتحدة',
    specialties: ['engineering', 'science', 'it'],
    ranking: 3,
    url: 'https://www.mit.edu',
    description: 'من أفضل الجامعات في مجال الهندسة والتكنولوجيا',
  },
  {
    id: 4,
    name: 'Stanford University',
    nameAr: 'جامعة ستانفورد',
    country: 'us',
    countryName: 'الولايات المتحدة',
    specialties: ['engineering', 'business', 'medicine', 'science', 'it'],
    ranking: 4,
    url: 'https://www.stanford.edu',
    description: 'جامعة بحثية رائدة في وادي السيليكون',
  },
  {
    id: 5,
    name: 'University of Cambridge',
    nameAr: 'جامعة كامبريدج',
    country: 'uk',
    countryName: 'المملكة المتحدة',
    specialties: ['science', 'engineering', 'medicine', 'arts'],
    ranking: 5,
    url: 'https://www.cam.ac.uk',
    description: 'جامعة بحثية عريقة',
  },
  {
    id: 6,
    name: 'ETH Zurich',
    nameAr: 'المعهد الفيدرالي السويسري للتكنولوجيا',
    country: 'de',
    countryName: 'ألمانيا',
    specialties: ['engineering', 'science', 'it'],
    ranking: 6,
    url: 'https://ethz.ch',
    description: 'من أفضل الجامعات الأوروبية في الهندسة',
  },
  {
    id: 7,
    name: 'King Saud University',
    nameAr: 'جامعة الملك سعود',
    country: 'sa',
    countryName: 'السعودية',
    specialties: ['medicine', 'engineering', 'science', 'business', 'law', 'arts'],
    ranking: 150,
    url: 'https://www.ksu.edu.sa',
    description: 'أكبر جامعة في المملكة العربية السعودية',
  },
  {
    id: 8,
    name: 'Cairo University',
    nameAr: 'جامعة القاهرة',
    country: 'eg',
    countryName: 'مصر',
    specialties: ['medicine', 'engineering', 'science', 'business', 'law', 'arts'],
    ranking: 200,
    url: 'https://cu.edu.eg',
    description: 'أعرق الجامعات المصرية والعربية',
  },
  {
    id: 9,
    name: 'United Arab Emirates University',
    nameAr: 'جامعة الإمارات العربية المتحدة',
    country: 'ae',
    countryName: 'الإمارات',
    specialties: ['medicine', 'engineering', 'science', 'business', 'it'],
    ranking: 180,
    url: 'https://www.uaeu.ac.ae',
    description: 'أول وأكبر جامعة في الإمارات',
  },
  {
    id: 10,
    name: 'University of Toronto',
    nameAr: 'جامعة تورنتو',
    country: 'ca',
    countryName: 'كندا',
    specialties: ['medicine', 'engineering', 'science', 'business', 'arts', 'it'],
    ranking: 18,
    url: 'https://www.utoronto.ca',
    description: 'من أفضل الجامعات الكندية',
  },
];

export default function UniversitiesGuide() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const filteredUniversities = universities.filter((uni) => {
    const matchesSearch = uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.nameAr.includes(searchQuery) ||
      uni.description.includes(searchQuery);
    const matchesCountry = selectedCountry === 'all' || uni.country === selectedCountry;
    const matchesSpecialty = selectedSpecialty === 'all' || uni.specialties.includes(selectedSpecialty);
    return matchesSearch && matchesCountry && matchesSpecialty;
  });

  return (
    <section id="universities" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-cyan-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-600">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">دليل الجامعات والمعاهد</CardTitle>
                <CardDescription>
                  قاعدة بيانات للجامعات العالمية مع فلترة حسب التخصص والبلد
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="ابحث عن جامعة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
              </div>
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="البلد" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="التخصص" />
                </SelectTrigger>
                <SelectContent>
                  {specialties.map((spec) => (
                    <SelectItem key={spec.code} value={spec.code}>
                      {spec.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Results */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              {filteredUniversities.length > 0 ? (
                filteredUniversities.map((uni) => (
                  <Card key={uni.id} className="hover:border-primary/30 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold text-lg">{uni.nameAr}</h4>
                            <span className="text-muted-foreground text-sm">({uni.name})</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{uni.description}</p>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="gap-1">
                              <MapPin className="h-3 w-3" />
                              {uni.countryName}
                            </Badge>
                            <Badge variant="secondary" className="gap-1">
                              <Star className="h-3 w-3" />
                              الترتيب: #{uni.ranking}
                            </Badge>
                            {uni.specialties.slice(0, 3).map((spec) => (
                              <Badge key={spec} variant="outline" className="text-xs">
                                {specialties.find(s => s.code === spec)?.name}
                              </Badge>
                            ))}
                            {uni.specialties.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{uni.specialties.length - 3}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => window.open(uni.url, '_blank')}
                        >
                          <Globe className="h-4 w-4 ml-2" />
                          زيارة الموقع
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <GraduationCap className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>لم يتم العثور على جامعات مطابقة للبحث</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
