#!/bin/bash

#==============================================================================
# سكريبت التحقق الصحي - يعمل كل دقيقة عبر cron
# يتأكد من أن المراقب يعمل ويصلح أي مشاكل
#==============================================================================

PID_FILE="/tmp/tunnel-monitor.pid"
MONITOR_SCRIPT="/home/z/my-project/scripts/tunnel-monitor.sh"
URL_FILE="/tmp/current-tunnel-url.txt"
HEALTH_LOG="/var/log/tunnel-health.log"

# تسجيل حدث
log_health() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" >> "$HEALTH_LOG"
}

# التحقق من وجود المراقب
if [ -f "$PID_FILE" ]; then
    pid=$(cat "$PID_FILE")
    if ! ps -p $pid > /dev/null 2>&1; then
        log_health "المراقب متوقف - جاري إعادة التشغيل"
        nohup "$MONITOR_SCRIPT" > /tmp/monitor-output.log 2>&1 &
    fi
else
    log_health "لم يتم العثور على PID - جاري بدء التشغيل"
    nohup "$MONITOR_SCRIPT" > /tmp/monitor-output.log 2>&1 &
fi

# التحقق من الخادم
if ! curl -s --connect-timeout 3 "http://localhost:3000" > /dev/null 2>&1; then
    log_health "الخادم لا يستجيب"
fi

# التحقق من النفق
if ! pgrep -f "cloudflared tunnel" > /dev/null 2>&1; then
    log_health "النفق متوقف"
fi

# تقليص حجم السجل (الاحتفاظ بآخر 1000 سطر)
if [ -f "$HEALTH_LOG" ]; then
    lines=$(wc -l < "$HEALTH_LOG")
    if [ $lines -gt 1000 ]; then
        tail -1000 "$HEALTH_LOG" > "${HEALTH_LOG}.tmp"
        mv "${HEALTH_LOG}.tmp" "$HEALTH_LOG"
    fi
fi
