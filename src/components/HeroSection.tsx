'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowDown, 
  Sparkles, 
  BookOpen, 
  Users, 
  Award, 
  Search, 
  FileText, 
  Globe,
  Shield,
  Zap,
  Star
} from 'lucide-react';

const stats = [
  { label: 'مصدر بحثي', value: '+500', icon: <BookOpen className="h-5 w-5" /> },
  { label: 'جامعة عالمية', value: '+193', icon: <Award className="h-5 w-5" /> },
  { label: 'باحث مستفيد', value: '+10K', icon: <Users className="h-5 w-5" /> },
];

const quickFeatures = [
  { icon: <Search className="h-6 w-6" />, title: 'بحث ذكي', desc: 'في المكتبات العالمية' },
  { icon: <FileText className="h-6 w-6" />, title: 'تدقيق لغوي', desc: 'نحوي وإملائي' },
  { icon: <Globe className="h-6 w-6" />, title: 'ترجمة أكاديمية', desc: 'بجودة عالية' },
  { icon: <Shield className="h-6 w-6" />, title: 'قياس الاقتباس', desc: 'بدقة متناهية' },
];

export default function HeroSection() {
  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative pt-20 pb-20 overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute inset-0 hero-pattern opacity-30" />
      
      {/* Animated Decorative Elements */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute top-40 right-20 w-48 h-48 bg-emerald-500/10 rounded-full blur-[80px]" />
      
      {/* Top Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <Badge variant="secondary" className="px-4 py-2 text-sm bg-primary/10 border-primary/20">
              <Sparkles className="h-4 w-4 ml-2 text-primary" />
              مدعوم بالذكاء الاصطناعي
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm">
              <Star className="h-4 w-4 ml-2 text-yellow-500" />
              الأكثر استخداماً في الوطن العربي
            </Badge>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">مساعد الباحث</span>
            <br />
            <span className="text-foreground text-3xl sm:text-4xl lg:text-5xl">
              أداة البحث العلمي الشاملة
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-4xl mx-auto mb-10 leading-relaxed">
            منصة متكاملة لمساعدة الباحثين في جميع مراحل البحث العلمي، من اقتراح العناوين وخطط البحث
            إلى التدقيق اللغوي والترجمة الأكاديمية وإنشاء العروض التقديمية، كل ذلك بمعايير عالمية.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              onClick={scrollToFeatures} 
              className="gap-2 px-8 h-12 text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
            >
              <Zap className="h-5 w-5" />
              ابدأ الآن مجاناً
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => {
                const element = document.getElementById('search');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="gap-2 px-8 h-12 text-lg"
            >
              <Search className="h-5 w-5" />
              ابحث عن مراجع
            </Button>
          </div>

          {/* Quick Features Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
            {quickFeatures.map((feature, index) => (
              <Card 
                key={index}
                className="bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 hover:bg-card/80 transition-all cursor-pointer group"
                onClick={() => {
                  const element = document.getElementById('features');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-card/80 backdrop-blur-sm rounded-2xl px-8 py-5 border shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary">
                  {stat.icon}
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--muted) / 0.3)"
          />
        </svg>
      </div>
    </section>
  );
}
