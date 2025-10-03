// JavaScript para Cliente 1
console.log('🏢 Sitio web de Cliente 1 cargado correctamente');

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
});

// Función para mostrar información adicional
function mostrarInfo() {
    const info = {
        empresa: 'Cliente 1 - Mi Empresa',
        servicios: ['Desarrollo Web', 'Apps Móviles', 'Cloud Solutions'],
        contacto: 'contacto@cliente1.com',
        telefono: '+1 (555) 123-4567'
    };
    
    const mensaje = `
📋 Información de la Empresa:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏢 Empresa: ${info.empresa}
📧 Email: ${info.contacto}
📞 Teléfono: ${info.telefono}

🛠️ Servicios:
${info.servicios.map(servicio => `• ${servicio}`).join('\n')}

🌐 Subdominio: ${window.location.host}
📍 IP del servidor: ${window.location.hostname}
    `;
    
    alert(mensaje);
}

// Función para manejar el envío de formularios (si los hay)
function enviarFormulario(datos) {
    console.log('📝 Formulario enviado:', datos);
    alert('¡Gracias por contactarnos! Te responderemos pronto.');
}

// Efecto de parallax suave
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    document.body.style.backgroundPosition = `center ${rate}px`;
});

// Función para validar emails
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función para formatear números de teléfono
function formatearTelefono(telefono) {
    const cleaned = ('' + telefono).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return telefono;
}

// Analytics simples (sin librerías externas)
function trackPageView() {
    const pageData = {
        url: window.location.href,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        referrer: document.referrer
    };
    
    console.log('📊 Page View Tracked:', pageData);
    
    // Aquí podrías enviar los datos a tu sistema de analytics
    // fetch('/analytics', { method: 'POST', body: JSON.stringify(pageData) });
}

// Ejecutar tracking al cargar la página
trackPageView();

// Función para modo oscuro (opcional)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Cargar preferencia de modo oscuro
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// Manejar errores de JavaScript
window.addEventListener('error', function(e) {
    console.error('❌ Error en Cliente 1:', e.error);
});

// Función de utilidad para detectar dispositivos móviles
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Aplicar configuraciones específicas para móviles
if (isMobile()) {
    console.log('📱 Dispositivo móvil detectado');
    document.body.classList.add('mobile-device');
}

// Exportar funciones para uso global
window.Cliente1 = {
    mostrarInfo,
    enviarFormulario,
    validarEmail,
    formatearTelefono,
    toggleDarkMode,
    isMobile
};