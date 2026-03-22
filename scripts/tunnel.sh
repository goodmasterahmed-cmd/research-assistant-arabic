#!/bin/bash

#==============================================================================
# سكريبت التحكم في مراقب النفق
# الاستخدام: ./tunnel.sh [start|stop|status|restart|url|log]
#==============================================================================

MONITOR_SCRIPT="/home/z/my-project/scripts/tunnel-monitor.sh"
PID_FILE="/tmp/tunnel-monitor.pid"
LOG_FILE="/tmp/tunnel-monitor.log"
URL_FILE="/tmp/current-tunnel-url.txt"

# ألوان
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# دالة لعرض المساعدة
show_help() {
    echo ""
    echo "========================================"
    echo "  التحكم في مراقب نفق Cloudflare"
    echo "========================================"
    echo ""
    echo "الأوامر المتاحة:"
    echo "  start   - بدء تشغيل المراقب"
    echo "  stop    - إيقاف المراقب"
    echo "  status  - عرض حالة المراقب"
    echo "  restart - إعادة تشغيل المراقب"
    echo "  url     - عرض الرابط الحالي"
    echo "  log     - عرض سجل الأحداث"
    echo "  watch   - مراقبة السجل مباشرة"
    echo ""
}

# دالة للتحقق من تشغيل المراقب
is_running() {
    if [ -f "$PID_FILE" ]; then
        local pid=$(cat "$PID_FILE")
        if ps -p $pid > /dev/null 2>&1; then
            return 0
        fi
    fi
    return 1
}

# دالة بدء التشغيل
start() {
    if is_running; then
        echo -e "${YELLOW}المراقب يعمل بالفعل!${NC}"
        show_url
        return 0
    fi
    
    echo -e "${BLUE}جاري بدء تشغيل المراقب...${NC}"
    chmod +x "$MONITOR_SCRIPT"
    nohup "$MONITOR_SCRIPT" > /tmp/monitor-output.log 2>&1 &
    
    sleep 3
    
    if is_running; then
        echo -e "${GREEN}✓ تم بدء تشغيل المراقب بنجاح${NC}"
        show_url
    else
        echo -e "${RED}✗ فشل في بدء تشغيل المراقب${NC}"
        return 1
    fi
}

# دالة الإيقاف
stop() {
    if ! is_running; then
        echo -e "${YELLOW}المراقب متوقف بالفعل${NC}"
        return 0
    fi
    
    echo -e "${BLUE}جاري إيقاف المراقب...${NC}"
    
    # إيقاف المراقب
    if [ -f "$PID_FILE" ]; then
        kill $(cat "$PID_FILE") 2>/dev/null
    fi
    
    # إيقاف النفق والخادم
    pkill -f "cloudflared tunnel" 2>/dev/null
    pkill -f "tunnel-monitor" 2>/dev/null
    
    rm -f "$PID_FILE"
    
    echo -e "${GREEN}✓ تم إيقاف المراقب${NC}"
}

# دالة عرض الحالة
status() {
    echo ""
    echo "========================================"
    echo "  حالة النظام"
    echo "========================================"
    echo ""
    
    # حالة المراقب
    if is_running; then
        echo -e "المراقب: ${GREEN}يعمل${NC}"
    else
        echo -e "المراقب: ${RED}متوقف${NC}"
    fi
    
    # حالة الخادم
    if curl -s --connect-timeout 3 "http://localhost:3000" > /dev/null 2>&1; then
        echo -e "الخادم:   ${GREEN}يعمل${NC} (المنفذ 3000)"
    else
        echo -e "الخادم:   ${RED}متوقف${NC}"
    fi
    
    # حالة النفق
    if pgrep -f "cloudflared tunnel" > /dev/null 2>&1; then
        echo -e "النفق:    ${GREEN}يعمل${NC}"
    else
        echo -e "النفق:    ${RED}متوقف${NC}"
    fi
    
    # الرابط الحالي
    echo ""
    show_url
}

# دالة عرض الرابط
show_url() {
    if [ -f "$URL_FILE" ]; then
        local url=$(cat "$URL_FILE")
        echo -e "الرابط:   ${GREEN}$url${NC}"
    elif [ -f "/tmp/cloudflare-tunnel.log" ]; then
        local url=$(grep -o 'https://[^"]*\.trycloudflare\.com' /tmp/cloudflare-tunnel.log | head -1)
        if [ -n "$url" ]; then
            echo -e "الرابط:   ${GREEN}$url${NC}"
        else
            echo -e "الرابط:   ${YELLOW}غير متاح${NC}"
        fi
    else
        echo -e "الرابط:   ${YELLOW}غير متاح${NC}"
    fi
}

# دالة إعادة التشغيل
restart() {
    echo -e "${BLUE}جاري إعادة تشغيل المراقب...${NC}"
    stop
    sleep 2
    start
}

# دالة عرض السجل
show_log() {
    if [ -f "$LOG_FILE" ]; then
        echo ""
        echo "========================================"
        echo "  آخر 30 سطر من السجل"
        echo "========================================"
        tail -30 "$LOG_FILE"
    else
        echo -e "${YELLOW}لا يوجد سجل بعد${NC}"
    fi
}

# دالة مراقبة السجل
watch_log() {
    if [ -f "$LOG_FILE" ]; then
        echo -e "${BLUE}مراقبة السجل (اضغط Ctrl+C للخروج)...${NC}"
        tail -f "$LOG_FILE"
    else
        echo -e "${YELLOW}لا يوجد سجل بعد${NC}"
    fi
}

# معالجة الأمر
case "$1" in
    start)
        start
        ;;
    stop)
        stop
        ;;
    status)
        status
        ;;
    restart)
        restart
        ;;
    url)
        echo ""
        show_url
        echo ""
        ;;
    log)
        show_log
        ;;
    watch)
        watch_log
        ;;
    *)
        show_help
        ;;
esac
