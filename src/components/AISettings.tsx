'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Slider } from '@/components/ui/slider';
import { 
  Settings, Key, Cpu, CheckCircle, AlertCircle, Eye, EyeOff, 
  RefreshCw, Sparkles, Info, Zap, Globe, Shield
} from 'lucide-react';

interface Provider {
  id: string;
  name: string;
  description: string;
  requiresKey: boolean;
  models: { id: string; name: string; description?: string }[];
}

interface AISettingsData {
  provider: string;
  model: string;
  temperature: number;
  maxTokens: number;
  hasDeepseekKey: boolean;
  hasOpenaiKey: boolean;
}

export default function AISettings() {
  const [settings, setSettings] = useState<AISettingsData | null>(null);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  // API Key inputs
  const [deepseekKey, setDeepseekKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');
  const [showDeepseekKey, setShowDeepseekKey] = useState(false);
  const [showOpenaiKey, setShowOpenaiKey] = useState(false);
  
  // Settings state
  const [selectedProvider, setSelectedProvider] = useState('zai');
  const [selectedModel, setSelectedModel] = useState('default');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(4096);

  // Fetch settings on mount
  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/ai-settings');
      const data = await response.json();
      
      setSettings(data.settings);
      setProviders(data.providers);
      setSelectedProvider(data.settings.provider);
      setSelectedModel(data.settings.model);
      setTemperature(data.settings.temperature);
      setMaxTokens(data.settings.maxTokens);
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveApiKey = async (provider: string, apiKey: string) => {
    setSaving(true);
    setMessage(null);
    
    try {
      const response = await fetch('/api/ai-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'set_api_key', provider, apiKey }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setMessage({ type: 'success', text: 'تم حفظ مفتاح API بنجاح' });
        fetchSettings();
      } else {
        setMessage({ type: 'error', text: data.error || 'حدث خطأ أثناء الحفظ' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'حدث خطأ أثناء الحفظ' });
    } finally {
      setSaving(false);
    }
  };

  const saveProvider = async (provider: string) => {
    setSaving(true);
    setMessage(null);
    
    try {
      const response = await fetch('/api/ai-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'set_provider', provider }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setMessage({ type: 'success', text: 'تم تغيير المزود بنجاح' });
        setSettings(data.settings);
      } else {
        setMessage({ type: 'error', text: data.error || 'حدث خطأ أثناء التغيير' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'حدث خطأ أثناء التغيير' });
    } finally {
      setSaving(false);
    }
  };

  const saveAllSettings = async () => {
    setSaving(true);
    setMessage(null);
    
    try {
      // Save API keys first if provided
      if (deepseekKey.trim()) {
        await fetch('/api/ai-settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'set_api_key', provider: 'deepseek', apiKey: deepseekKey }),
        });
      }
      
      if (openaiKey.trim()) {
        await fetch('/api/ai-settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'set_api_key', provider: 'openai', apiKey: openaiKey }),
        });
      }
      
      // Save all settings
      const response = await fetch('/api/ai-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update_all',
          provider: selectedProvider,
          model: selectedModel,
          temperature,
          maxTokens,
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setMessage({ type: 'success', text: 'تم حفظ جميع الإعدادات بنجاح' });
        setSettings(data.settings);
        setDeepseekKey('');
        setOpenaiKey('');
      } else {
        setMessage({ type: 'error', text: data.error || 'حدث خطأ أثناء الحفظ' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'حدث خطأ أثناء الحفظ' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="flex items-center justify-center gap-2">
            <RefreshCw className="h-5 w-5 animate-spin text-primary" />
            <span>جاري تحميل الإعدادات...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  const currentProvider = providers.find(p => p.id === selectedProvider);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          إعدادات الذكاء الاصطناعي
        </CardTitle>
        <CardDescription>
          قم بتخصيص مزود AI والإعدادات حسب احتياجاتك
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Message Alert */}
        {message && (
          <Alert variant={message.type === 'error' ? 'destructive' : 'default'}>
            {message.type === 'success' ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <AlertDescription>{message.text}</AlertDescription>
          </Alert>
        )}

        {/* Current Status */}
        <div className="flex flex-wrap items-center gap-3 p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-primary" />
            <span className="font-medium">المزود الحالي:</span>
          </div>
          <Badge variant="secondary" className="text-sm">
            {providers.find(p => p.id === settings?.provider)?.name || settings?.provider}
          </Badge>
          <Badge variant="outline" className="text-sm">
            {settings?.model}
          </Badge>
        </div>

        {/* Provider Selection */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            اختر مزود AI
          </Label>
          <Select value={selectedProvider} onValueChange={(value) => {
            setSelectedProvider(value);
            const provider = providers.find(p => p.id === value);
            if (provider?.models.length) {
              setSelectedModel(provider.models[0].id);
            }
          }}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {providers.map((provider) => (
                <SelectItem key={provider.id} value={provider.id}>
                  <div className="flex items-center gap-2">
                    <span>{provider.name}</span>
                    {provider.requiresKey && (
                      <Key className="h-3 w-3 text-amber-500" />
                    )}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {currentProvider && (
            <p className="text-sm text-muted-foreground">
              {currentProvider.description}
            </p>
          )}
        </div>

        {/* Model Selection */}
        {currentProvider && currentProvider.models.length > 1 && (
          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              اختر النموذج
            </Label>
            <Select value={selectedModel} onValueChange={setSelectedModel}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currentProvider.models.map((model) => (
                  <SelectItem key={model.id} value={model.id}>
                    <div>
                      <span>{model.name}</span>
                      {model.description && (
                        <span className="text-muted-foreground text-xs mr-2">
                          - {model.description}
                        </span>
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* API Keys Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Key className="h-4 w-4" />
            مفاتيح API
          </div>
          
          {/* DeepSeek API Key */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm">
              <span>مفتاح DeepSeek API</span>
              {settings?.hasDeepseekKey && (
                <Badge variant="outline" className="text-xs text-green-600">
                  <CheckCircle className="h-3 w-3 ml-1" />
                  محفوظ
                </Badge>
              )}
            </Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  type={showDeepseekKey ? 'text' : 'password'}
                  placeholder="sk-..."
                  value={deepseekKey}
                  onChange={(e) => setDeepseekKey(e.target.value)}
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute left-0 top-0 h-full px-3"
                  onClick={() => setShowDeepseekKey(!showDeepseekKey)}
                >
                  {showDeepseekKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              احصل على مفتاح API من{' '}
              <a href="https://platform.deepseek.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                platform.deepseek.com
              </a>
            </p>
          </div>

          {/* OpenAI API Key */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm">
              <span>مفتاح OpenAI API</span>
              {settings?.hasOpenaiKey && (
                <Badge variant="outline" className="text-xs text-green-600">
                  <CheckCircle className="h-3 w-3 ml-1" />
                  محفوظ
                </Badge>
              )}
            </Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  type={showOpenaiKey ? 'text' : 'password'}
                  placeholder="sk-..."
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute left-0 top-0 h-full px-3"
                  onClick={() => setShowOpenaiKey(!showOpenaiKey)}
                >
                  {showOpenaiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              احصل على مفتاح API من{' '}
              <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                platform.openai.com
              </a>
            </p>
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Zap className="h-4 w-4" />
            إعدادات متقدمة
          </div>
          
          {/* Temperature */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm">درجة الإبداع (Temperature)</Label>
              <Badge variant="outline">{temperature.toFixed(1)}</Badge>
            </div>
            <Slider
              value={[temperature]}
              onValueChange={(value) => setTemperature(value[0])}
              min={0}
              max={2}
              step={0.1}
            />
            <p className="text-xs text-muted-foreground">
              قيم منخفضة = إجابات أكثر دقة وثباتاً | قيم عالية = إجابات أكثر إبداعاً وتنوعاً
            </p>
          </div>

          {/* Max Tokens */}
          <div className="space-y-2">
            <Label className="text-sm">الحد الأقصى للرموز (Tokens)</Label>
            <Select value={maxTokens.toString()} onValueChange={(value) => setMaxTokens(parseInt(value))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2048">2,048 - قصير</SelectItem>
                <SelectItem value="4096">4,096 - متوسط</SelectItem>
                <SelectItem value="8192">8,192 - طويل</SelectItem>
                <SelectItem value="16000">16,000 - طويل جداً</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex gap-2">
          <Button onClick={saveAllSettings} disabled={saving} className="flex-1">
            {saving ? (
              <>
                <RefreshCw className="h-4 w-4 ml-2 animate-spin" />
                جاري الحفظ...
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 ml-2" />
                حفظ الإعدادات
              </>
            )}
          </Button>
        </div>

        {/* Info Alert */}
        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription className="text-sm">
            مفاتيح API يتم تخزينها بشكل آمن في الجلسة الحالية. لا يتم مشاركتها مع أي طرف ثالث.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
