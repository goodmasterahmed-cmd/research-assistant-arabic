import { NextRequest, NextResponse } from 'next/server';

// إعدادات AI الافتراضية
const DEFAULT_SETTINGS = {
  provider: 'zai',
  deepseekApiKey: '',
  openaiApiKey: '',
  model: 'default',
  temperature: 0.7,
  maxTokens: 4096,
};

// قراءة الإعدادات (من الذاكرة - في بيئة حقيقية ستكون من قاعدة بيانات)
let currentSettings = { ...DEFAULT_SETTINGS };

export async function GET() {
  return NextResponse.json({
    settings: {
      provider: currentSettings.provider,
      model: currentSettings.model,
      temperature: currentSettings.temperature,
      maxTokens: currentSettings.maxTokens,
      hasDeepseekKey: !!currentSettings.deepseekApiKey,
      hasOpenaiKey: !!currentSettings.openaiApiKey,
    },
    providers: [
      {
        id: 'zai',
        name: 'Z-AI (الافتراضي)',
        description: 'مزود AI الافتراضي - لا يحتاج مفتاح API',
        requiresKey: false,
        models: [
          { id: 'default', name: 'النموذج الافتراضي' },
        ],
      },
      {
        id: 'deepseek',
        name: 'DeepSeek',
        description: 'نماذج DeepSeek المتقدمة - تحتاج مفتاح API',
        requiresKey: true,
        models: [
          { id: 'deepseek-chat', name: 'DeepSeek Chat', description: 'نموذج المحادثة العام' },
          { id: 'deepseek-coder', name: 'DeepSeek Coder', description: 'متخصص في البرمجة' },
          { id: 'deepseek-reasoner', name: 'DeepSeek Reasoner', description: 'نموذج التفكير المنطقي' },
        ],
      },
      {
        id: 'openai',
        name: 'OpenAI',
        description: 'نماذج GPT - تحتاج مفتاح API',
        requiresKey: true,
        models: [
          { id: 'gpt-4o-mini', name: 'GPT-4o Mini', description: 'سريع واقتصادي' },
          { id: 'gpt-4o', name: 'GPT-4o', description: 'الأقوى والأحدث' },
          { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'متوازن' },
        ],
      },
    ],
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, provider, apiKey, model, temperature, maxTokens } = body;

    switch (action) {
      case 'set_provider':
        if (!['zai', 'deepseek', 'openai'].includes(provider)) {
          return NextResponse.json({ error: 'مزود غير صالح' }, { status: 400 });
        }
        
        // التحقق من وجود المفتاح للمزودات التي تحتاجه
        if (provider === 'deepseek' && !currentSettings.deepseekApiKey && !apiKey) {
          return NextResponse.json({ 
            error: 'يرجى إدخال مفتاح API لـ DeepSeek أولاً' 
          }, { status: 400 });
        }
        if (provider === 'openai' && !currentSettings.openaiApiKey && !apiKey) {
          return NextResponse.json({ 
            error: 'يرجى إدخال مفتاح API لـ OpenAI أولاً' 
          }, { status: 400 });
        }
        
        currentSettings.provider = provider;
        break;

      case 'set_api_key':
        if (provider === 'deepseek') {
          currentSettings.deepseekApiKey = apiKey;
        } else if (provider === 'openai') {
          currentSettings.openaiApiKey = apiKey;
        } else {
          return NextResponse.json({ error: 'مزود غير صالح' }, { status: 400 });
        }
        break;

      case 'set_model':
        currentSettings.model = model;
        break;

      case 'set_temperature':
        if (typeof temperature === 'number' && temperature >= 0 && temperature <= 2) {
          currentSettings.temperature = temperature;
        }
        break;

      case 'set_max_tokens':
        if (typeof maxTokens === 'number' && maxTokens >= 100 && maxTokens <= 16000) {
          currentSettings.maxTokens = maxTokens;
        }
        break;

      case 'update_all':
        if (provider) currentSettings.provider = provider;
        if (apiKey) {
          if (provider === 'deepseek') currentSettings.deepseekApiKey = apiKey;
          if (provider === 'openai') currentSettings.openaiApiKey = apiKey;
        }
        if (model) currentSettings.model = model;
        if (typeof temperature === 'number') currentSettings.temperature = temperature;
        if (typeof maxTokens === 'number') currentSettings.maxTokens = maxTokens;
        break;

      default:
        return NextResponse.json({ error: 'إجراء غير صالح' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      settings: {
        provider: currentSettings.provider,
        model: currentSettings.model,
        temperature: currentSettings.temperature,
        maxTokens: currentSettings.maxTokens,
        hasDeepseekKey: !!currentSettings.deepseekApiKey,
        hasOpenaiKey: !!currentSettings.openaiApiKey,
      },
    });

  } catch (error) {
    console.error('AI Settings error:', error);
    return NextResponse.json({ error: 'حدث خطأ أثناء حفظ الإعدادات' }, { status: 500 });
  }
}

// دالة للحصول على الإعدادات الحالية (للاستخدام الداخلي)
export function getCurrentSettings() {
  return { ...currentSettings };
}

// دالة للحصول على مفتاح API المناسب
export function getApiKey(provider: string): string | undefined {
  switch (provider) {
    case 'deepseek':
      return currentSettings.deepseekApiKey || process.env.DEEPSEEK_API_KEY;
    case 'openai':
      return currentSettings.openaiApiKey || process.env.OPENAI_API_KEY;
    default:
      return undefined;
  }
}
