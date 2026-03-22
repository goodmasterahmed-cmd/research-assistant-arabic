import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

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
}

interface AnalysisResult {
  tables: DataTable[];
  charts: ChartData[];
  summary: string;
}

function extractTablesFromText(text: string): DataTable[] {
  const tables: DataTable[] = [];
  const lines = text.split('\n');
  
  let currentTable: DataTable | null = null;
  let inTable = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Skip empty lines
    if (!line) {
      if (currentTable && currentTable.rows.length > 0) {
        tables.push(currentTable);
        currentTable = null;
        inTable = false;
      }
      continue;
    }
    
    // Check if line looks like a table row (contains tabs or multiple numbers/values)
    const tabSeparated = line.includes('\t');
    const commaSeparated = line.includes(',') && line.split(',').length >= 3;
    const pipeSeparated = line.includes('|') && line.split('|').length >= 3;
    const spaceSeparated = line.split(/\s{2,}/).length >= 3;
    
    if (tabSeparated || commaSeparated || pipeSeparated || spaceSeparated) {
      let cells: string[];
      
      if (tabSeparated) {
        cells = line.split('\t').map(c => c.trim());
      } else if (pipeSeparated) {
        cells = line.split('|').map(c => c.trim()).filter(c => c);
      } else if (commaSeparated) {
        cells = line.split(',').map(c => c.trim());
      } else {
        cells = line.split(/\s{2,}/).map(c => c.trim());
      }
      
      // Filter out separator lines (like ----|----|----)
      if (cells.every(c => /^[-–—=]+$/.test(c) || !c)) {
        continue;
      }
      
      if (!inTable) {
        // Start new table - this line is the header
        currentTable = {
          headers: cells,
          rows: [],
          title: lines[i - 1]?.trim() || undefined,
        };
        inTable = true;
      } else if (currentTable) {
        // Add row to current table
        currentTable.rows.push(cells);
      }
    } else if (inTable && currentTable) {
      // End of table
      if (currentTable.rows.length > 0) {
        tables.push(currentTable);
      }
      currentTable = null;
      inTable = false;
    }
  }
  
  // Don't forget the last table
  if (currentTable && currentTable.rows.length > 0) {
    tables.push(currentTable);
  }
  
  return tables;
}

function generateChartsFromTables(tables: DataTable[]): ChartData[] {
  const charts: ChartData[] = [];
  
  tables.forEach((table, tableIndex) => {
    // Skip tables that are too small or don't have numeric data
    if (table.headers.length < 2 || table.rows.length < 2) return;
    
    // Check if we have numeric columns
    const numericColumns: number[] = [];
    table.headers.forEach((_, colIndex) => {
      const isNumeric = table.rows.every(row => {
        const cell = row[colIndex];
        return cell !== undefined && !isNaN(parseFloat(cell));
      });
      if (isNumeric && colIndex > 0) {
        numericColumns.push(colIndex);
      }
    });
    
    if (numericColumns.length === 0) return;
    
    // Create chart data
    const data: Record<string, any>[] = table.rows.map(row => {
      const obj: Record<string, any> = {};
      table.headers.forEach((header, i) => {
        const cell = row[i] || '';
        if (i === 0) {
          obj[header] = cell;
        } else if (numericColumns.includes(i)) {
          obj[header] = parseFloat(cell) || 0;
        } else {
          obj[header] = cell;
        }
      });
      return obj;
    });
    
    const dataKeys = numericColumns.map(i => table.headers[i]);
    
    // Determine best chart type
    let chartType = 'bar';
    const firstCol = table.headers[0].toLowerCase();
    
    if (firstCol.includes('سنة') || firstCol.includes('عام') || firstCol.includes('year') || 
        firstCol.includes('تاريخ') || firstCol.includes('فترة')) {
      chartType = 'line';
    } else if (firstCol.includes('نسبة') || firstCol.includes('percent') || 
               data.length <= 6) {
      chartType = 'pie';
    }
    
    charts.push({
      type: chartType,
      title: table.title || `رسم بياني ${tableIndex + 1}`,
      data,
      xKey: table.headers[0],
      dataKeys,
    });
  });
  
  return charts;
}

function generateFallbackAnalysis(text: string): AnalysisResult {
  const tables = extractTablesFromText(text);
  const charts = generateChartsFromTables(tables);
  
  // If no tables found, create a summary table
  if (tables.length === 0) {
    // Try to extract statistics from text
    const stats: { label: string; value: string }[] = [];
    
    // Look for percentage patterns
    const percentMatches = text.matchAll(/(?:نسبة|النسبة|بنسبة|percent|percentage)[:\s]*(\d+(?:\.\d+)?)\s*%?/gi);
    for (const match of percentMatches) {
      stats.push({ label: 'نسبة', value: match[1] });
    }
    
    // Look for number patterns with labels
    const numberMatches = text.matchAll(/([^\d\n]{3,30}?)[:\s]*(\d+(?:\.\d+)?)\s*(?:%|نسبة|درجة|معدل)?/g);
    for (const match of numberMatches) {
      const label = match[1].trim();
      if (label.length > 2 && label.length < 30) {
        stats.push({ label, value: match[2] });
      }
    }
    
    if (stats.length > 0) {
      const summaryTable: DataTable = {
        headers: ['العنصر', 'القيمة'],
        rows: stats.slice(0, 10).map(s => [s.label, s.value]),
        title: 'البيانات المستخرجة',
      };
      tables.push(summaryTable);
      
      const chartData = stats.slice(0, 10).map(s => ({
        name: s.label.substring(0, 20),
        قيمة: parseFloat(s.value) || 0,
      }));
      
      charts.push({
        type: 'bar',
        title: 'رسم بياني للبيانات المستخرجة',
        data: chartData,
        xKey: 'name',
        dataKeys: ['قيمة'],
      });
    }
  }
  
  const summary = tables.length > 0 
    ? `تم استخراج ${tables.length} جدول و ${charts.length} رسم بياني من المحتوى المقدم.`
    : 'لم يتم العثور على جداول منسقة في المحتوى. يمكنك إدخال البيانات بشكل أكثر تنظيماً للحصول على نتائج أفضل.';
  
  return { tables, charts, summary };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content } = body;

    if (!content || content.trim().length === 0) {
      return NextResponse.json({ 
        error: 'يرجى إدخال المحتوى للتحليل' 
      }, { status: 400 });
    }

    let result: AnalysisResult;

    try {
      const zai = await ZAI.create();

      const prompt = `أنت خبير في تحليل البيانات العلمية واستخراج المعلومات. قم بتحليل المحتوى التالي واستخراج الجداول والبيانات الإحصائية:

المحتوى:
${content.substring(0, 5000)}

أنشئ تحليلاً بتنسيق JSON:
{
  "tables": [
    {
      "headers": ["عمود 1", "عمود 2", "عمود 3"],
      "rows": [
        ["قيمة 1", "قيمة 2", "قيمة 3"],
        ["قيمة 1", "قيمة 2", "قيمة 3"]
      ],
      "title": "عنوان الجدول"
    }
  ],
  "charts": [
    {
      "type": "bar أو pie أو line",
      "title": "عنوان الرسم",
      "data": [
        {"name": "الفئة", "قيمة": 50},
        {"name": "الفئة 2", "قيمة": 30}
      ],
      "xKey": "name",
      "dataKeys": ["قيمة"]
    }
  ],
  "summary": "ملخص مختصر للبيانات المستخرجة"
}

قواعد مهمة:
1. استخرج جميع الجداول والبيانات الرقمية من النص
2. أنشئ بيانات مناسبة للرسومات البيانية
3. تجاهل النص غير ذي الصلة
4. حافظ على الدقة في الأرقام والقيم
5. أعطِ عناوين واضحة للجداول والرسومات

أجب فقط بـ JSON بدون أي نص آخر.`;

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'أنت خبير في تحليل البيانات العلمية واستخراج الجداول والرسومات البيانية. تجيب فقط بتنسيق JSON.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 4000,
      });

      const responseText = completion.choices[0]?.message?.content || '';
      
      // Extract JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        result = generateFallbackAnalysis(content);
      }
    } catch (aiError: any) {
      console.error('AI analysis error:', aiError);
      // Use fallback on AI error
      result = generateFallbackAnalysis(content);
    }

    // Validate and ensure all required fields
    if (!result.tables) result.tables = [];
    if (!result.charts) result.charts = [];
    if (!result.summary) result.summary = 'تم التحليل بنجاح';

    // Validate tables structure
    result.tables = result.tables.map((table: DataTable) => ({
      headers: Array.isArray(table.headers) ? table.headers : [],
      rows: Array.isArray(table.rows) ? table.rows : [],
      title: table.title,
    }));

    // Validate charts structure
    result.charts = result.charts.map((chart: ChartData) => ({
      type: chart.type || 'bar',
      title: chart.title || 'رسم بياني',
      data: Array.isArray(chart.data) ? chart.data : [],
      xKey: chart.xKey || 'name',
      dataKeys: Array.isArray(chart.dataKeys) ? chart.dataKeys : ['قيمة'],
    }));

    // If no tables found, try fallback extraction
    if (result.tables.length === 0) {
      const fallbackResult = generateFallbackAnalysis(content);
      if (fallbackResult.tables.length > 0) {
        result.tables = fallbackResult.tables;
        result.charts = fallbackResult.charts;
      }
    }

    return NextResponse.json({ result });

  } catch (error: any) {
    console.error('Charts and tables analysis error:', error);
    return NextResponse.json({ 
      error: 'حدث خطأ أثناء تحليل المحتوى. يرجى المحاولة مرة أخرى.' 
    }, { status: 500 });
  }
}
