#!/bin/sh
cd "$(dirname "$0")" || exit 1
if command -v python3 >/dev/null 2>&1;then
 exec python3 launcher.py
elif command -v node >/dev/null 2>&1;then
 export PORT=8866
 echo "打开浏览器并访问 http://127.0.0.1:8866/"
 exec node scripts/server.mjs
else
 echo "需要安装 Python 3.9 或以上版本，或 Node.js 22 或以上版本。"
 read -r answer
fi
