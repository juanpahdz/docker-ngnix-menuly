#!/bin/bash

echo "🔍 Verificando prerequisitos para el servidor Nginx multi-cliente..."
echo ""

# Verificar Docker
echo "📦 Verificando Docker..."
if command -v docker &> /dev/null; then
    echo "✅ Docker está instalado: $(docker --version)"
else
    echo "❌ Docker NO está instalado"
    echo "💡 Instala Docker Desktop desde: https://www.docker.com/products/docker-desktop"
    echo ""
fi

# Verificar Docker Compose
echo "🐳 Verificando Docker Compose..."
if command -v docker-compose &> /dev/null; then
    echo "✅ Docker Compose está instalado: $(docker-compose --version)"
elif docker compose version &> /dev/null; then
    echo "✅ Docker Compose (nuevo) está instalado: $(docker compose version)"
else
    echo "❌ Docker Compose NO está instalado"
    echo "💡 Viene incluido con Docker Desktop"
    echo ""
fi

# Verificar Node.js (opcional)
echo "📋 Verificando Node.js (opcional)..."
if command -v node &> /dev/null; then
    echo "✅ Node.js está instalado: $(node --version)"
else
    echo "⚠️  Node.js NO está instalado (opcional para scripts)"
    echo "💡 Instala desde: https://nodejs.org/"
    echo ""
fi

# Verificar npm (opcional)
if command -v npm &> /dev/null; then
    echo "✅ npm está disponible: $(npm --version)"
else
    echo "⚠️  npm NO está disponible (opcional)"
fi

echo ""
echo "📋 RESUMEN:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Verificar requisitos mínimos
DOCKER_OK=false
COMPOSE_OK=false

if command -v docker &> /dev/null; then
    DOCKER_OK=true
fi

if command -v docker-compose &> /dev/null || docker compose version &> /dev/null 2>&1; then
    COMPOSE_OK=true
fi

if $DOCKER_OK && $COMPOSE_OK; then
    echo "🎉 ¡Todos los requisitos están cumplidos!"
    echo "🚀 Puedes ejecutar: docker compose up -d"
    echo ""
    echo "📝 Comandos disponibles:"
    echo "   docker compose build     # Construir imagen"
    echo "   docker compose up -d     # Iniciar servidor"
    echo "   docker compose down      # Parar servidor"
    echo "   docker compose logs -f   # Ver logs"
else
    echo "⚠️  Faltan requisitos mínimos:"
    if ! $DOCKER_OK; then
        echo "   • Docker"
    fi
    if ! $COMPOSE_OK; then
        echo "   • Docker Compose"
    fi
    echo ""
    echo "🔧 INSTALACIÓN:"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "1. Ve a: https://www.docker.com/products/docker-desktop"
    echo "2. Descarga Docker Desktop para macOS"
    echo "3. Instala siguiendo las instrucciones"
    echo "4. Reinicia el terminal"
    echo "5. Ejecuta este script nuevamente"
fi

echo ""
echo "💡 DESARROLLO LOCAL SIN DOCKER:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Si no puedes instalar Docker, puedes:"
echo "1. Usar un servidor web local simple"
echo "2. Configurar Nginx manualmente"
echo "3. Usar servicios como XAMPP, MAMP, etc."
echo ""
echo "Ejemplo con Python:"
echo "cd clients/cliente1 && python3 -m http.server 8001"
echo "cd clients/cliente2 && python3 -m http.server 8002"