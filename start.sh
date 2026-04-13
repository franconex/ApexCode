#!/bin/bash
# Script para iniciar el servidor local de ApexCode

echo "🚀 Iniciando servidor local de ApexCode..."
echo ""
echo "📂 Directorio: /home/franco/ApexCode"
echo "🌐 URL: http://localhost:8080"
echo ""
echo "Presiona Ctrl+C para detener el servidor"
echo ""

cd /home/franco/ApexCode
python3 -m http.server 8080
