#!/bin/bash

#==============================================================================
# سكريبت الحفاظ على النفق حياً - بسيط وفعال
#==============================================================================

while true; do
    # التحقق من وجود cloudflared
    if ! pgrep -f "cloudflared tunnel" > /dev/null 2>&1; then
        echo "[$(date '+%Y-%m-%d %H:%M:%S')] إعادة تشغيل النفق..."
        
        # إيقاف أي عملية قديمة
        pkill -f "cloudflared" 2>/dev/null
        sleep 2
        
        # بدء النفق
        rm -f /tmp/cloudflare-tunnel.log
        nohup /tmp/cloudflared tunnel --url http://localhost:3000 > /tmp/cloudflare-tunnel.log 2>&1 &
        
        # انتظار الحصول على الرابط
        sleep 15
        
        # استخراج الرابط وحفظه
        URL=$(cat /tmp/cloudflare-tunnel.log | strings | grep -o 'https://[a-z0-9-]*\.trycloudflare\.com' | head -1)
        if [ -n "$URL" ]; then
            echo "$URL" > /tmp/current-tunnel-url.txt
            echo "[$(date '+%Y-%m-%d %H:%M:%S')] الرابط الجديد: $URL"
        fi
    fi
    
    # التحقق من الخادم
    if ! curl -s --connect-timeout 3 http://localhost:3000 > /dev/null 2>&1; then
        echo "[$(date '+%Y-%m-%d %H:%M:%S')] الخادم لا يستجيب!"
    fi
    
    sleep 30
done
