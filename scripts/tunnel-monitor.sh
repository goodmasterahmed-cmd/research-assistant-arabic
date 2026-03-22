#!/bin/bash

#==============================================================================
# سكريبت مراقبة وإعادة تشغيل نفق Cloudflare التلقائي
# يقوم بمراقبة النفق وإعادة تشغيله عند انقطاعه
#==============================================================================

# إعدادات
PROJECT_DIR="/home/z/my-project"
LOG_FILE="/tmp/tunnel-monitor.log"
PID_FILE="/tmp/tunnel-monitor.pid"
SERVER_PORT=3000
CLOUDFLARED_PATH="/tmp/cloudflared"
TUNNEL_LOG="/tmp/cloudflare-tunnel.log"
SERVER_LOG="/tmp/nextjs-server.log"
CHECK_INTERVAL=30  # فترة الفحص بالثواني

# ألوان للطباعة
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# دالة لتسجيل الأحداث
log() {
    local level=$1
    local message=$2
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    echo "[$timestamp] [$level] $message" >> "$LOG_FILE"
    echo -e "${BLUE}[$timestamp]${NC} [$level] $message"
}

# دالة للتحقق من تشغيل الخادم
check_server() {
    if curl -s --connect-timeout 5 "http://localhost:$SERVER_PORT" > /dev/null 2>&1; then
        return 0  # الخادم يعمل
    else
        return 1  # الخادم لا يعمل
    fi
}

# دالة للتحقق من تشغيل النفق
check_tunnel() {
    if pgrep -f "cloudflared tunnel" > /dev/null 2>&1; then
        return 0  # النفق يعمل
    else
        return 1  # النفق لا يعمل
    fi
}

# دالة للحصول على رابط النفق
get_tunnel_url() {
    if [ -f "$TUNNEL_LOG" ]; then
        grep -o 'https://[^"]*\.trycloudflare\.com' "$TUNNEL_LOG" | head -1
    else
        echo ""
    fi
}

# دالة لبدء الخادم
start_server() {
    log "INFO" "جاري بدء تشغيل الخادم..."
    
    # إيقاف أي عملية قديمة
    pkill -f "next start" 2>/dev/null
    
    cd "$PROJECT_DIR"
    nohup npm run start > "$SERVER_LOG" 2>&1 &
    
    # انتظار بدء الخادم
    local count=0
    while ! check_server && [ $count -lt 30 ]; do
        sleep 1
        ((count++))
    done
    
    if check_server; then
        log "SUCCESS" "تم تشغيل الخادم بنجاح على المنفذ $SERVER_PORT"
        return 0
    else
        log "ERROR" "فشل في تشغيل الخادم"
        return 1
    fi
}

# دالة لبدء النفق
start_tunnel() {
    log "INFO" "جاري بدء تشغيل النفق..."
    
    # إيقاف أي نفق قديم
    pkill -f "cloudflared tunnel" 2>/dev/null
    sleep 2
    
    # مسح ملف السجل القديم
    rm -f "$TUNNEL_LOG"
    
    # بدء النفق
    nohup "$CLOUDFLARED_PATH" tunnel --url "http://localhost:$SERVER_PORT" > "$TUNNEL_LOG" 2>&1 &
    
    # انتظار إنشاء النفق
    local count=0
    local url=""
    while [ -z "$url" ] && [ $count -lt 60 ]; do
        sleep 1
        url=$(get_tunnel_url)
        ((count++))
    done
    
    if [ -n "$url" ]; then
        log "SUCCESS" "تم إنشاء النفق بنجاح: $url"
        # حفظ الرابط في ملف للوصول السريع
        echo "$url" > /tmp/current-tunnel-url.txt
        return 0
    else
        log "ERROR" "فشل في إنشاء النفق"
        return 1
    fi
}

# دالة للتحقق من صحة الرابط
check_tunnel_url() {
    local url=$(get_tunnel_url)
    if [ -n "$url" ]; then
        if curl -s --connect-timeout 10 -o /dev/null "$url" 2>/dev/null; then
            return 0
        else
            return 1
        fi
    else
        return 1
    fi
}

# دالة للحصول على عنوان IP الخارجي
get_external_ip() {
    curl -s ifconfig.me 2>/dev/null || curl -s icanhazip.com 2>/dev/null || echo "غير متاح"
}

# دالة لإرسال إشعار (يمكن تخصيصها لاحقاً)
send_notification() {
    local message=$1
    log "NOTIFY" "$message"
    # يمكن إضافة webhook أو بريد إلكتروني هنا
}

# دالة التنظيف عند الإيقاف
cleanup() {
    log "INFO" "جاري إيقاف المراقب..."
    rm -f "$PID_FILE"
    exit 0
}

# تسجيل إشارة الإيقاف
trap cleanup SIGINT SIGTERM

#==============================================================================
# البداية الرئيسية
#==============================================================================

echo ""
echo "========================================"
echo "  مراقب نفق Cloudflare التلقائي"
echo "========================================"
echo ""

# إنشاء ملف السجل إذا لم يكن موجوداً
touch "$LOG_FILE"

# حفظ PID العملية
echo $$ > "$PID_FILE"

# التحقق من وجود cloudflared
if [ ! -f "$CLOUDFLARED_PATH" ]; then
    log "ERROR" "cloudflared غير موجود. جاري التحميل..."
    curl -L --fail https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o "$CLOUDFLARED_PATH"
    chmod +x "$CLOUDFLARED_PATH"
fi

log "INFO" "بدء تشغيل المراقب..."
log "INFO" "الخادم على المنفذ: $SERVER_PORT"
log "INFO" "فترة الفحص: كل $CHECK_INTERVAL ثانية"

# التشغيل الأولي
if ! check_server; then
    start_server
fi

if ! check_tunnel; then
    start_tunnel
fi

# عرض الرابط الحالي
current_url=$(get_tunnel_url)
if [ -n "$current_url" ]; then
    echo ""
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}  الرابط الحالي: $current_url${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo ""
fi

# حلقة المراقبة الرئيسية
while true; do
    sleep $CHECK_INTERVAL
    
    # التحقق من الخادم
    if ! check_server; then
        log "WARNING" "الخادم متوقف! جاري إعادة التشغيل..."
        start_server
    fi
    
    # التحقق من النفق
    if ! check_tunnel; then
        log "WARNING" "النفق متوقف! جاري إعادة التشغيل..."
        start_tunnel
        send_notification "تم إعادة تشغيل النفق"
    elif ! check_tunnel_url; then
        # النفق يعمل لكن الرابط لا يستجيب
        log "WARNING" "النفق لا يستجيب! جاري إعادة التشغيل..."
        pkill -f "cloudflared tunnel"
        sleep 2
        start_tunnel
        send_notification "تم إعادة تشغيل النفق بسبب عدم الاستجابة"
    fi
    
    # تحديث ملف الرابط
    current_url=$(get_tunnel_url)
    if [ -n "$current_url" ]; then
        echo "$current_url" > /tmp/current-tunnel-url.txt
    fi
    
done
