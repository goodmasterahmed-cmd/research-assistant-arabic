import { NextRequest, NextResponse } from 'next/server';
import PptxGenJS from 'pptxgenjs';

interface Slide {
  id: string;
  title: string;
  content: string[];
  notes?: string;
  type: 'title' | 'content' | 'bullet' | 'image' | 'chart' | 'table';
  layout?: string;
}

interface PresentationData {
  title: string;
  subtitle?: string;
  author?: string;
  institution?: string;
  date?: string;
  slides: Slide[];
  totalSlides: number;
  estimatedTime: string;
  theme?: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
}

// Color schemes for different presentation styles
const colorSchemes = {
  academic: {
    primary: '4A1D96',      // Deep Purple
    secondary: '1E3A8A',    // Navy Blue
    accent: '059669',       // Emerald
    gradient: ['4A1D96', '1E3A8A', '312E81'],
  },
  visual: {
    primary: '0284C7',      // Sky Blue
    secondary: '7C3AED',    // Violet
    accent: 'F59E0B',       // Amber
    gradient: ['0284C7', '7C3AED', '6366F1'],
  },
  minimal: {
    primary: '18181B',      // Zinc
    secondary: '3F3F46',    // Zinc Dark
    accent: '10B981',       // Emerald
    gradient: ['18181B', '3F3F46', '27272A'],
  },
  detailed: {
    primary: 'B45309',      // Amber
    secondary: '92400E',    // Amber Dark
    accent: '059669',       // Emerald
    gradient: ['B45309', '92400E', 'D97706'],
  },
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { presentation }: { presentation: PresentationData } = body;

    if (!presentation || !presentation.slides || presentation.slides.length === 0) {
      return NextResponse.json({ 
        error: 'لا توجد بيانات للعرض التقديمي' 
      }, { status: 400 });
    }

    // Create presentation
    const pptx = new PptxGenJS();
    
    // Set presentation properties
    pptx.layout = 'LAYOUT_16x9';
    pptx.title = presentation.title;
    pptx.author = presentation.author || 'مساعد الباحث';
    pptx.company = presentation.institution || 'مساعد الباحث - أداة البحث العلمي الذكية';
    pptx.subject = presentation.subtitle || 'عرض تقديمي علمي';

    // Get theme colors
    const theme = presentation.theme || colorSchemes.academic;
    const colors = {
      primary: theme.primaryColor || colorSchemes.academic.primary,
      secondary: theme.secondaryColor || colorSchemes.academic.secondary,
      accent: theme.accentColor || colorSchemes.academic.accent,
    };

    // Define master slides
    pptx.defineSlideMaster({
      title: 'TITLE_SLIDE',
      background: { 
        color: colors.primary,
      },
      objects: [
        // Decorative bottom bar
        { rect: { x: 0, y: 4.3, w: '100%', h: 1.3, fill: { color: colors.secondary, transparency: 30 } } },
        // Accent line
        { rect: { x: 0, y: 4.25, w: '100%', h: 0.05, fill: { color: colors.accent } } },
      ],
    });

    pptx.defineSlideMaster({
      title: 'CONTENT_SLIDE',
      background: { color: 'FFFFFF' },
      objects: [
        // Header bar
        { rect: { x: 0, y: 0, w: '100%', h: 0.85, fill: { color: colors.primary } } },
        // Accent line under header
        { rect: { x: 0, y: 0.85, w: '100%', h: 0.03, fill: { color: colors.accent } } },
        // Footer background
        { rect: { x: 0, y: 5.05, w: '100%', h: 0.55, fill: { color: 'F8FAFC' } } },
        // Footer text
        { text: { text: 'مساعد الباحث', options: { x: 0.4, y: 5.15, w: 2, h: 0.3, fontSize: 9, color: '94A3B8', rtlMode: true, fontFace: 'Arial' } } },
      ],
    });

    // Generate slides
    presentation.slides.forEach((slide, index) => {
      const isTitleSlide = slide.type === 'title' || index === 0;
      
      if (isTitleSlide) {
        // Title slide
        const titleSlide = pptx.addSlide({ masterName: 'TITLE_SLIDE' });
        
        // Main title
        const mainTitle = slide.content[0] || presentation.title;
        titleSlide.addText(mainTitle, {
          x: 0.5,
          y: 1.2,
          w: '90%',
          h: 1.8,
          fontSize: 36,
          bold: true,
          color: 'FFFFFF',
          align: 'center',
          rtlMode: true,
          fontFace: 'Arial',
          valign: 'middle',
          wrap: true,
        });

        // Subtitle/Specialty
        if (slide.content[1] || presentation.subtitle) {
          titleSlide.addText(slide.content[1] || presentation.subtitle || '', {
            x: 0.5,
            y: 3.0,
            w: '90%',
            h: 0.6,
            fontSize: 20,
            color: 'E0E7FF',
            align: 'center',
            rtlMode: true,
            fontFace: 'Arial',
          });
        }

        // Author and Institution
        const authorText = slide.content[2] || presentation.author || '';
        const institutionText = slide.content[3] || presentation.institution || '';
        const dateText = slide.content[4] || presentation.date || new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long' });
        
        // Author info in bottom section
        const bottomInfo = [authorText, institutionText, dateText].filter(Boolean).join(' | ');
        if (bottomInfo) {
          titleSlide.addText(bottomInfo, {
            x: 0.5,
            y: 4.5,
            w: '90%',
            h: 0.6,
            fontSize: 14,
            color: 'FFFFFF',
            align: 'center',
            rtlMode: true,
            fontFace: 'Arial',
          });
        }

      } else {
        // Content slide
        const contentSlide = pptx.addSlide({ masterName: 'CONTENT_SLIDE' });
        
        // Slide title in header
        contentSlide.addText(slide.title, {
          x: 0.4,
          y: 0.15,
          w: '90%',
          h: 0.6,
          fontSize: 18,
          bold: true,
          color: 'FFFFFF',
          align: 'left',
          rtlMode: true,
          fontFace: 'Arial',
        });

        // Slide number
        contentSlide.addText(`${index + 1} / ${presentation.totalSlides}`, {
          x: 8.2,
          y: 5.15,
          w: 1.2,
          h: 0.3,
          fontSize: 10,
          color: '64748B',
          align: 'center',
          fontFace: 'Arial',
        });

        // Content bullets
        const bulletPoints = slide.content.filter(c => c && c.trim());
        
        if (bulletPoints.length > 0) {
          // Calculate font size based on content length
          const avgLength = bulletPoints.reduce((sum, p) => sum + p.length, 0) / bulletPoints.length;
          const fontSize = avgLength > 100 ? 14 : avgLength > 60 ? 16 : 18;
          
          contentSlide.addText(
            bulletPoints.map(point => ({
              text: point,
              options: {
                bullet: { 
                  type: 'bullet', 
                  color: colors.accent,
                  code: '25CF', // Bullet character
                },
                rtlMode: true,
                paraSpaceAfter: 6,
              },
            })),
            {
              x: 0.5,
              y: 1.1,
              w: '90%',
              h: 3.7,
              fontSize: fontSize,
              color: '1E293B',
              fontFace: 'Arial',
              valign: 'top',
              wrap: true,
            }
          );
        }

        // Speaker notes
        if (slide.notes) {
          contentSlide.addNotes(slide.notes);
        }
      }
    });

    // Generate the PowerPoint file
    const pptxBuffer = await pptx.write({ outputType: 'arraybuffer' });
    
    // Create safe filename
    const safeFileName = (presentation.title || 'presentation')
      .replace(/[<>:"/\\|?*]/g, '')
      .substring(0, 50);

    // Return the file
    return new NextResponse(Buffer.from(pptxBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'Content-Disposition': `attachment; filename="${encodeURIComponent(safeFileName)}.pptx"`,
        'Cache-Control': 'no-cache',
      },
    });

  } catch (error: any) {
    console.error('PowerPoint generation error:', error);
    return NextResponse.json({ 
      error: 'حدث خطأ أثناء إنشاء ملف PowerPoint: ' + (error.message || 'خطأ غير معروف')
    }, { status: 500 });
  }
}
