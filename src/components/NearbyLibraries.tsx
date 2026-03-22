'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  MapPin,
  Loader2,
  Navigation,
  Clock,
  Phone,
  ExternalLink,
  AlertCircle,
  Globe,
  Building2,
  Search,
  Satellite,
  BookOpen,
  FlaskConical,
  Microscope,
  Laptop,
  Factory,
  HeartPulse,
  Scale,
  GraduationCap,
  Landmark,
  Users,
  Star,
  Map,
  Info,
  ChevronRight,
  CheckCircle,
} from 'lucide-react';

interface Location {
  lat: number;
  lng: number;
  city?: string;
  country?: string;
}

interface Library {
  id: string;
  name: string;
  nameEn?: string;
  type: 'library' | 'research_center' | 'university' | 'archive';
  address: string;
  city: string;
  country: string;
  distance?: string;
  rating?: number;
  openNow?: boolean;
  phone?: string;
  website?: string;
  email?: string;
  openingHours?: string;
  specializations: string[];
  description?: string;
  lat: number;
  lng: number;
  isGlobal?: boolean;
}

// Major global libraries and research centers database
const globalLibraries: Library[] = [
  // Egypt
  {
    id: 'bibalex',
    name: 'مكتبة الإسكندرية',
    nameEn: 'Bibliotheca Alexandrina',
    type: 'library',
    address: 'شاطئ الشدي، الإسكندرية',
    city: 'الإسكندرية',
    country: 'مصر',
    rating: 4.9,
    website: 'https://www.bibalex.org',
    specializations: ['علوم', 'آداب', 'تاريخ', 'تراث'],
    description: 'من أهم المكتبات في العالم ومركز ثقافي عالمي',
    lat: 31.2089,
    lng: 29.9092,
  },
  {
    id: 'daralkotob',
    name: 'دار الكتب والوثائق القومية',
    nameEn: 'National Library and Archives of Egypt',
    type: 'library',
    address: 'القرية الذكية، الجيزة',
    city: 'القاهرة',
    country: 'مصر',
    rating: 4.5,
    website: 'https://www.darelkutub.gov.eg',
    specializations: ['تراث', 'وثائق', 'مخطوطات', 'تاريخ'],
    description: 'أكبر مكتبة في مصر ومن أقدم المكتبات الوطنية',
    lat: 30.0444,
    lng: 31.2357,
  },
  {
    id: 'cu-lib',
    name: 'مكتبة جامعة القاهرة',
    nameEn: 'Cairo University Library',
    type: 'university',
    address: 'جامعة القاهرة، الجيزة',
    city: 'الجيزة',
    country: 'مصر',
    rating: 4.3,
    website: 'https://cu.edu.eg',
    specializations: ['طب', 'هندسة', 'علوم', 'آداب', 'حقوق'],
    lat: 30.0261,
    lng: 31.2006,
  },
  {
    id: 'mrc',
    name: 'المركز القومي للبحوث',
    nameEn: 'National Research Centre',
    type: 'research_center',
    address: 'الدقي، الجيزة',
    city: 'الجيزة',
    country: 'مصر',
    rating: 4.4,
    website: 'https://www.nrc.sci.eg',
    specializations: ['علوم', 'طب', 'صيدلة', 'زراعة', 'هندسة'],
    description: 'أكبر مركز بحثي في مصر',
    lat: 30.0478,
    lng: 31.2103,
  },
  // USA
  {
    id: 'loc',
    name: 'مكتبة الكونغرس',
    nameEn: 'Library of Congress',
    type: 'library',
    address: '101 Independence Ave SE, Washington, DC',
    city: 'Washington',
    country: 'الولايات المتحدة',
    rating: 4.8,
    website: 'https://www.loc.gov',
    specializations: ['جميع التخصصات', 'تاريخ', 'قانون', 'علوم سياسية'],
    description: 'أكبر مكتبة في العالم',
    lat: 38.8887,
    lng: -77.0048,
  },
  {
    id: 'harvard-lib',
    name: 'مكتبة جامعة هارفارد',
    nameEn: 'Harvard University Library',
    type: 'university',
    address: 'Cambridge, Massachusetts',
    city: 'Cambridge',
    country: 'الولايات المتحدة',
    rating: 4.9,
    website: 'https://library.harvard.edu',
    specializations: ['طب', 'قانون', 'أعمال', 'علوم', 'آداب'],
    description: 'أكبر مكتبة أكاديمية في العالم',
    lat: 42.3745,
    lng: -71.1170,
  },
  {
    id: 'mit',
    name: 'معهد ماساتشوستس للتكنولوجيا',
    nameEn: 'MIT',
    type: 'research_center',
    address: 'Cambridge, Massachusetts',
    city: 'Cambridge',
    country: 'الولايات المتحدة',
    rating: 4.9,
    website: 'https://www.mit.edu',
    specializations: ['هندسة', 'تكنولوجيا', 'علوم الحاسب', 'فيزياء'],
    lat: 42.3601,
    lng: -71.0942,
  },
  // UK
  {
    id: 'bl',
    name: 'المكتبة البريطانية',
    nameEn: 'British Library',
    type: 'library',
    address: '96 Euston Road, London',
    city: 'لندن',
    country: 'المملكة المتحدة',
    rating: 4.7,
    website: 'https://www.bl.uk',
    specializations: ['جميع التخصصات', 'مخطوطات', 'خرائط', 'موسيقى'],
    description: 'المكتبة الوطنية للمملكة المتحدة',
    lat: 51.5299,
    lng: -0.1277,
  },
  {
    id: 'oxford',
    name: 'مكتبة بودليان - أكسفورد',
    nameEn: 'Bodleian Library, Oxford',
    type: 'university',
    address: 'Broad Street, Oxford',
    city: 'أكسفورد',
    country: 'المملكة المتحدة',
    rating: 4.8,
    website: 'https://www.bodleian.ox.ac.uk',
    specializations: ['جميع التخصصات', 'مخطوطات', 'تراث'],
    lat: 51.7532,
    lng: -1.2540,
  },
  // France
  {
    id: 'bnf',
    name: 'المكتبة الوطنية الفرنسية',
    nameEn: 'Bibliothèque nationale de France',
    type: 'library',
    address: 'Quai François-Mauriac, Paris',
    city: 'باريس',
    country: 'فرنسا',
    rating: 4.6,
    website: 'https://www.bnf.fr',
    specializations: ['جميع التخصصات', 'مخطوطات', 'خرائط', 'موسيقى'],
    lat: 48.8336,
    lng: 2.3760,
  },
  // Germany
  {
    id: 'staatsbibliothek',
    name: 'مكتبة برلين الحكومية',
    nameEn: 'Berlin State Library',
    type: 'library',
    address: 'Unter den Linden 8, Berlin',
    city: 'برلين',
    country: 'ألمانيا',
    rating: 4.5,
    website: 'https://www.sbb.spk-berlin.de',
    specializations: ['جميع التخصصات', 'تراث', 'مخطوطات شرقية'],
    lat: 52.5163,
    lng: 13.3923,
  },
  // Saudi Arabia
  {
    id: 'kfnl',
    name: 'مكتبة الملك فهد الوطنية',
    nameEn: 'King Fahd National Library',
    type: 'library',
    address: 'طريق الملك فهد، الرياض',
    city: 'الرياض',
    country: 'السعودية',
    rating: 4.7,
    website: 'https://www.kfnl.gov.sa',
    specializations: ['تراث', 'وثائق', 'تاريخ إسلامي', 'تربية'],
    lat: 24.6877,
    lng: 46.7219,
  },
  {
    id: 'kaust',
    name: 'جامعة الملك عبدالله للعلوم والتقنية',
    nameEn: 'KAUST',
    type: 'research_center',
    address: 'ثول، جدة',
    city: 'جدة',
    country: 'السعودية',
    rating: 4.8,
    website: 'https://www.kaust.edu.sa',
    specializations: ['علوم', 'هندسة', 'تكنولوجيا', 'طاقة', 'مياه'],
    lat: 22.3077,
    lng: 39.1025,
  },
  // UAE
  {
    id: 'qnl',
    name: 'مكتبة قطر الوطنية',
    nameEn: 'Qatar National Library',
    type: 'library',
    address: 'التعليم، الدوحة',
    city: 'الدوحة',
    country: 'قطر',
    rating: 4.8,
    website: 'https://www.qnl.qa',
    specializations: ['تراث عربي', 'تراث إسلامي', 'علوم'],
    lat: 25.3176,
    lng: 51.4360,
  },
  // Japan
  {
    id: 'ndl',
    name: 'المكتبة الوطنية اليابانية',
    nameEn: 'National Diet Library',
    type: 'library',
    address: 'Chiyoda City, Tokyo',
    city: 'طوكيو',
    country: 'اليابان',
    rating: 4.5,
    website: 'https://www.ndl.go.jp',
    specializations: ['جميع التخصصات', 'تراث ياباني'],
    lat: 35.6762,
    lng: 139.7448,
  },
  // China
  {
    id: 'nlc',
    name: 'المكتبة الوطنية الصينية',
    nameEn: 'National Library of China',
    type: 'library',
    address: 'Haidian District, Beijing',
    city: 'بكين',
    country: 'الصين',
    rating: 4.6,
    website: 'https://www.nlc.cn',
    specializations: ['جميع التخصصات', 'تراث صيني', 'مخطوطات'],
    lat: 39.9391,
    lng: 116.3225,
  },
  // WHO Research Centers
  {
    id: 'who-emro',
    name: 'مكتب منظمة الصحة العالمية - إقليم شرق المتوسط',
    nameEn: 'WHO EMRO',
    type: 'research_center',
    address: 'القاهرة، مصر',
    city: 'القاهرة',
    country: 'مصر',
    rating: 4.7,
    website: 'https://www.emro.who.int',
    specializations: ['صحة عامة', 'طب', 'أوبئة', 'صحة بيئية'],
    lat: 30.0444,
    lng: 31.2357,
  },
  // NASA
  {
    id: 'nasa',
    name: 'مركز ناسا للبحوث',
    nameEn: 'NASA Research Center',
    type: 'research_center',
    address: 'Washington, DC',
    city: 'واشنطن',
    country: 'الولايات المتحدة',
    rating: 4.9,
    website: 'https://www.nasa.gov',
    specializations: ['فضاء', 'فيزياء', 'هندسة طيران', 'علوم الأرض'],
    lat: 38.8796,
    lng: -77.0302,
  },
];

const specializations = [
  { id: 'all', name: 'جميع التخصصات', icon: Globe },
  { id: 'medicine', name: 'الطب والعلوم الصحية', icon: HeartPulse },
  { id: 'engineering', name: 'الهندسة والتكنولوجيا', icon: Factory },
  { id: 'science', name: 'العلوم الطبيعية', icon: FlaskConical },
  { id: 'humanities', name: 'الآداب والعلوم الإنسانية', icon: BookOpen },
  { id: 'law', name: 'القانون والعلوم السياسية', icon: Scale },
  { id: 'business', name: 'إدارة الأعمال والاقتصاد', icon: Users },
  { id: 'education', name: 'التربية والتعليم', icon: GraduationCap },
  { id: 'it', name: 'تقنية المعلومات وعلوم الحاسب', icon: Laptop },
  { id: 'agriculture', name: 'الزراعة والعلوم البيئية', icon: Microscope },
  { id: 'heritage', name: 'التراث والمخطوطات', icon: Landmark },
];

const countries = [
  { code: 'all', name: 'جميع الدول' },
  { code: 'EG', name: 'مصر' },
  { code: 'SA', name: 'السعودية' },
  { code: 'AE', name: 'الإمارات' },
  { code: 'QA', name: 'قطر' },
  { code: 'JO', name: 'الأردن' },
  { code: 'MA', name: 'المغرب' },
  { code: 'TN', name: 'تونس' },
  { code: 'US', name: 'الولايات المتحدة' },
  { code: 'GB', name: 'المملكة المتحدة' },
  { code: 'FR', name: 'فرنسا' },
  { code: 'DE', name: 'ألمانيا' },
  { code: 'JP', name: 'اليابان' },
  { code: 'CN', name: 'الصين' },
];

const types = [
  { id: 'all', name: 'الكل' },
  { id: 'library', name: 'مكتبات' },
  { id: 'research_center', name: 'مراكز بحثية' },
  { id: 'university', name: 'جامعات' },
  { id: 'archive', name: 'أرشيفات' },
];

export default function NearbyLibraries() {
  const [location, setLocation] = useState<Location | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedSpecialization, setSelectedSpecialization] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [libraries, setLibraries] = useState<Library[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('search');
  const [selectedLibrary, setSelectedLibrary] = useState<Library | null>(null);

  // Safe window.open helper
  const safeOpen = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank');
    }
  };

  const filteredLibraries = libraries.filter(lib => {
    const matchesCountry = selectedCountry === 'all' || lib.country.includes(
      countries.find(c => c.code === selectedCountry)?.name || ''
    );
    const matchesType = selectedType === 'all' || lib.type === selectedType;
    const matchesSpec = selectedSpecialization === 'all' || 
      lib.specializations.some(s => 
        s.toLowerCase().includes(specializations.find(sp => sp.id === selectedSpecialization)?.name?.toLowerCase() || '') ||
        s.includes(selectedSpecialization)
      );
    const matchesSearch = !searchQuery || 
      lib.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lib.nameEn?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lib.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCountry && matchesType && matchesSpec && matchesSearch;
  });

  const getLocation = () => {
    setIsLoadingLocation(true);
    setError(null);
    
    if (typeof window === 'undefined' || !navigator.geolocation) {
      setError('المتصفح لا يدعم خدمة تحديد الموقع');
      setIsLoadingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        
        // Try to get city name from coordinates
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=ar`
          );
          const data = await response.json();
          setLocation({
            lat: latitude,
            lng: longitude,
            city: data.address?.city || data.address?.town || data.address?.village,
            country: data.address?.country,
          });
        } catch (err) {
          console.error('Geocoding error:', err);
        }
        
        setIsLoadingLocation(false);
        searchLibraries(latitude, longitude);
      },
      (err) => {
        console.error('Geolocation error:', err);
        setError('فشل في تحديد موقعك. يرجى السماح بالوصول للموقع أو البحث يدوياً.');
        setIsLoadingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const searchLibraries = async (lat?: number, lng?: number) => {
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/libraries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          lat: lat || location?.lat, 
          lng: lng || location?.lng,
          query: searchQuery,
          country: selectedCountry,
          specialization: selectedSpecialization,
          type: selectedType,
        }),
      });
      const data = await response.json();
      
      if (data.libraries && data.libraries.length > 0) {
        setLibraries(data.libraries);
      } else {
        // Use global database
        setLibraries(globalLibraries);
      }
    } catch (err) {
      console.error('Error fetching libraries:', err);
      // Fallback to global database
      setLibraries(globalLibraries);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Load all libraries initially
    setLibraries(globalLibraries);
  }, []);

  const openInMaps = (library: Library) => {
    // Open in Google Maps with satellite view
    const url = `https://www.google.com/maps/search/?api=1&query=${library.lat},${library.lng}&basemap=satellite`;
    safeOpen(url);
  };

  const openInOpenStreetMap = (library: Library) => {
    const url = `https://www.openstreetmap.org/?mlat=${library.lat}&mlon=${library.lng}#map=15/${library.lat}/${library.lng}`;
    safeOpen(url);
  };

  const getDirections = (library: Library) => {
    if (location) {
      const url = `https://www.google.com/maps/dir/?api=1&origin=${location.lat},${location.lng}&destination=${library.lat},${library.lng}`;
      safeOpen(url);
    } else {
      const url = `https://www.google.com/maps/search/?api=1&query=${library.lat},${library.lng}`;
      safeOpen(url);
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'library': return { label: 'مكتبة', color: 'bg-blue-100 text-blue-700 dark:bg-blue-950/30', icon: BookOpen };
      case 'research_center': return { label: 'مركز بحثي', color: 'bg-purple-100 text-purple-700 dark:bg-purple-950/30', icon: FlaskConical };
      case 'university': return { label: 'جامعة', color: 'bg-amber-100 text-amber-700 dark:bg-amber-950/30', icon: GraduationCap };
      case 'archive': return { label: 'أرشيف', color: 'bg-teal-100 text-teal-700 dark:bg-teal-950/30', icon: Landmark };
      default: return { label: type, color: 'bg-gray-100 text-gray-700', icon: Building2 };
    }
  };

  return (
    <section id="libraries" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-lg">
          <CardHeader className="bg-gradient-to-l from-pink-500/10 to-transparent border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-600">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">المكتبات والمراكز البحثية العالمية</CardTitle>
                <CardDescription>
                  ابحث عن المكتبات والمراكز البحثية في جميع أنحاء العالم مع خرائط الأقمار الصناعية
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="search" className="flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  البحث
                </TabsTrigger>
                <TabsTrigger value="nearby" className="flex items-center gap-2">
                  <Navigation className="h-4 w-4" />
                  القريبة مني
                </TabsTrigger>
                <TabsTrigger value="map" className="flex items-center gap-2">
                  <Satellite className="h-4 w-4" />
                  الخريطة
                </TabsTrigger>
              </TabsList>

              {/* Search Tab */}
              <TabsContent value="search">
                {/* Search Filters */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="relative">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="ابحث بالاسم أو المدينة..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pr-10"
                    />
                  </div>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الدولة" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                    <SelectTrigger>
                      <SelectValue placeholder="التخصص" />
                    </SelectTrigger>
                    <SelectContent>
                      {specializations.map((spec) => (
                        <SelectItem key={spec.id} value={spec.id}>
                          <div className="flex items-center gap-2">
                            <spec.icon className="h-4 w-4" />
                            {spec.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder="النوع" />
                    </SelectTrigger>
                    <SelectContent>
                      {types.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Results */}
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-muted-foreground">
                    تم العثور على <span className="font-semibold text-foreground">{filteredLibraries.length}</span> نتيجة
                  </p>
                  {(selectedCountry !== 'all' || selectedSpecialization !== 'all' || selectedType !== 'all' || searchQuery) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedCountry('all');
                        setSelectedSpecialization('all');
                        setSelectedType('all');
                        setSearchQuery('');
                      }}
                    >
                      مسح الفلاتر
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredLibraries.map((library) => {
                    const typeInfo = getTypeLabel(library.type);
                    return (
                      <Card 
                        key={library.id} 
                        className="hover:border-primary/50 transition-all cursor-pointer group"
                        onClick={() => setSelectedLibrary(library)}
                      >
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-semibold group-hover:text-primary transition-colors">
                                  {library.name}
                                </h4>
                                {library.nameEn && (
                                  <p className="text-xs text-muted-foreground">{library.nameEn}</p>
                                )}
                              </div>
                              <Badge className={typeInfo.color}>
                                <typeInfo.icon className="h-3 w-3 ml-1" />
                                {typeInfo.label}
                              </Badge>
                            </div>
                            
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {library.city}، {library.country}
                            </div>

                            {library.description && (
                              <p className="text-xs text-muted-foreground line-clamp-2">
                                {library.description}
                              </p>
                            )}

                            <div className="flex flex-wrap gap-1">
                              {library.specializations.slice(0, 3).map((spec, i) => (
                                <Badge key={i} variant="outline" className="text-[10px]">
                                  {spec}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t">
                              <div className="flex items-center gap-2">
                                {library.rating && (
                                  <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                                    <span className="text-xs">{library.rating}</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center gap-1">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openInMaps(library);
                                  }}
                                >
                                  <Satellite className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    getDirections(library);
                                  }}
                                >
                                  <Navigation className="h-4 w-4" />
                                </Button>
                                {library.website && (
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      safeOpen(library.website);
                                    }}
                                  >
                                    <ExternalLink className="h-4 w-4" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>

              {/* Nearby Tab */}
              <TabsContent value="nearby">
                {!location ? (
                  <div className="text-center py-12">
                    {error ? (
                      <div className="space-y-4">
                        <AlertCircle className="h-12 w-12 mx-auto text-amber-500" />
                        <p className="text-muted-foreground">{error}</p>
                        <div className="flex justify-center gap-2">
                          <Button onClick={getLocation} disabled={isLoadingLocation}>
                            {isLoadingLocation ? (
                              <Loader2 className="h-4 w-4 animate-spin ml-2" />
                            ) : (
                              <Navigation className="h-4 w-4 ml-2" />
                            )}
                            تحديد موقعي
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <MapPin className="h-12 w-12 mx-auto text-muted-foreground opacity-20" />
                        <p className="text-muted-foreground">
                          اضغط على الزر للعثور على المكتبات والمراكز البحثية القريبة منك
                        </p>
                        <Button onClick={getLocation} disabled={isLoadingLocation} size="lg">
                          {isLoadingLocation ? (
                            <Loader2 className="h-4 w-4 animate-spin ml-2" />
                          ) : (
                            <Navigation className="h-4 w-4 ml-2" />
                          )}
                          تحديد موقعي
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Alert className="border-green-200 bg-green-50 dark:bg-green-950/20">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertTitle className="text-green-700 dark:text-green-400">
                        تم تحديد موقعك
                      </AlertTitle>
                      <AlertDescription className="text-sm text-green-600 dark:text-green-300">
                        {location.city && `${location.city}، `}{location.country}
                        <Button
                          variant="link"
                          className="p-0 h-auto mr-1"
                          onClick={getLocation}
                        >
                          تحديث
                        </Button>
                      </AlertDescription>
                    </Alert>

                    <Button onClick={() => searchLibraries()} disabled={isLoading} className="w-full">
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin ml-2" />
                      ) : (
                        <Search className="h-4 w-4 ml-2" />
                      )}
                      البحث عن المكتبات القريبة
                    </Button>
                  </div>
                )}
              </TabsContent>

              {/* Map Tab */}
              <TabsContent value="map">
                <Alert className="mb-4">
                  <Satellite className="h-4 w-4" />
                  <AlertTitle>خرائط الأقمار الصناعية</AlertTitle>
                  <AlertDescription>
                    يمكنك عرض المكتبات والمراكز البحثية على خرائط الأقمار الصناعية
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <Map className="h-5 w-5 text-blue-500" />
                      Google Maps
                    </h4>
                    <div className="space-y-2">
                      {filteredLibraries.slice(0, 5).map((lib) => (
                        <Button
                          key={lib.id}
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => openInMaps(lib)}
                        >
                          <MapPin className="h-4 w-4 ml-2 text-red-500" />
                          <span className="truncate">{lib.name}</span>
                        </Button>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      انقر على أي مكتبة لعرضها على خريطة Google مع عرض الأقمار الصناعية
                    </p>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <Globe className="h-5 w-5 text-green-500" />
                      OpenStreetMap
                    </h4>
                    <div className="space-y-2">
                      {filteredLibraries.slice(0, 5).map((lib) => (
                        <Button
                          key={lib.id}
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => openInOpenStreetMap(lib)}
                        >
                          <MapPin className="h-4 w-4 ml-2 text-green-500" />
                          <span className="truncate">{lib.name}</span>
                        </Button>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      انقر على أي مكتبة لعرضها على OpenStreetMap
                    </p>
                  </Card>
                </div>

                {/* Quick Links to Major Libraries */}
                <Card className="mt-4">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">روابط سريعة لأهم المكتبات العالمية</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => safeOpen('https://www.loc.gov')}
                      >
                        <ExternalLink className="h-3 w-3 ml-1" />
                        مكتبة الكونغرس
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => safeOpen('https://www.bl.uk')}
                      >
                        <ExternalLink className="h-3 w-3 ml-1" />
                        المكتبة البريطانية
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => safeOpen('https://www.bibalex.org')}
                      >
                        <ExternalLink className="h-3 w-3 ml-1" />
                        مكتبة الإسكندرية
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => safeOpen('https://www.bnf.fr')}
                      >
                        <ExternalLink className="h-3 w-3 ml-1" />
                        المكتبة الوطنية الفرنسية
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Library Detail Modal */}
            {selectedLibrary && (
              <div 
                className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
                onClick={() => setSelectedLibrary(null)}
              >
                <Card 
                  className="max-w-2xl w-full max-h-[90vh] overflow-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{selectedLibrary.name}</h3>
                        {selectedLibrary.nameEn && (
                          <p className="text-sm text-muted-foreground">{selectedLibrary.nameEn}</p>
                        )}
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => setSelectedLibrary(null)}>
                        ×
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Badge className={getTypeLabel(selectedLibrary.type).color}>
                          {getTypeLabel(selectedLibrary.type).label}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          {selectedLibrary.city}، {selectedLibrary.country}
                        </div>
                      </div>

                      {selectedLibrary.description && (
                        <p className="text-sm">{selectedLibrary.description}</p>
                      )}

                      <div>
                        <h4 className="font-medium mb-2">التخصصات</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedLibrary.specializations.map((spec, i) => (
                            <Badge key={i} variant="secondary">{spec}</Badge>
                          ))}
                        </div>
                      </div>

                      {selectedLibrary.address && (
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">العنوان</p>
                            <p className="text-sm text-muted-foreground">{selectedLibrary.address}</p>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <Button onClick={() => openInMaps(selectedLibrary)}>
                          <Satellite className="h-4 w-4 ml-2" />
                          عرض على الخريطة
                        </Button>
                        <Button variant="outline" onClick={() => getDirections(selectedLibrary)}>
                          <Navigation className="h-4 w-4 ml-2" />
                          الاتجاهات
                        </Button>
                      </div>

                      {selectedLibrary.website && (
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => safeOpen(selectedLibrary.website)}
                        >
                          <ExternalLink className="h-4 w-4 ml-2" />
                          زيارة الموقع الرسمي
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
