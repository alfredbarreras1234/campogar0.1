// ========== DATA PRODUCTOS ==========
const productos = [
    {
        id: 1,
        nombre: "Tubo PVC 1/2\"",
        categoria: "tubos-pvc",
        precio: 5.99,
        emoji: "🔩",
        descripcion: "Tubo PVC de alta resistencia 1/2 pulgada"
    },
    {
        id: 2,
        nombre: "Tubo PVC 3/4\"",
        categoria: "tubos-pvc",
        precio: 7.99,
        emoji: "🔩",
        descripcion: "Tubo PVC de alta resistencia 3/4 pulgada"
    },
    {
        id: 3,
        nombre: "Tubo PVC 1\"",
        categoria: "tubos-pvc",
        precio: 9.99,
        emoji: "🔩",
        descripcion: "Tubo PVC de alta resistencia 1 pulgada"
    },
    {
        id: 4,
        nombre: "Tubo Redondo 1\"",
        categoria: "tubo-redondo",
        precio: 12.99,
        emoji: "📦",
        descripcion: "Tubo redondo de aluminio 1 pulgada"
    },
    {
        id: 5,
        nombre: "Tubo Redondo 1.5\"",
        categoria: "tubo-redondo",
        precio: 14.99,
        emoji: "📦",
        descripcion: "Tubo redondo de aluminio 1.5 pulgada"
    },
    {
        id: 6,
        nombre: "Tubo Galvanizado 1/2\"",
        categoria: "tubos-galvanizados",
        precio: 15.99,
        emoji: "⚙️",
        descripcion: "Tubo galvanizado en caliente 1/2 pulgada"
    },
    {
        id: 7,
        nombre: "Tubo Galvanizado 3/4\"",
        categoria: "tubos-galvanizados",
        precio: 18.99,
        emoji: "⚙️",
        descripcion: "Tubo galvanizado en caliente 3/4 pulgada"
    },
    {
        id: 8,
        nombre: "Lámina Galvanizada Standard",
        categoria: "laminas",
        precio: 45.99,
        emoji: "📄",
        descripcion: "Lámina galvanizada standard 1.2 x 2.4 m"
    },
    {
        id: 9,
        nombre: "Lámina Galvanizada Premium",
        categoria: "laminas",
        precio: 65.99,
        emoji: "📄",
        descripcion: "Lámina galvanizada premium 1.2 x 2.4 m"
    },
    {
        id: 10,
        nombre: "Lámina de Canal",
        categoria: "lamina-canal",
        precio: 55.99,
        emoji: "〰️",
        descripcion: "Lámina de canal ondulado 1.2 x 2.4 m"
    },
    {
        id: 11,
        nombre: "Polín C 75x40",
        categoria: "polines",
        precio: 25.99,
        emoji: "▭",
        descripcion: "Polín C 75x40 mm de acerada galvanizada"
    },
    {
        id: 12,
        nombre: "Polín C 100x50",
        categoria: "polines",
        precio: 35.99,
        emoji: "▭",
        descripcion: "Polín C 100x50 mm de acerada galvanizada"
    }
];

// ========== CARRITO ==========
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// ========== FUNCIONES CARRITO ==========
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
        let badge = cartBtn.querySelector('.cart-count');
        if (!badge && total > 0) {
            badge = document.createElement('span');
            badge.className = 'cart-count';
            cartBtn.appendChild(badge);
        }
        if (badge) badge.textContent = total;
    }
}

function agregarAlCarrito(productoId, cantidad) {
    const producto = productos.find(p => p.id === productoId);
    if (!producto) return;

    const itemExistente = carrito.find(item => item.id === productoId);

    if (itemExistente) {
        itemExistente.cantidad += cantidad;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            emoji: producto.emoji,
            precio: producto.precio,
            cantidad: cantidad
        });
    }

    guardarCarrito();
    mostrarNotificacion(`${producto.nombre} agregado al carrito`);
}

function eliminarDelCarrito(productoId) {
    carrito = carrito.filter(item => item.id !== productoId);
    guardarCarrito();
    if (document.querySelector('.cart-modal.show')) {
        mostrarCarrito();
    }
}

function vaciarCarrito() {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        carrito = [];
        guardarCarrito();
        mostrarCarrito();
    }
}

function mostrarNotificacion(mensaje) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--naranja);
        color: #000;
        padding: 15px 20px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notif.textContent = mensaje;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}

// ========== MODAL CARRITO ==========
function mostrarCarrito() {
    const modal = document.querySelector('.cart-modal');
    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total');

    if (carrito.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">El carrito está vacío</div>';
        cartTotal.style.display = 'none';
        document.querySelector('.checkout-btn').disabled = true;
    } else {
        let html = '';
        let total = 0;

        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            html += `
                <div class="cart-item">
                    <div class="item-details">
                        <div class="item-name">${item.emoji} ${item.nombre}</div>
                        <div class="item-price">$${item.precio.toFixed(2)}</div>
                    </div>
                    <div class="item-quantity">x${item.cantidad}</div>
                    <div class="item-total">$${subtotal.toFixed(2)}</div>
                    <button class="remove-btn" onclick="eliminarDelCarrito(${item.id})">Quitar</button>
                </div>
            `;
        });

        cartItems.innerHTML = html;
        cartTotal.innerHTML = `<span>Total:</span> <span>$${total.toFixed(2)}</span>`;
        cartTotal.style.display = 'flex';
        document.querySelector('.checkout-btn').disabled = false;
    }

    modal.classList.add('show');
}

function cerrarCarrito() {
    document.querySelector('.cart-modal').classList.remove('show');
}

// ========== FILTROS ==========
let filtroActual = 'todos';

function filtrarProductos(categoria) {
    filtroActivo = categoria;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    mostrarProductos();
}

function mostrarProductos() {
    const grid = document.querySelector('.products-grid');
    let productosFiltrados = productos;

    if (filtroActual !== 'todos') {
        productosFiltrados = productos.filter(p => p.categoria === filtroActual);
    }

    const searchTerm = document.querySelector('#searchInput')?.value.toLowerCase() || '';
    if (searchTerm) {
        productosFiltrados = productosFiltrados.filter(p =>
            p.nombre.toLowerCase().includes(searchTerm) ||
            p.descripcion.toLowerCase().includes(searchTerm)
        );
    }

    grid.innerHTML = productosFiltrados.map(producto => `
        <div class="product-card">
            <div class="product-image">${producto.emoji}</div>
            <div class="product-info">
                <div class="product-name">${producto.nombre}</div>
                <div class="product-description">${producto.descripcion}</div>
                <div class="product-price">$${producto.precio.toFixed(2)}</div>
                <div class="product-quantity">
                    <button class="qty-btn" onclick="cambiarCantidad(this, -1)">-</button>
                    <input type="number" class="qty-input" value="1" min="1" max="100">
                    <button class="qty-btn" onclick="cambiarCantidad(this, 1)">+</button>
                </div>
                <button class="add-to-cart" onclick="agregarAlCarritoUI(${producto.id}, this)">
                    Agregar al Carrito
                </button>
            </div>
        </div>
    `).join('');
}

function cambiarCantidad(btn, cambio) {
    const input = btn.parentElement.querySelector('.qty-input');
    let valor = parseInt(input.value) || 1;
    valor += cambio;
    if (valor >= 1 && valor <= 100) {
        input.value = valor;
    }
}

function agregarAlCarritoUI(productoId, btn) {
    const input = btn.previousElementSibling.querySelector('.qty-input');
    const cantidad = parseInt(input.value) || 1;
    agregarAlCarrito(productoId, cantidad);
    input.value = 1;
}

// ========== BÚSQUEDA ==========
function buscar(e) {
    if (e.key === 'Enter' || e.type === 'input') {
        mostrarProductos();
    }
}

// ========== CHECKOUT ==========
function procesarPedido(e) {
    if (e) e.preventDefault();

    if (carrito.length === 0) {
        alert('El carrito está vacío');
        return;
    }

    const nombre = document.querySelector('#nombre')?.value;
    const telefono = document.querySelector('#telefono')?.value;
    const direccion = document.querySelector('#direccion')?.value;
    const comentarios = document.querySelector('#comentarios')?.value || '';

    if (!nombre || !telefono || !direccion) {
        alert('Por favor completa todos los campos requeridos');
        return;
    }

    // Validar teléfono (solo números)
    if (!/^\d{7,15}$/.test(telefono.replace(/\D/g, ''))) {
        alert('Por favor ingresa un número de teléfono válido');
        return;
    }

    // Crear resumen del pedido
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    let detallesProductos = '';
    carrito.forEach(item => {
        detallesProductos += `${item.emoji} ${item.nombre} x${item.cantidad} = $${(item.precio * item.cantidad).toFixed(2)}\n`;
    });

    // Crear mensaje para WhatsApp
    const mensaje = `*NUEVO PEDIDO - ${new Date().toLocaleDateString()}*\n\n` +
        `*Cliente:* ${nombre}\n` +
        `*Teléfono:* ${telefono}\n` +
        `*Dirección:* ${direccion}\n` +
        `${comentarios ? `*Comentarios:* ${comentarios}\n` : ''}` +
        `\n*ARTÍCULOS:*\n${detallesProductos}\n` +
        `*TOTAL:* $${total.toFixed(2)}`;

    // Guardar en localStorage (para mantener historial)
    const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    pedidos.push({
        fecha: new Date().toLocaleString(),
        nombre,
        telefono,
        direccion,
        comentarios,
        items: carrito,
        total
    });
    localStorage.setItem('pedidos', JSON.stringify(pedidos));

    // Redirigir a WhatsApp o mostrar éxito
    const numeroWhatsApp = '+34600000000'; // Cambiar por tu número
    const encodedMensaje = encodeURIComponent(mensaje);
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodedMensaje}`;

    // Mostrar mensaje de éxito
    const successMsg = document.querySelector('.success-message');
    if (successMsg) {
        successMsg.classList.add('show');
        setTimeout(() => successMsg.classList.remove('show'), 3000);
    }

    // Vaciar carrito
    carrito = [];
    guardarCarrito();

    // Limpiar form
    document.querySelector('form')?.reset();

    // Opcionalmente abrir WhatsApp
    // window.open(urlWhatsApp, '_blank');

    console.log('Pedido procesado:', { nombre, telefono, direccion, total });
}

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function() {
    // Actualizar contador del carrito
    actualizarContadorCarrito();

    // Mostrar productos inicialmente
    if (document.querySelector('.products-grid')) {
        mostrarProductos();

        // Event listeners para filtros
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                filtroActual = this.dataset.category || 'todos';
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                mostrarProductos();
            });
        });

        // Event listener para búsqueda
        const searchInput = document.querySelector('#searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', mostrarProductos);
            searchInput.addEventListener('keypress', buscar);
        }
    }

    // Event listeners del carrito
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', mostrarCarrito);
    }

    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', cerrarCarrito);
    }

    // Cerrar modal al hacer clic fuera
    const modal = document.querySelector('.cart-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) cerrarCarrito();
        });
    }

    // Form de checkout
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', procesarPedido);
    }
});
