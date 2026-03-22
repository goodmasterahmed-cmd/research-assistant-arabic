/**
 * نظام إدارة مزودي AI الموحد
 * يدعم: DeepSeek, z-ai-web-dev-sdk, OpenAI-compatible APIs
 */

// أنواع المزودين المدعومين
export type AIProviderType = 'deepseek' | 'zai' | 'openai';

// إعدادات المزود
export interface AIProviderConfig {
  type: AIProviderType;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

// استجابة الـ AI
export interface AIResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  model?: string;
  provider: AIProviderType;
}

// رسالة للمحادثة
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// الإعدادات الافتراضية للمزودين
const PROVIDER_DEFAULTS = {
  deepseek: {
    baseUrl: 'https://api.deepseek.com',
    model: 'deepseek-chat',
    temperature: 0.7,
    maxTokens: 4096,
  },
  zai: {
    model: 'default',
    temperature: 0.7,
    maxTokens: 4096,
  },
  openai: {
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini',
    temperature: 0.7,
    maxTokens: 4096,
  },
};

// النماذج المتاحة لكل مزود
export const AVAILABLE_MODELS = {
  deepseek: [
    { id: 'deepseek-chat', name: 'DeepSeek Chat', description: 'نموذج المحادثة العام' },
    { id: 'deepseek-coder', name: 'DeepSeek Coder', description: 'متخصص في البرمجة' },
    { id: 'deepseek-reasoner', name: 'DeepSeek Reasoner', description: 'نموذج التفكير المنطقي' },
  ],
  zai: [
    { id: 'default', name: 'Z-AI Default', description: 'النموذج الافتراضي' },
  ],
  openai: [
    { id: 'gpt-4o-mini', name: 'GPT-4o Mini', description: 'سريع واقتصادي' },
    { id: 'gpt-4o', name: 'GPT-4o', description: 'الأقوى والأحدث' },
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'متوازن' },
  ],
};

/**
 * فئة إدارة مزود AI
 */
export class AIProvider {
  private config: AIProviderConfig;
  private static defaultProvider: AIProviderType = 'zai';
  private static instance: AIProvider | null = null;

  constructor(config: AIProviderConfig) {
    this.config = {
      ...PROVIDER_DEFAULTS[config.type],
      ...config,
    };
  }

  /**
   * الحصول على مثيل افتراضي
   */
  static getDefault(): AIProvider {
    if (!AIProvider.instance) {
      AIProvider.instance = new AIProvider({
        type: AIProvider.defaultProvider,
      });
    }
    return AIProvider.instance;
  }

  /**
   * تعيين المزود الافتراضي
   */
  static setDefaultProvider(provider: AIProviderType) {
    AIProvider.defaultProvider = provider;
    AIProvider.instance = null;
  }

  /**
   * إنشاء استجابة دردشة
   */
  async chat(messages: ChatMessage[], options?: {
    temperature?: number;
    maxTokens?: number;
    model?: string;
  }): Promise<AIResponse> {
    const temperature = options?.temperature ?? this.config.temperature ?? 0.7;
    const maxTokens = options?.maxTokens ?? this.config.maxTokens ?? 4096;
    const model = options?.model ?? this.config.model ?? PROVIDER_DEFAULTS[this.config.type].model;

    switch (this.config.type) {
      case 'deepseek':
        return this.deepseekChat(messages, { temperature, maxTokens, model });
      case 'zai':
        return this.zaiChat(messages, { temperature, maxTokens, model });
      case 'openai':
        return this.openaiChat(messages, { temperature, maxTokens, model });
      default:
        throw new Error(`مزود AI غير معروف: ${this.config.type}`);
    }
  }

  /**
   * DeepSeek API
   */
  private async deepseekChat(
    messages: ChatMessage[],
    options: { temperature: number; maxTokens: number; model: string }
  ): Promise<AIResponse> {
    const apiKey = this.config.apiKey || process.env.DEEPSEEK_API_KEY;
    
    if (!apiKey) {
      throw new Error('مفتاح API لـ DeepSeek غير موجود. يرجى إضافته في الإعدادات.');
    }

    const baseUrl = this.config.baseUrl || PROVIDER_DEFAULTS.deepseek.baseUrl;

    const response = await fetch(`${baseUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: options.model,
        messages: messages.map(m => ({
          role: m.role,
          content: m.content,
        })),
        temperature: options.temperature,
        max_tokens: options.maxTokens,
        stream: false,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`خطأ من DeepSeek: ${response.status} - ${error}`);
    }

    const data = await response.json();
    
    return {
      content: data.choices[0]?.message?.content || '',
      usage: {
        promptTokens: data.usage?.prompt_tokens || 0,
        completionTokens: data.usage?.completion_tokens || 0,
        totalTokens: data.usage?.total_tokens || 0,
      },
      model: data.model || options.model,
      provider: 'deepseek',
    };
  }

  /**
   * Z-AI SDK
   */
  private async zaiChat(
    messages: ChatMessage[],
    options: { temperature: number; maxTokens: number; model: string }
  ): Promise<AIResponse> {
    try {
      // استخدام z-ai-web-dev-sdk
      const ZAI = (await import('z-ai-web-dev-sdk')).default;
      const zai = await ZAI.create();

      const completion = await zai.chat.completions.create({
        messages: messages.map(m => ({
          role: m.role,
          content: m.content,
        })),
        temperature: options.temperature,
        max_tokens: options.maxTokens,
      });

      return {
        content: completion.choices[0]?.message?.content || '',
        usage: {
          promptTokens: completion.usage?.prompt_tokens || 0,
          completionTokens: completion.usage?.completion_tokens || 0,
          totalTokens: completion.usage?.total_tokens || 0,
        },
        model: completion.model || 'zai-default',
        provider: 'zai',
      };
    } catch (error: any) {
      console.error('Z-AI Error:', error);
      throw new Error(`خطأ من Z-AI: ${error.message}`);
    }
  }

  /**
   * OpenAI-compatible API
   */
  private async openaiChat(
    messages: ChatMessage[],
    options: { temperature: number; maxTokens: number; model: string }
  ): Promise<AIResponse> {
    const apiKey = this.config.apiKey || process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      throw new Error('مفتاح API لـ OpenAI غير موجود. يرجى إضافته في الإعدادات.');
    }

    const baseUrl = this.config.baseUrl || PROVIDER_DEFAULTS.openai.baseUrl;

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: options.model,
        messages: messages.map(m => ({
          role: m.role,
          content: m.content,
        })),
        temperature: options.temperature,
        max_tokens: options.maxTokens,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`خطأ من OpenAI: ${response.status} - ${error}`);
    }

    const data = await response.json();
    
    return {
      content: data.choices[0]?.message?.content || '',
      usage: {
        promptTokens: data.usage?.prompt_tokens || 0,
        completionTokens: data.usage?.completion_tokens || 0,
        totalTokens: data.usage?.total_tokens || 0,
      },
      model: data.model || options.model,
      provider: 'openai',
    };
  }

  /**
   * استخراج JSON من الاستجابة
   */
  static extractJSON(text: string): any {
    // محاولة استخراج JSON من النص
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch {
        // محاولة إصلاح JSON
        try {
          // إزالة التعليقات
          let fixed = jsonMatch[0].replace(/\/\/.*$/gm, '');
          // إصلاح الفواصل المتروكة
          fixed = fixed.replace(/,(\s*[}\]])/g, '$1');
          return JSON.parse(fixed);
        } catch {
          return null;
        }
      }
    }
    return null;
  }
}

/**
 * دالة مساعدة للدردشة السريعة
 */
export async function quickChat(
  messages: ChatMessage[],
  provider?: AIProviderType,
  options?: { temperature?: number; maxTokens?: number; model?: string; apiKey?: string }
): Promise<AIResponse> {
  const aiProvider = new AIProvider({
    type: provider || AIProvider.defaultProvider,
    apiKey: options?.apiKey,
    model: options?.model,
    temperature: options?.temperature,
    maxTokens: options?.maxTokens,
  });

  return aiProvider.chat(messages, options);
}

/**
 * دالة مساعدة للدردشة مع Z-AI (الافتراضي)
 */
export async function zaiChat(
  messages: ChatMessage[],
  options?: { temperature?: number; maxTokens?: number }
): Promise<AIResponse> {
  return quickChat(messages, 'zai', options);
}

/**
 * دالة مساعدة للدردشة مع DeepSeek
 */
export async function deepseekChat(
  messages: ChatMessage[],
  apiKey: string,
  options?: { temperature?: number; maxTokens?: number; model?: string }
): Promise<AIResponse> {
  return quickChat(messages, 'deepseek', { ...options, apiKey });
}

// تصدير الافتراضي
export default AIProvider;
