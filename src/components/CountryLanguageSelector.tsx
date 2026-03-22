'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Globe, 
  MapPin, 
  Languages, 
  Database, 
  Building2, 
  FlaskConical,
  Check,
  ExternalLink,
  Search,
  Star,
} from 'lucide-react';
import { useUserSettings, countriesData, languagesData } from '@/contexts/UserSettingsContext';

export default function CountryLanguageSelector() {
  const { settings, updateSettings, countryData, languageData } = useUserSettings();
  const [isOpen, setIsOpen] = useState(false);
  const [tempCountry, setTempCountry] = useState(settings.country);
  const [tempLanguage, setTempLanguage] = useState(settings.language);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSave = () => {
    updateSettings({ country: tempCountry, language: tempLanguage });
    setIsOpen(false);
  };

  const countriesArray = Object.entries(countriesData).map(([code, data]) => ({
    code,
    ...data,
  }));

  const filteredCountries = countriesArray.filter(country =>
    country.name.includes(searchQuery) ||
    country.nameEn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group countries by region
  const arabCountries = filteredCountries.filter(c => 
    ['EG', 'SA', 'AE', 'QA', 'JO', 'MA', 'TN', 'DZ', 'KW', 'BH', 'OM', 'IQ', 'PS', 'SD', 'SY', 'LB', 'YE', 'LY', 'MR', 'SO', 'DJ', 'KM'].includes(c.code)
  );
  const europeanCountries = filteredCountries.filter(c => 
    ['GB', 'FR', 'DE', 'NL', 'BE', 'AT', 'CH', 'SE', 'IT', 'ES', 'PL', 'GR', 'TR'].includes(c.code)
  );
  const asianCountries = filteredCountries.filter(c => 
    ['JP', 'CN', 'KR', 'IN', 'PK', 'BD', 'MY', 'ID', 'IR'].includes(c.code)
  );
  const otherCountries = filteredCountries.filter(c => 
    ['US', 'CA', 'AU', 'BR', 'RU', 'NG', 'ZA'].includes(c.code)
  );

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="gap-2">
          <span className="text-lg">{countryData.flag}</span>
          <span className="hidden sm:inline">{countryData.name}</span>
          <Globe className="h-4 w-4 text-muted-foreground" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            اختر دولتك ولغتك
          </DialogTitle>
          <DialogDescription>
            حدد دولتك للوصول إلى قواعد البيانات والمراكز البحثية المحلية
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="country" className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="mb-4">
            <TabsTrigger value="country" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              الدولة
            </TabsTrigger>
            <TabsTrigger value="language" className="flex items-center gap-2">
              <Languages className="h-4 w-4" />
              اللغة
            </TabsTrigger>
            <TabsTrigger value="resources" className="flex items-center gap-2">
              <Database className="h-4 w-4" />
              الموارد
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-auto">
            {/* Country Tab */}
            <TabsContent value="country" className="mt-0">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="ابحث عن دولة..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pr-10 py-2 px-4 border rounded-lg"
                  />
                </div>

                {/* Arab Countries */}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">الدول العربية</h4>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {arabCountries.map((country) => (
                      <Button
                        key={country.code}
                        variant={tempCountry === country.code ? 'default' : 'outline'}
                        className="h-auto py-3 flex flex-col items-center gap-1"
                        onClick={() => setTempCountry(country.code)}
                      >
                        <span className="text-xl">{country.flag}</span>
                        <span className="text-xs">{country.name}</span>
                        {tempCountry === country.code && (
                          <Check className="h-3 w-3 text-green-500" />
                        )}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Other Countries */}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">دول أخرى</h4>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {otherCountries.map((country) => (
                      <Button
                        key={country.code}
                        variant={tempCountry === country.code ? 'default' : 'outline'}
                        className="h-auto py-3 flex flex-col items-center gap-1"
                        onClick={() => setTempCountry(country.code)}
                      >
                        <span className="text-xl">{country.flag}</span>
                        <span className="text-xs">{country.name}</span>
                        {tempCountry === country.code && (
                          <Check className="h-3 w-3 text-green-500" />
                        )}
                      </Button>
                    ))}
                    {europeanCountries.slice(0, 6).map((country) => (
                      <Button
                        key={country.code}
                        variant={tempCountry === country.code ? 'default' : 'outline'}
                        className="h-auto py-3 flex flex-col items-center gap-1"
                        onClick={() => setTempCountry(country.code)}
                      >
                        <span className="text-xl">{country.flag}</span>
                        <span className="text-xs">{country.name}</span>
                        {tempCountry === country.code && (
                          <Check className="h-3 w-3 text-green-500" />
                        )}
                      </Button>
                    ))}
                    {asianCountries.slice(0, 4).map((country) => (
                      <Button
                        key={country.code}
                        variant={tempCountry === country.code ? 'default' : 'outline'}
                        className="h-auto py-3 flex flex-col items-center gap-1"
                        onClick={() => setTempCountry(country.code)}
                      >
                        <span className="text-xl">{country.flag}</span>
                        <span className="text-xs">{country.name}</span>
                        {tempCountry === country.code && (
                          <Check className="h-3 w-3 text-green-500" />
                        )}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Language Tab */}
            <TabsContent value="language" className="mt-0">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {Object.entries(languagesData).map(([code, lang]) => (
                  <Button
                    key={code}
                    variant={tempLanguage === code ? 'default' : 'outline'}
                    className="h-auto py-4 flex flex-col items-center gap-2"
                    onClick={() => setTempLanguage(code)}
                  >
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-xs text-muted-foreground">{lang.nameEn}</span>
                    {tempLanguage === code && (
                      <Check className="h-4 w-4 text-green-500" />
                    )}
                  </Button>
                ))}
              </div>
            </TabsContent>

            {/* Resources Tab */}
            <TabsContent value="resources" className="mt-0">
              {tempCountry && countriesData[tempCountry] && (
                <div className="space-y-6">
                  {/* Selected Country Info */}
                  <Card className="bg-primary/5">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{countriesData[tempCountry].flag}</span>
                        <div>
                          <h3 className="font-bold text-lg">{countriesData[tempCountry].name}</h3>
                          <p className="text-sm text-muted-foreground">{countriesData[tempCountry].nameEn}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Databases */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Database className="h-4 w-4 text-blue-500" />
                      قواعد البيانات الوطنية
                    </h4>
                    <div className="space-y-2">
                      {countriesData[tempCountry].databases.map((db, index) => (
                        <Card key={index} className="hover:border-primary/50 transition-colors">
                          <CardContent className="p-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Database className="h-4 w-4 text-blue-500" />
                                <span className="font-medium">{db.name}</span>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => window.open(db.url, '_blank')}
                              >
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Universities */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-amber-500" />
                      الجامعات الرئيسية
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {countriesData[tempCountry].universities.map((uni, index) => (
                        <Badge key={index} variant="secondary" className="py-1 px-3">
                          {uni}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Research Centers */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <FlaskConical className="h-4 w-4 text-green-500" />
                      المراكز البحثية
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {countriesData[tempCountry].researchCenters.map((center, index) => (
                        <Badge key={index} variant="outline" className="py-1 px-3">
                          {center}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>
          </div>
        </Tabs>

        <div className="flex justify-between items-center pt-4 border-t mt-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">المحدد:</span>
            <Badge variant="secondary">
              {countriesData[tempCountry]?.flag} {countriesData[tempCountry]?.name}
            </Badge>
            <Badge variant="outline">
              {languagesData[tempLanguage]?.name}
            </Badge>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={handleSave}>
              <Check className="h-4 w-4 ml-2" />
              حفظ
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
