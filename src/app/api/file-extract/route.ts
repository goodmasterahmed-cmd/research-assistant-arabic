import { NextRequest, NextResponse } from 'next/server';

// Supported file types
const SUPPORTED_TYPES = ['pdf', 'docx', 'doc', 'txt', 'rtf', 'odt'];

// Configure API route for larger file uploads
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    
    if (!file) {
      return NextResponse.json({ error: 'لم يتم رفع أي ملف' }, { status: 400 });
    }

    // Get file extension
    const fileName = file.name.toLowerCase();
    const extension = fileName.split('.').pop() || '';
    
    // Validate file type
    if (!SUPPORTED_TYPES.includes(extension)) {
      return NextResponse.json({ 
        error: `نوع الملف غير مدعوم. الأنواع المدعومة: ${SUPPORTED_TYPES.join(', ').toUpperCase()}` 
      }, { status: 400 });
    }

    // Check file size (max 25MB)
    const maxSize = 25 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json({ error: 'حجم الملف كبير جداً. الحد الأقصى 25 ميجابايت' }, { status: 400 });
    }

    // Get file buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let extractedText = '';
    
    try {
      switch (extension) {
        case 'pdf':
          extractedText = await extractFromPDF(buffer);
          break;
        case 'docx':
          extractedText = await extractFromDOCX(buffer);
          break;
        case 'doc':
          extractedText = await extractFromDOC(buffer);
          break;
        case 'txt':
          extractedText = extractFromText(buffer);
          break;
        case 'rtf':
          extractedText = extractFromRTF(buffer);
          break;
        case 'odt':
          extractedText = await extractFromODT(buffer);
          break;
        default:
          extractedText = extractFromText(buffer);
      }
    } catch (extractError: any) {
      console.error('Extraction error:', extractError);
      // Fallback: extract readable text
      extractedText = extractReadableText(buffer);
    }

    if (!extractedText.trim()) {
      return NextResponse.json({ 
        error: 'لم يتم العثور على نص في الملف. تأكد من أن الملف يحتوي على محتوى قابل للقراءة.' 
      }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true,
      text: extractedText,
      fileName: file.name,
      fileType: extension.toUpperCase(),
      fileSize: file.size,
      charCount: extractedText.length
    });

  } catch (error: any) {
    console.error('File extraction error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء معالجة الملف: ' + (error.message || 'خطأ غير معروف') },
      { status: 500 }
    );
  }
}

// Extract text from PDF using pdfjs-dist (Mozilla PDF.js)
async function extractFromPDF(buffer: Buffer): Promise<string> {
  try {
    // Dynamic import for pdfjs-dist
    const pdfjsLib = await import('pdfjs-dist');
    
    // Set worker source - use CDN for serverless compatibility
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    
    // Load the PDF document
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(buffer),
      useSystemFonts: true,
    });
    
    const pdfDocument = await loadingTask.promise;
    const numPages = pdfDocument.numPages;
    let fullText = '';
    
    // Extract text from each page
    for (let pageNum = 1; pageNum <= numPages; pageNum++) {
      try {
        const page = await pdfDocument.getPage(pageNum);
        const textContent = await page.getTextContent();
        
        // Concatenate all text items
        const pageText = textContent.items
          .map((item: any) => item.str || '')
          .join(' ');
        
        if (pageText.trim()) {
          fullText += pageText + '\n';
        }
      } catch (pageError) {
        console.error(`Error extracting page ${pageNum}:`, pageError);
      }
    }
    
    if (fullText.trim()) {
      return fullText.trim();
    }
    
    // Fallback to manual extraction
    return extractPDFTextManually(buffer);
    
  } catch (error: any) {
    console.error('PDF.js extraction error:', error);
    // Fallback to manual extraction
    return extractPDFTextManually(buffer);
  }
}

// Manual PDF text extraction as fallback
function extractPDFTextManually(buffer: Buffer): string {
  try {
    const content = buffer.toString('latin1');
    
    // Extract text between stream/endstream or BT/ET
    const patterns = [
      /stream\s*([\s\S]*?)\s*endstream/g,
      /BT\s*([\s\S]*?)\s*ET/g,
    ];
    
    let extractedText = '';
    
    for (const pattern of patterns) {
      let match;
      while ((match = pattern.exec(content)) !== null) {
        const block = match[1];
        // Extract strings in parentheses
        const stringPattern = /\(([^)]+)\)/g;
        let strMatch;
        while ((strMatch = stringPattern.exec(block)) !== null) {
          extractedText += decodePdfString(strMatch[1]) + ' ';
        }
      }
    }
    
    // Also try to find readable text
    const readableText = content
      .replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFFa-zA-Z0-9\s.,،؛:؟?!()\-_\n\r\t]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    
    if (extractedText.length > readableText.length * 0.5) {
      return extractedText;
    }
    return readableText;
    
  } catch (e) {
    return extractReadableText(buffer);
  }
}

// Decode PDF string escapes
function decodePdfString(str: string): string {
  return str
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\\(/g, '(')
    .replace(/\\\)/g, ')')
    .replace(/\\\\/g, '\\')
    .replace(/\\(\d{1,3})/g, (_, octal) => 
      String.fromCharCode(parseInt(octal, 8))
    );
}

// Extract text from DOCX using mammoth
async function extractFromDOCX(buffer: Buffer): Promise<string> {
  try {
    const mammoth = await import('mammoth');
    const result = await mammoth.extractRawText({ buffer });
    const text = result.value || '';
    
    if (text.trim()) {
      return text;
    }
    return extractReadableText(buffer);
  } catch (e) {
    return extractReadableText(buffer);
  }
}

// Extract text from old DOC format
async function extractFromDOC(buffer: Buffer): Promise<string> {
  try {
    const mammoth = await import('mammoth');
    const result = await mammoth.extractRawText({ buffer });
    if (result.value && result.value.trim()) {
      return result.value;
    }
    return extractReadableText(buffer);
  } catch {
    return extractReadableText(buffer);
  }
}

// Extract text from plain text file
function extractFromText(buffer: Buffer): string {
  try {
    // Try UTF-8 first
    let text = buffer.toString('utf-8');
    if (!text.includes('\ufffd')) {
      return text;
    }
    // Try latin1 as fallback
    return buffer.toString('latin1');
  } catch {
    return '';
  }
}

// Extract text from RTF
function extractFromRTF(buffer: Buffer): string {
  try {
    let content = buffer.toString('utf-8');
    
    if (!content.startsWith('{\\rtf')) {
      return extractReadableText(buffer);
    }
    
    // Remove RTF control structures
    content = content
      .replace(/\{\\fonttbl[^}]*\}/g, '')
      .replace(/\{\\colortbl[^}]*\}/g, '')
      .replace(/\{\\stylesheet[^}]*\}/g, '')
      .replace(/\{\\info[^}]*\}/g, '')
      .replace(/\\[a-z]+\d* ?/gi, '')
      .replace(/\\'([0-9a-f]{2})/gi, (_, hex) => 
        String.fromCharCode(parseInt(hex, 16))
      )
      .replace(/[{}\\]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    
    return content || extractReadableText(buffer);
  } catch {
    return extractReadableText(buffer);
  }
}

// Extract text from ODT (OpenDocument Text)
async function extractFromODT(buffer: Buffer): Promise<string> {
  try {
    const JSZip = (await import('jszip')).default;
    const zip = await JSZip.loadAsync(buffer);
    
    const contentFile = zip.file('content.xml');
    if (!contentFile) {
      return extractReadableText(buffer);
    }
    
    const content = await contentFile.async('text');
    
    const text = content
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(parseInt(num, 10)))
      .replace(/\s+/g, ' ')
      .trim();
    
    return text || extractReadableText(buffer);
  } catch {
    return extractReadableText(buffer);
  }
}

// Extract readable text from any binary buffer
function extractReadableText(buffer: Buffer): string {
  try {
    const text = buffer.toString('utf-8');
    
    // Keep Arabic, English, numbers, and common punctuation
    const readableText = text
      .replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFFa-zA-Z0-9\s.,،؛:؟?!()\-\_\n\r\t]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    
    // Filter out sequences that are too short
    const words = readableText.split(/\s+/).filter(w => w.length > 1);
    
    if (words.length > 5) {
      return words.join(' ');
    }
    
    return '';
  } catch {
    return '';
  }
}
