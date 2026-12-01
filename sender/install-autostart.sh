#!/bin/sh
# מפעיל את בוט הדוחות אוטומטית בכל עליית מחשב, ומשאיר אותו רץ גם כשהמסך כבוי.
# התקנה:   bash sender/install-autostart.sh
# הסרה:    bash sender/install-autostart.sh --uninstall
set -eu

HERE=$(cd "$(dirname "$0")" && pwd)
LABEL="com.lamdaa.whatsapp-bot"
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
UID_NUM=$(id -u)

stop_manual_bot() {
  if [ -f "$HERE/bot.pid" ]; then
    PID=$(cat "$HERE/bot.pid" 2>/dev/null || true)
    if [ -n "${PID:-}" ] && kill -0 "$PID" 2>/dev/null; then
      kill "$PID" 2>/dev/null || true
      sleep 2
    fi
    rm -f "$HERE/bot.pid"
  fi
}

if [ "${1:-}" = "--uninstall" ]; then
  launchctl bootout "gui/$UID_NUM/$LABEL" 2>/dev/null || true
  rm -f "$PLIST"
  echo "הוסר הפעלה האוטומטית. הבוט לא יעלה לבד יותר."
  exit 0
fi

NODE_BIN=$(command -v node || true)
if [ -z "$NODE_BIN" ]; then
  echo "לא נמצא node בנתיב. התקן Node.js ונסה שוב." >&2
  exit 1
fi
if [ ! -d "$HERE/node_modules" ]; then
  echo "חסרות תלויות. הרץ קודם: cd sender && npm install" >&2
  exit 1
fi

mkdir -p "$HOME/Library/LaunchAgents"
cat > "$PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/bin/caffeinate</string>
    <string>-s</string>
    <string>$NODE_BIN</string>
    <string>bot.mjs</string>
  </array>
  <key>WorkingDirectory</key><string>$HERE</string>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><true/>
  <key>ThrottleInterval</key><integer>30</integer>
  <key>StandardOutPath</key><string>$HERE/bot.out</string>
  <key>StandardErrorPath</key><string>$HERE/bot.err</string>
</dict>
</plist>
EOF

# מונע שני מופעים במקביל על אותו חשבון וואטסאפ (שובר את החיבור).
stop_manual_bot
launchctl bootout "gui/$UID_NUM/$LABEL" 2>/dev/null || true
launchctl bootstrap "gui/$UID_NUM" "$PLIST"
launchctl kickstart -k "gui/$UID_NUM/$LABEL"

echo "✅ הבוט יופעל אוטומטית בכל עליית מחשב וימשיך לשלוח דוחות גם בלי שתפתח כלום."
echo "   לוג: $HERE/bot.log · עצירה: bash sender/install-autostart.sh --uninstall"
