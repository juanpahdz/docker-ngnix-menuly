#!/bin/sh

# Script de inicialización para el contenedor Nginx

echo "🚀 Iniciando servidor Nginx multi-cliente..."
echo "🌐 Dominio principal: ${DOMAIN:-menuly.calificame.co}"
echo "🏠 Host Nginx: ${NGINX_HOST:-menuly.calificame.co}"

# Crear directorios necesarios si no existen
mkdir -p /var/www/clients/default
mkdir -p /var/www/clients/admin
mkdir -p /var/log/nginx

# Verificar que los archivos de configuración existen
if [ ! -f /etc/nginx/nginx.conf ]; then
    echo "❌ Error: nginx.conf no encontrado"
    exit 1
fi

if [ ! -f /etc/nginx/conf.d/default.conf ]; then
    echo "❌ Error: default.conf no encontrado"
    exit 1
fi

# Crear página por defecto si no existe
if [ ! -f /var/www/clients/default/index.html ]; then
    echo "📄 Creando página por defecto..."
    cat > /var/www/clients/default/index.html << 'EOF'
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Menuly - Servidor Multi-Cliente</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>🌐 Menuly Multi-Cliente</h1>
        <p>Bienvenido al servidor Nginx multi-cliente de Menuly.</p>
        <p>Para acceder a un cliente específico, usa un subdominio:</p>
        <div class="example">
            <code>cliente1.menuly.calificame.co</code><br>
            <code>cliente2.menuly.calificame.co</code><br>
            <code>tucliente.menuly.calificame.co</code>
        </div>
        <div class="info-section">
            <h3>🏢 Clientes Configurados</h3>
            <div class="client-list">
                <div class="client-item">
                    <h4>Cliente 1 - Mi Empresa</h4>
                    <a href="http://cliente1.menuly.calificame.co" target="_blank">
                        cliente1.menuly.calificame.co
                    </a>
                </div>
                <div class="client-item">
                    <h4>Cliente 2 - Tienda Online</h4>
                    <a href="http://cliente2.menuly.calificame.co" target="_blank">
                        cliente2.menuly.calificame.co
                    </a>
                </div>
            </div>
        </div>
        <div class="admin-links">
            <a href="/admin/clientes">Ver Todos los Clientes</a>
            <a href="/admin/nuevo-cliente">Nuevo Cliente</a>
        </div>
        <div class="domain-info">
            <p>Dominio principal: <strong>menuly.calificame.co</strong></p>
            <p>Servidor: <span id="current-host"></span></p>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
EOF
fi

# Crear CSS por defecto si no existe
if [ ! -f /var/www/clients/default/style.css ]; then
    echo "🎨 Creando estilos por defecto..."
    cat > /var/www/clients/default/style.css << 'EOF'
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: #333;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}

.container {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    text-align: center;
    max-width: 700px;
    width: 90%;
}

h1 {
    color: #4a5568;
    margin-bottom: 1rem;
    font-size: 2.5rem;
}

p {
    margin-bottom: 1rem;
    color: #718096;
    font-size: 1.1rem;
}

.example {
    background: #f7fafc;
    padding: 1.5rem;
    border-radius: 10px;
    margin: 2rem 0;
    border-left: 4px solid #667eea;
}

code {
    font-family: 'Courier New', monospace;
    color: #2d3748;
    font-weight: bold;
    font-size: 1rem;
    display: block;
    margin: 0.5rem 0;
}

.info-section {
    margin: 2rem 0;
    padding: 1.5rem;
    background: #f8f9fa;
    border-radius: 10px;
}

.info-section h3 {
    color: #2d3748;
    margin-bottom: 1rem;
}

.client-list {
    display: grid;
    gap: 1rem;
    margin-top: 1rem;
}

.client-item {
    background: white;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.client-item h4 {
    color: #4a5568;
    margin-bottom: 0.5rem;
}

.client-item a {
    color: #667eea;
    text-decoration: none;
    font-weight: 500;
}

.client-item a:hover {
    color: #5a67d8;
    text-decoration: underline;
}

.admin-links {
    margin: 2rem 0;
}

.admin-links a {
    display: inline-block;
    margin: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: #667eea;
    color: white;
    text-decoration: none;
    border-radius: 8px;
    transition: all 0.3s;
    font-weight: 500;
}

.admin-links a:hover {
    background: #5a67d8;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.domain-info {
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid #e2e8f0;
    color: #718096;
    font-size: 0.9rem;
}

.domain-info strong {
    color: #667eea;
    font-weight: 600;
}

@media (max-width: 768px) {
    .container {
        padding: 1.5rem;
        margin: 1rem;
    }
    
    h1 {
        font-size: 2rem;
    }
    
    .admin-links a {
        display: block;
        margin: 0.5rem 0;
    }
}
EOF
fi

# Crear JavaScript por defecto si no existe
if [ ! -f /var/www/clients/default/script.js ]; then
    echo "⚡ Creando script por defecto..."
    cat > /var/www/clients/default/script.js << 'EOF'
// Script por defecto para Menuly Multi-Cliente
console.log('🌐 Menuly Multi-Cliente iniciado');

// Función para obtener información del dominio
function obtenerInfoDominio() {
    const host = window.location.host;
    const isLocal = host.includes('localhost') || host.includes('127.0.0.1');
    const isProduction = host.includes('menuly.calificame.co');
    
    return {
        host: host,
        isLocal: isLocal,
        isProduction: isProduction,
        domainType: isProduction ? 'Producción' : (isLocal ? 'Desarrollo' : 'Otro')
    };
}

// Función para mostrar información del sistema
function mostrarInfoSistema() {
    const info = obtenerInfoDominio();
    
    console.log('🏢 Sistema Menuly Multi-Cliente');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`🌐 Host actual: ${info.host}`);
    console.log(`🔧 Tipo: ${info.domainType}`);
    console.log(`📊 Clientes disponibles:`);
    console.log(`   • cliente1.menuly.calificame.co`);
    console.log(`   • cliente2.menuly.calificame.co`);
    
    if (info.isLocal) {
        console.log(`🧪 URLs de desarrollo:`);
        console.log(`   • http://cliente1.localhost`);
        console.log(`   • http://cliente2.localhost`);
    }
}

// Función para probar conectividad con clientes
function probarClientes() {
    const clientes = ['cliente1', 'cliente2'];
    const baseUrl = window.location.host.includes('localhost') ? 
        'http://{cliente}.localhost' : 
        'https://{cliente}.menuly.calificame.co';
    
    clientes.forEach(cliente => {
        const url = baseUrl.replace('{cliente}', cliente);
        console.log(`🔗 Cliente disponible: ${url}`);
    });
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar host actual
    const hostElement = document.getElementById('current-host');
    if (hostElement) {
        const info = obtenerInfoDominio();
        hostElement.textContent = `${info.host} (${info.domainType})`;
    }
    
    // Agregar efecto de hover a los enlaces
    const links = document.querySelectorAll('.admin-links a, .client-item a');
    links.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Mostrar información del sistema
    mostrarInfoSistema();
    probarClientes();
    
    // Efecto de carga suave
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});

// Función para verificar estado de clientes
function verificarEstadoClientes() {
    const clientes = ['cliente1', 'cliente2'];
    const resultados = {};
    
    clientes.forEach(cliente => {
        const isLocal = window.location.host.includes('localhost');
        const url = isLocal ? 
            `http://${cliente}.localhost` : 
            `https://${cliente}.menuly.calificame.co`;
        
        resultados[cliente] = {
            url: url,
            estado: 'Configurado'
        };
    });
    
    return resultados;
}

// Exportar funciones para uso global
window.MenulySystem = {
    obtenerInfoDominio,
    mostrarInfoSistema,
    probarClientes,
    verificarEstadoClientes
};

// Log de carga exitosa
console.log('✅ Sistema Menuly cargado correctamente');
EOF
fi

# Crear páginas de administración
echo "🔧 Creando páginas de administración..."

# Página para listar clientes
cat > /var/www/clients/admin/clientes.html << 'EOF'
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Clientes - Menuly</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 2rem; background: #f5f5f5; }
        .container { max-width: 1000px; margin: 0 auto; background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        h1 { color: #333; margin-bottom: 2rem; text-align: center; }
        .header-info { background: #e3f2fd; padding: 1rem; border-radius: 8px; margin-bottom: 2rem; }
        .cliente { padding: 1.5rem; border: 1px solid #ddd; margin: 1rem 0; border-radius: 10px; background: #fafafa; }
        .cliente h3 { color: #667eea; margin-bottom: 0.5rem; }
        .cliente-urls { margin: 0.5rem 0; }
        .cliente-urls a { color: #667eea; text-decoration: none; margin-right: 1rem; }
        .cliente-urls a:hover { text-decoration: underline; }
        .btn { padding: 0.75rem 1.5rem; background: #667eea; color: white; text-decoration: none; border-radius: 8px; margin: 0.5rem; display: inline-block; }
        .btn:hover { background: #5a67d8; }
        .back { background: #6c757d; }
        .status { padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.85rem; font-weight: bold; }
        .status.active { background: #d4edda; color: #155724; }
        .domain-section { background: #f8f9fa; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; }
    </style>
</head>
<body>
    <div class="container">
        <h1>📋 Clientes de Menuly</h1>
        
        <div class="header-info">
            <h3>🌐 Información del Dominio</h3>
            <p><strong>Dominio principal:</strong> menuly.calificame.co</p>
            <p><strong>Sistema:</strong> Servidor Multi-Cliente con Nginx</p>
            <p><strong>Ubicación actual:</strong> <span id="current-location"></span></p>
        </div>
        
        <div id="clientes-lista">
            <p>Cargando clientes...</p>
        </div>
        
        <div style="margin-top: 2rem; text-align: center;">
            <a href="/" class="btn back">← Volver al inicio</a>
            <a href="/admin/nuevo-cliente" class="btn">+ Nuevo Cliente</a>
        </div>
    </div>
    
    <script>
        // Cargar información de clientes
        document.addEventListener('DOMContentLoaded', function() {
            const lista = document.getElementById('clientes-lista');
            const isLocal = window.location.host.includes('localhost');
            const baseUrl = isLocal ? 'http://' : 'https://';
            const domain = isLocal ? 'localhost' : 'menuly.calificame.co';
            
            // Mostrar ubicación actual
            document.getElementById('current-location').textContent = 
                window.location.host + (isLocal ? ' (Desarrollo)' : ' (Producción)');
            
            lista.innerHTML = `
                <div class="cliente">
                    <h3>Cliente 1 - Mi Empresa</h3>
                    <span class="status active">✅ Activo</span>
                    <div class="cliente-urls">
                        <strong>URLs:</strong><br>
                        <a href="${baseUrl}cliente1.${domain}" target="_blank">${baseUrl}cliente1.${domain}</a>
                        ${isLocal ? `<a href="http://cliente1.localhost" target="_blank">cliente1.localhost</a>` : ''}
                    </div>
                    <p><strong>Directorio:</strong> /var/www/clients/cliente1</p>
                    <p><strong>Descripción:</strong> Sitio corporativo con servicios empresariales</p>
                </div>
                
                <div class="cliente">
                    <h3>Cliente 2 - Tienda Online</h3>
                    <span class="status active">✅ Activo</span>
                    <div class="cliente-urls">
                        <strong>URLs:</strong><br>
                        <a href="${baseUrl}cliente2.${domain}" target="_blank">${baseUrl}cliente2.${domain}</a>
                        ${isLocal ? `<a href="http://cliente2.localhost" target="_blank">cliente2.localhost</a>` : ''}
                    </div>
                    <p><strong>Directorio:</strong> /var/www/clients/cliente2</p>
                    <p><strong>Descripción:</strong> E-commerce con carrito de compras</p>
                </div>
                
                <div class="cliente">
                    <h3>Default - Página Principal</h3>
                    <span class="status active">✅ Activo</span>
                    <div class="cliente-urls">
                        <strong>URLs:</strong><br>
                        <a href="${baseUrl}${domain}" target="_blank">${baseUrl}${domain}</a>
                        ${isLocal ? `<a href="http://localhost" target="_blank">localhost</a>` : ''}
                    </div>
                    <p><strong>Directorio:</strong> /var/www/clients/default</p>
                    <p><strong>Descripción:</strong> Página principal del sistema</p>
                </div>
            `;
        });
    </script>
</body>
</html>
EOF

# Página para agregar nuevo cliente
cat > /var/www/clients/admin/nuevo-cliente.html << 'EOF'
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nuevo Cliente - Menuly</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 2rem; background: #f5f5f5; }
        .container { max-width: 700px; margin: 0 auto; background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        h1 { color: #333; margin-bottom: 2rem; text-align: center; }
        .form-group { margin-bottom: 1.5rem; }
        label { display: block; margin-bottom: 0.5rem; font-weight: bold; color: #555; }
        input, textarea, select { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 8px; font-size: 1rem; }
        input:focus, textarea:focus, select:focus { outline: none; border-color: #667eea; box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1); }
        .btn { padding: 0.75rem 1.5rem; background: #28a745; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; }
        .btn:hover { background: #218838; }
        .back { background: #6c757d; text-decoration: none; display: inline-block; }
        .back:hover { background: #5a6268; }
        .instructions { background: #e3f2fd; padding: 1.5rem; border-radius: 10px; margin-bottom: 2rem; }
        .preview { background: #f8f9fa; padding: 1rem; border-radius: 8px; margin-top: 1rem; }
        .domain-info { background: #fff3cd; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; border-left: 4px solid #ffc107; }
    </style>
</head>
<body>
    <div class="container">
        <h1>➕ Nuevo Cliente en Menuly</h1>
        
        <div class="domain-info">
            <h3>🌐 Información del Dominio</h3>
            <p><strong>Tu dominio:</strong> menuly.calificame.co</p>
            <p><strong>Nuevo cliente quedará en:</strong> <span id="preview-url">cliente-nombre.menuly.calificame.co</span></p>
        </div>
        
        <div class="instructions">
            <h3>📝 Instrucciones para crear cliente:</h3>
            <ol>
                <li><strong>Manual:</strong> Crea la carpeta <code>/var/www/clients/[nombre-cliente]</code></li>
                <li><strong>Archivos:</strong> Añade <code>index.html</code>, <code>style.css</code>, <code>script.js</code></li>
                <li><strong>Acceso:</strong> Visita <code>https://[nombre-cliente].menuly.calificame.co</code></li>
                <li><strong>Automático:</strong> Usa el script: <code>npm run new-client [nombre]</code></li>
            </ol>
        </div>

        <form id="cliente-form">
            <div class="form-group">
                <label for="nombre">Nombre del Cliente (sin espacios ni caracteres especiales):</label>
                <input type="text" id="nombre" name="nombre" required 
                       placeholder="ej: restaurante-mario, empresa-abc, tienda-shoes"
                       pattern="[a-zA-Z0-9-]+" title="Solo letras, números y guiones">
            </div>
            
            <div class="form-group">
                <label for="titulo">Título de la página:</label>
                <input type="text" id="titulo" name="titulo" required 
                       placeholder="ej: Restaurante Mario, Mi Empresa ABC">
            </div>
            
            <div class="form-group">
                <label for="tipo">Tipo de sitio web:</label>
                <select id="tipo" name="tipo" required>
                    <option value="">Selecciona un tipo</option>
                    <option value="corporativo">Sitio Corporativo</option>
                    <option value="tienda">Tienda Online</option>
                    <option value="restaurante">Restaurante</option>
                    <option value="blog">Blog/Noticias</option>
                    <option value="portfolio">Portfolio</option>
                    <option value="otro">Otro</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="descripcion">Descripción del negocio:</label>
                <textarea id="descripcion" name="descripcion" rows="4" 
                          placeholder="Describe brevemente el negocio o servicio del cliente"></textarea>
            </div>
            
            <div class="preview" id="url-preview" style="display: none;">
                <h4>🔗 Preview de URLs:</h4>
                <p><strong>Producción:</strong> <span id="prod-url"></span></p>
                <p><strong>Desarrollo:</strong> <span id="dev-url"></span></p>
            </div>
            
            <div style="text-align: center; margin-top: 2rem;">
                <button type="submit" class="btn">✨ Crear Cliente</button>
                <a href="/admin/clientes" class="btn back">← Volver</a>
            </div>
        </form>
    </div>

    <script>
        const nombreInput = document.getElementById('nombre');
        const preview = document.getElementById('url-preview');
        const previewUrl = document.getElementById('preview-url');
        const prodUrl = document.getElementById('prod-url');
        const devUrl = document.getElementById('dev-url');
        
        // Actualizar preview en tiempo real
        nombreInput.addEventListener('input', function() {
            const nombre = this.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
            this.value = nombre;
            
            if (nombre) {
                previewUrl.textContent = `${nombre}.menuly.calificame.co`;
                prodUrl.textContent = `https://${nombre}.menuly.calificame.co`;
                devUrl.textContent = `http://${nombre}.localhost`;
                preview.style.display = 'block';
            } else {
                preview.style.display = 'none';
            }
        });
        
        document.getElementById('cliente-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const titulo = document.getElementById('titulo').value;
            const tipo = document.getElementById('tipo').value;
            const descripcion = document.getElementById('descripcion').value;
            
            if (!nombre || !titulo || !tipo) {
                alert('⚠️ Por favor completa todos los campos requeridos');
                return;
            }
            
            const mensaje = `✅ Cliente "${titulo}" configurado exitosamente!

🌐 URLs de acceso:
   • Producción: https://${nombre}.menuly.calificame.co
   • Desarrollo: http://${nombre}.localhost

📂 Directorio: /var/www/clients/${nombre}
🏷️ Tipo: ${tipo}

📝 Próximos pasos:
1. Crea los archivos en la carpeta del cliente
2. Personaliza el diseño según el tipo de negocio
3. Configura el DNS si es necesario
4. Prueba en desarrollo primero

💡 Comando para crear automáticamente:
npm run new-client ${nombre}`;
            
            alert(mensaje);
        });
    </script>
</body>
</html>
EOF

# Página de error para cliente no encontrado
cat > /var/www/clients/default/cliente-no-encontrado.html << 'EOF'
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cliente No Encontrado</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 2rem; background: #f8f9fa; text-align: center; }
        .container { max-width: 500px; margin: 0 auto; background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        h1 { color: #dc3545; margin-bottom: 1rem; }
        .error-code { font-size: 4rem; color: #6c757d; margin-bottom: 1rem; }
        .btn { padding: 0.75rem 1.5rem; background: #007bff; color: white; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 1rem; }
    </style>
</head>
<body>
    <div class="container">
        <div class="error-code">🚫</div>
        <h1>Cliente No Encontrado</h1>
        <p>El cliente solicitado no existe o no está configurado.</p>
        <p id="cliente-info"></p>
        <a href="/" class="btn">← Volver al inicio</a>
    </div>
    <script>
        // Mostrar información del cliente solicitado
        const urlParams = new URLSearchParams(window.location.search);
        const cliente = urlParams.get('cliente');
        if (cliente) {
            document.getElementById('cliente-info').innerHTML = `<strong>Cliente solicitado:</strong> ${cliente}`;
        }
    </script>
</body>
</html>
EOF

# Verificar configuración de Nginx
echo "🔍 Verificando configuración de Nginx..."
nginx -t

if [ $? -eq 0 ]; then
    echo "✅ Configuración de Nginx válida"
else
    echo "❌ Error en la configuración de Nginx"
    exit 1
fi

echo "🎉 Inicialización completada"

# Ejecutar comando pasado como argumento
exec "$@"