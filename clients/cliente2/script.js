// JavaScript para Cliente 2 - Tienda Online
console.log('🛒 Tienda Online de Cliente 2 cargada correctamente');

// Datos de productos simulados
const productos = [
    {
        id: 1,
        nombre: 'Smartphone Pro',
        precio: 599.99,
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn5OxIFNtYXJ0cGhvbmU8L3RleHQ+PC9zdmc+',
        categoria: 'electronica'
    },
    {
        id: 2,
        nombre: 'Laptop Gaming',
        precio: 1299.99,
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn5qoIExhcHRvcDwvdGV4dD48L3N2Zz4=',
        categoria: 'electronica'
    },
    {
        id: 3,
        nombre: 'Camiseta Premium',
        precio: 29.99,
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn5GVIENYW2lzZXRhPC90ZXh0Pjwvc3ZnPg==',
        categoria: 'ropa'
    },
    {
        id: 4,
        nombre: 'Zapatillas Deportivas',
        precio: 89.99,
        imagen: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn5GFIFH4cGF0aWxsYXM8L3RleHQ+PC9zdmc+',
        categoria: 'ropa'
    }
];

// Mostrar el dominio actual
document.addEventListener('DOMContentLoaded', function() {
    const domainSpan = document.getElementById('current-domain');
    if (domainSpan) {
        domainSpan.textContent = window.location.host;
    }
    
    // Cargar productos
    cargarProductos();
    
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

// Función para mostrar secciones
function mostrarSeccion(seccionId) {
    // Ocultar todas las secciones
    const secciones = document.querySelectorAll('.section');
    secciones.forEach(seccion => {
        seccion.classList.remove('active');
    });
    
    // Mostrar la sección seleccionada
    const seccionActiva = document.getElementById(seccionId);
    if (seccionActiva) {
        seccionActiva.classList.add('active');
    }
    
    // Actualizar navegación
    const enlaces = document.querySelectorAll('.navbar a');
    enlaces.forEach(enlace => {
        enlace.classList.remove('active');
    });
    
    const enlaceActivo = document.querySelector(`[href="#${seccionId}"]`);
    if (enlaceActivo) {
        enlaceActivo.classList.add('active');
    }
}

// Función para cargar productos
function cargarProductos() {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    productos.forEach(producto => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjOTk5Ij5Qcm9kdWN0bzwvdGV4dD48L3N2Zz4='">
            <h3>${producto.nombre}</h3>
            <p class="product-price">$${producto.precio}</p>
            <button class="cta-button" onclick="agregarAlCarrito(${producto.id})">Agregar al Carrito</button>
        `;
        productGrid.appendChild(productCard);
    });
}

// Función para mostrar ofertas
function mostrarOfertas() {
    mostrarSeccion('ofertas');
    
    // Animación especial para las ofertas
    setTimeout(() => {
        const offerCards = document.querySelectorAll('.offer-card');
        offerCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    card.style.transform = 'scale(1)';
                }, 200);
            }, index * 200);
        });
    }, 300);
}

// Función para agregar al carrito
function agregarAlCarrito(productoId) {
    const producto = productos.find(p => p.id === productoId);
    if (producto) {
        // Simular agregado al carrito
        const mensaje = `
🛒 ¡Producto agregado al carrito!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📦 Producto: ${producto.nombre}
💰 Precio: $${producto.precio}
🏷️ Categoría: ${producto.categoria}

🚚 Envío gratis en compras superiores a $50
⏰ Tiempo de entrega: 2-3 días hábiles
        `;
        
        alert(mensaje);
        
        // Efecto visual
        const button = event.target;
        const originalText = button.textContent;
        button.textContent = '✅ ¡Agregado!';
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 2000);
    }
}

// Función para buscar productos
function buscarProductos(termino) {
    const productosFiltrados = productos.filter(producto => 
        producto.nombre.toLowerCase().includes(termino.toLowerCase()) ||
        producto.categoria.toLowerCase().includes(termino.toLowerCase())
    );
    
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    if (productosFiltrados.length === 0) {
        productGrid.innerHTML = '<p>No se encontraron productos.</p>';
        return;
    }
    
    productosFiltrados.forEach(producto => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p class="product-price">$${producto.precio}</p>
            <button class="cta-button" onclick="agregarAlCarrito(${producto.id})">Agregar al Carrito</button>
        `;
        productGrid.appendChild(productCard);
    });
}

// Función para filtrar por categoría
function filtrarPorCategoria(categoria) {
    if (categoria === 'todos') {
        cargarProductos();
        return;
    }
    
    const productosFiltrados = productos.filter(producto => 
        producto.categoria === categoria
    );
    
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    productosFiltrados.forEach(producto => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p class="product-price">$${producto.precio}</p>
            <button class="cta-button" onclick="agregarAlCarrito(${producto.id})">Agregar al Carrito</button>
        `;
        productGrid.appendChild(productCard);
    });
}

// Carrito de compras (simple)
let carrito = [];

function obtenerCarrito() {
    return carrito;
}

function calcularTotal() {
    return carrito.reduce((total, item) => {
        const producto = productos.find(p => p.id === item.id);
        return total + (producto ? producto.precio * item.cantidad : 0);
    }, 0);
}

// Analytics para e-commerce
function trackPurchase(productoId, cantidad = 1) {
    const producto = productos.find(p => p.id === productoId);
    if (producto) {
        const purchaseData = {
            product_id: producto.id,
            product_name: producto.nombre,
            category: producto.categoria,
            price: producto.precio,
            quantity: cantidad,
            timestamp: new Date().toISOString(),
            domain: window.location.host
        };
        
        console.log('💰 Purchase Tracked:', purchaseData);
        // Aquí enviarías los datos a tu sistema de analytics
    }
}

// Función para newsletter
function suscribirNewsletter(email) {
    if (!validarEmail(email)) {
        alert('❌ Por favor ingresa un email válido');
        return;
    }
    
    console.log('📧 Newsletter subscription:', email);
    alert('✅ ¡Gracias por suscribirte a nuestro newsletter!');
}

// Validación de email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función de búsqueda con autocompletado
function setupSearchAutocomplete() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const valor = this.value.toLowerCase();
        if (valor.length > 2) {
            const sugerencias = productos
                .filter(p => p.nombre.toLowerCase().includes(valor))
                .map(p => p.nombre)
                .slice(0, 5);
            
            console.log('🔍 Sugerencias:', sugerencias);
        }
    });
}

// Manejar errores específicos de e-commerce
window.addEventListener('error', function(e) {
    console.error('❌ Error en Tienda Cliente 2:', e.error);
    
    // Log específico para errores de productos
    if (e.error.message.includes('producto')) {
        console.error('🛒 Error relacionado con productos');
    }
});

// Configuración inicial
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar sección de inicio por defecto
    mostrarSeccion('inicio');
    
    // Configurar autocompletado si existe campo de búsqueda
    setupSearchAutocomplete();
    
    // Log de carga exitosa
    console.log('🎉 Tienda Cliente 2 configurada correctamente');
    console.log(`📊 ${productos.length} productos disponibles`);
    console.log(`🌐 Dominio: ${window.location.host}`);
});

// Exportar funciones para uso global
window.TiendaCliente2 = {
    mostrarSeccion,
    cargarProductos,
    mostrarOfertas,
    agregarAlCarrito,
    buscarProductos,
    filtrarPorCategoria,
    obtenerCarrito,
    calcularTotal,
    suscribirNewsletter,
    validarEmail
};