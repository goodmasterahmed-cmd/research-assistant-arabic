# نظام مراقبة وإعادة تشغيل النفق التلقائي

## الملفات

| الملف | الوصف |
|-------|-------|
| `tunnel-monitor.sh` | السكريبت الرئيسي للمراقبة |
| `tunnel.sh` | سكريبت التحكم (بدء/إيقاف/حالة) |
| `health-check.sh` | فحص صحي يعمل دورياً |

## طريقة الاستخدام

### بدء التشغيل
```bash
bash /home/z/my-project/scripts/tunnel.sh start
```

### إيقاف المراقب
```bash
bash /home/z/my-project/scripts/tunnel.sh stop
```

### عرض الحالة
```bash
bash /home/z/my-project/scripts/tunnel.sh status
```

### عرض الرابط الحالي
```bash
bash /home/z/my-project/scripts/tunnel.sh url
```

### عرض السجل
```bash
bash /home/z/my-project/scripts/tunnel.sh log
```

### مراقبة السجل مباشرة
```bash
bash /home/z/my-project/scripts/tunnel.sh watch
```

### إعادة التشغيل
```bash
bash /home/z/my-project/scripts/tunnel.sh restart
```

## التشغيل التلقائي عند بدء النظام

### الطريقة الأولى: باستخدام cron

```bash
# فتح محرر cron
crontab -e

# إضافة السطر التالي في نهاية الملف:
@reboot bash /home/z/my-project/scripts/tunnel-monitor.sh
```

### الطريقة الثانية: باستخدام systemd

إنشاء ملف خدمة:
```bash
sudo nano /etc/systemd/system/tunnel-monitor.service
```

محتوى الملف:
```ini
[Unit]
Description=Tunnel Monitor Service
After=network.target

[Service]
Type=simple
ExecStart=/bin/bash /home/z/my-project/scripts/tunnel-monitor.sh
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

تفعيل الخدمة:
```bash
sudo systemctl daemon-reload
sudo systemctl enable tunnel-monitor
sudo systemctl start tunnel-monitor
```

## الملفات المهمة

| المسار | الوصف |
|--------|-------|
| `/tmp/current-tunnel-url.txt` | الرابط الحالي للنفق |
| `/var/log/tunnel-monitor.log` | سجل المراقب |
| `/tmp/cloudflare-tunnel.log` | سجل النفق |
| `/tmp/nextjs-server.log` | سجل الخادم |

## مميزات النظام

1. **مراقبة مستمرة** - فحص كل 30 ثانية
2. **إعادة تشغيل تلقائية** - عند انقطاع الخادم أو النفق
3. **فحص صحة الرابط** - التأكد من أن الرابط يستجيب
4. **تسجيل الأحداث** - سجل كامل لجميع العمليات
5. **حماية من التكرار** - لا يتم تشغيل أكثر من مراقب واحد

## استكشاف الأخطاء

### النفق لا يعمل
```bash
# التحقق من السجل
bash /home/z/my-project/scripts/tunnel.sh log

# إعادة التشغيل
bash /home/z/my-project/scripts/tunnel.sh restart
```

### الخادم لا يعمل
```bash
# التحقق من حالة الخادم
curl http://localhost:3000

# إعادة بناء المشروع
cd /home/z/my-project && npm run build && npm run start
```

### مشاكل cloudflared
```bash
# إعادة تحميل cloudflared
curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o /tmp/cloudflared
chmod +x /tmp/cloudflared
```
