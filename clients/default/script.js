// Script por defecto para la página principal
console.log('🌐 Servidor Multi-Cliente iniciado');

// Función para obtener la lista de clientes (simulado)
function mostrarInfoClientes() {
    console.log('Información del sistema:');
    console.log('- Nginx configurado para subdominios');
    console.log('- Docker y Docker Compose habilitados');
    console.log('- Compatible con Dokploy');
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    mostrarInfoClientes();
    
    // Agregar efecto de hover a los enlaces
    const links = document.querySelectorAll('.admin-links a');
    links.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
