#!/bin/bash

echo "🧪 Probando configuración de Menuly Multi-Cliente..."
echo "🌐 Dominio: menuly.calificame.co"
echo ""

# Verificar que el servidor esté corriendo
echo "🔍 Verificando servidor..."
if curl -s http://localhost/ > /dev/null; then
    echo "✅ Servidor respondiendo en localhost"
else
    echo "❌ Servidor no responde en localhost"
    echo "💡 Ejecuta: docker-compose up -d"
    exit 1
fi

echo ""
echo "🌐 Probando dominios y subdominios..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Función para probar un dominio
test_domain() {
    local host=$1
    local description=$2
    
    echo -n "🔗 $description ($host): "
    
    local status=$(curl -s -o /dev/null -w "%{http_code}" -H "Host: $host" http://localhost/)
    
    if [ "$status" = "200" ]; then
        echo "✅ OK"
        # Obtener el título de la página
        local title=$(curl -s -H "Host: $host" http://localhost/ | grep -o '<title>[^<]*</title>' | sed 's/<title>\(.*\)<\/title>/\1/')
        if [ ! -z "$title" ]; then
            echo "   📄 Título: $title"
        fi
    else
        echo "❌ Error ($status)"
    fi
}

# Probar dominio principal
test_domain "menuly.calificame.co" "Página principal"

# Probar clientes
test_domain "cliente1.menuly.calificame.co" "Cliente 1"
test_domain "cliente2.menuly.calificame.co" "Cliente 2"

# Probar localhost para desarrollo
echo ""
echo "🧪 Probando URLs de desarrollo..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

test_domain "localhost" "Localhost"
test_domain "cliente1.localhost" "Cliente 1 (dev)"
test_domain "cliente2.localhost" "Cliente 2 (dev)"

# Probar cliente inexistente
echo ""
echo "🚫 Probando cliente inexistente..."
test_domain "clientenoexiste.menuly.calificame.co" "Cliente inexistente"

echo ""
echo "📋 RESUMEN DE CONFIGURACIÓN"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🌐 Dominio principal: menuly.calificame.co"
echo "📁 Directorio base: /var/www/clients/"
echo "🐳 Servidor: Nginx en Docker"
echo ""
echo "🔗 URLs de Producción:"
echo "   • https://menuly.calificame.co"
echo "   • https://cliente1.menuly.calificame.co"
echo "   • https://cliente2.menuly.calificame.co"
echo ""
echo "🔗 URLs de Desarrollo:"
echo "   • http://localhost"
echo "   • http://cliente1.localhost"
echo "   • http://cliente2.localhost"
echo ""
echo "🛠️ Comandos útiles:"
echo "   • docker-compose up -d    # Iniciar"
echo "   • docker-compose down     # Parar"
echo "   • docker-compose logs -f  # Ver logs"
echo "   • npm run new-client      # Nuevo cliente"
echo ""
echo "🚀 Para desplegar en producción:"
echo "   1. Configura DNS: *.menuly.calificame.co → IP_SERVIDOR"
echo "   2. Sube a repositorio Git"
echo "   3. Despliega con Dokploy"
echo "   4. Configura SSL (Let's Encrypt)"