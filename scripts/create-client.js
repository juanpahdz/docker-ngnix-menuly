#!/usr/bin/env node
// Script para crear nuevos clientes automáticamente

const fs = require('fs');
const path = require('path');

// Obtener argumentos de línea de comandos
const args = process.argv.slice(2);
const clientName = args[0];

if (!clientName) {
    console.log('❌ Error: Debes proporcionar un nombre de cliente');
    console.log('📝 Uso: npm run new-client <nombre-cliente>');
    console.log('📝 Ejemplo: npm run new-client cliente3');
    process.exit(1);
}

// Validar nombre del cliente
if (!/^[a-zA-Z0-9-]+$/.test(clientName)) {
    console.log('❌ Error: El nombre del cliente solo puede contener letras, números y guiones');
    process.exit(1);
}

const clientDir = path.join(__dirname, '..', 'clients', clientName);

// Verificar si el cliente ya existe
if (fs.existsSync(clientDir)) {
    console.log(`❌ Error: El cliente "${clientName}" ya existe`);
    process.exit(1);
}

console.log(`🚀 Creando nuevo cliente: ${clientName}`);

// Crear directorio del cliente
fs.mkdirSync(clientDir, { recursive: true });

// Crear archivo index.html
const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${clientName} - Mi Sitio Web</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>🌟 ${clientName}</h1>
            <p class="subtitle">Bienvenido a nuestro sitio web</p>
        </header>
        
        <main>
            <section class="hero">
                <h2>¡Hola! Somos ${clientName}</h2>
                <p>Este es nuestro espacio en la web. Estamos emocionados de compartir nuestros servicios contigo.</p>
                <button class="cta-button" onclick="mostrarInfo()">Conoce Más</button>
            </section>
            
            <section class="features">
                <h3>Lo que ofrecemos</h3>
                <div class="feature-grid">
                    <div class="feature-card">
                        <h4>🎯 Soluciones Personalizadas</h4>
                        <p>Adaptamos nuestros servicios a tus necesidades específicas</p>
                    </div>
                    <div class="feature-card">
                        <h4>⚡ Respuesta Rápida</h4>
                        <p>Tiempo de respuesta garantizado en menos de 24 horas</p>
                    </div>
                    <div class="feature-card">
                        <h4>🔒 Seguridad Garantizada</h4>
                        <p>Todos nuestros procesos cumplen con estándares de seguridad</p>
                    </div>
                </div>
            </section>
        </main>
        
        <footer>
            <p>&copy; 2024 ${clientName}. Todos los derechos reservados.</p>
            <p class="domain-info">Subdominio: <span id="current-domain"></span></p>
        </footer>
    </div>
    
    <script src="script.js"></script>
</body>
</html>`;

// Crear archivo style.css
const cssContent = `/* Estilos para ${clientName} */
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
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
}

header {
    text-align: center;
    margin-bottom: 3rem;
    background: rgba(255, 255, 255, 0.95);
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

header h1 {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    color: #4a5568;
}

.subtitle {
    font-size: 1.2rem;
    color: #718096;
    font-weight: 300;
}

main {
    display: grid;
    gap: 3rem;
}

.hero {
    background: rgba(255, 255, 255, 0.95);
    padding: 3rem;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.hero h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: #2d3748;
}

.hero p {
    font-size: 1.1rem;
    margin-bottom: 2rem;
    color: #4a5568;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
}

.cta-button {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    padding: 1rem 2rem;
    font-size: 1.1rem;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.cta-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}

.features {
    background: rgba(255, 255, 255, 0.95);
    padding: 3rem;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.features h3 {
    text-align: center;
    font-size: 2rem;
    margin-bottom: 2rem;
    color: #2d3748;
}

.feature-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-top: 2rem;
}

.feature-card {
    background: #f7fafc;
    padding: 2rem;
    border-radius: 10px;
    text-align: center;
    border-left: 4px solid #667eea;
    transition: transform 0.3s ease;
}

.feature-card:hover {
    transform: translateY(-5px);
}

.feature-card h4 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    color: #2d3748;
}

.feature-card p {
    color: #4a5568;
}

footer {
    margin-top: 3rem;
    text-align: center;
    background: rgba(255, 255, 255, 0.9);
    padding: 2rem;
    border-radius: 15px;
    color: #718096;
}

.domain-info {
    margin-top: 1rem;
    font-weight: bold;
}

.domain-info span {
    color: #667eea;
}

/* Responsive */
@media (max-width: 768px) {
    .container {
        padding: 1rem;
    }
    
    header h1 {
        font-size: 2rem;
    }
    
    .hero h2 {
        font-size: 1.8rem;
    }
    
    .feature-grid {
        grid-template-columns: 1fr;
    }
}`;

// Crear archivo script.js
const jsContent = `// JavaScript para ${clientName}
console.log('🌟 Sitio web de ${clientName} cargado correctamente');

// Mostrar el dominio actual
document.addEventListener('DOMContentLoaded', function() {
    const domainSpan = document.getElementById('current-domain');
    if (domainSpan) {
        domainSpan.textContent = window.location.host;
    }
    
    // Agregar animación de entrada
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
    
    console.log('✅ ${clientName} inicializado correctamente');
    console.log('🌐 Dominio:', window.location.host);
});

// Función para mostrar información adicional
function mostrarInfo() {
    const info = {
        cliente: '${clientName}',
        dominio: window.location.host,
        creado: new Date().toLocaleDateString(),
        navegador: navigator.userAgent.split(' ')[0]
    };
    
    const mensaje = \`
📋 Información del Cliente:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏢 Cliente: \${info.cliente}
🌐 Dominio: \${info.dominio}
📅 Fecha: \${info.creado}
🔧 Navegador: \${info.navegador}

✨ ¡Gracias por visitar nuestro sitio!
📞 Contáctanos para más información.
    \`;
    
    alert(mensaje);
}

// Función para analytics básicos
function trackPageView() {
    const pageData = {
        cliente: '${clientName}',
        url: window.location.href,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        referrer: document.referrer
    };
    
    console.log('📊 Page View Tracked:', pageData);
}

// Función para manejar formularios de contacto
function enviarContacto(datos) {
    console.log('📧 Formulario de contacto enviado:', datos);
    alert('¡Gracias por contactarnos! Te responderemos pronto.');
}

// Función de utilidad para validar emails
function validarEmail(email) {
    const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return regex.test(email);
}

// Ejecutar tracking al cargar la página
trackPageView();

// Manejar errores de JavaScript
window.addEventListener('error', function(e) {
    console.error('❌ Error en ${clientName}:', e.error);
});

// Exportar funciones para uso global
window.${clientName.replace(/-/g, '')} = {
    mostrarInfo,
    enviarContacto,
    validarEmail,
    trackPageView
};`;

// Escribir archivos
fs.writeFileSync(path.join(clientDir, 'index.html'), htmlContent);
fs.writeFileSync(path.join(clientDir, 'style.css'), cssContent);
fs.writeFileSync(path.join(clientDir, 'script.js'), jsContent);

console.log('✅ Cliente creado exitosamente!');
console.log('📁 Archivos creados:');
console.log(`   - ${clientDir}/index.html`);
console.log(`   - ${clientDir}/style.css`);
console.log(`   - ${clientDir}/script.js`);
console.log('');
console.log('🌐 URLs de acceso:');
console.log(`   - Desarrollo: http://${clientName}.localhost`);
console.log(`   - Producción: http://${clientName}.tu-dominio.com`);
console.log('');
console.log('🚀 Para probar el nuevo cliente:');
console.log('   1. Ejecuta: npm run restart');
console.log(`   2. Visita: http://${clientName}.localhost`);
console.log('');
console.log('💡 Tip: Puedes editar los archivos en la carpeta clients/' + clientName + '/');