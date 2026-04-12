// ========== CARRITO GLOBAL ==========
let carrito = JSON.parse(localStorage.getItem('carritor')) || [];

function guardarCarrito() {
    localStorage.setItem('carritor', JSON.stringify(carrito));
    actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
        badge.textContent = total;
        badge.style.display = total > 0 ? 'block' : 'none';
    }
}

function agregarAlCarrito(nombreProducto, precio) {
    const itemExistente = carrito.find(item => item.nombre === nombreProducto);

    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        carrito.push({
            nombre: nombreProducto,
            precio: precio,
            cantidad: 1,
            id: Date.now()
        });
    }

    guardarCarrito();
    mostrarNotificacion(`${nombreProducto} agregado al carrito`);
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito();
    mostrarCarrito();
}

function mostrarNotificacion(mensaje) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #f39200;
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

function mostrarCarrito() {
    const modal = document.querySelector('.cart-modal');
    if (!modal) return;

    const cartItems = modal.querySelector('.cart-items');
    const cartTotal = modal.querySelector('.cart-total');
    const checkoutBtn = modal.querySelector('.checkout-btn');

    if (carrito.length === 0) {
        cartItems.innerHTML = '<div style="text-align: center; padding: 40px 20px; color: #999;">El carrito está vacío</div>';
        cartTotal.style.display = 'none';
        checkoutBtn.disabled = true;
    } else {
        let html = '';
        let total = 0;

        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            html += `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px 0; border-bottom: 1px solid #333;">
                    <div style="flex: 1;">
                        <div style="font-weight: bold; color: #f39200; margin-bottom: 5px;">${item.nombre}</div>
                        <div style="color: #999; font-size: 0.9rem;">$${item.precio.toFixed(2)}</div>
                    </div>
                    <div style="color: #ccc; margin: 0 20px; min-width: 50px; text-align: center;">x${item.cantidad}</div>
                    <div style="color: #f39200; font-weight: bold; min-width: 80px; text-align: right;">$${subtotal.toFixed(2)}</div>
                    <button onclick="eliminarDelCarrito(${item.id})" style="background: #ff4444; border: none; color: white; padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 0.8rem; margin-left: 10px;">Quitar</button>
                </div>
            `;
        });

        cartItems.innerHTML = html;
        cartTotal.innerHTML = `<span>Total:</span> <span>$${total.toFixed(2)}</span>`;
        cartTotal.style.display = 'flex';
        checkoutBtn.disabled = false;
    }

    modal.classList.add('show');
}

function cerrarCarrito() {
    const modal = document.querySelector('.cart-modal');
    if (modal) modal.classList.remove('show');
}

function procesarPedido(e) {
    if (e) e.preventDefault();

    if (carrito.length === 0) {
        alert('El carrito está vacío');
        return;
    }

    const nombre = document.querySelector('#nombre-pedido')?.value;
    const telefono = document.querySelector('#telefono-pedido')?.value;
    const direccion = document.querySelector('#direccion-pedido')?.value;
    const comentarios = document.querySelector('#comentarios-pedido')?.value || '';

    if (!nombre || !telefono || !direccion) {
        alert('Por favor completa todos los campos requeridos');
        return;
    }

    if (!/^\d{7,15}$/.test(telefono.replace(/\D/g, ''))) {
        alert('Por favor ingresa un número de teléfono válido');
        return;
    }

    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

    const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    pedidos.push({
        id: Date.now(),
        fecha: new Date().toLocaleString(),
        nombre,
        telefono,
        direccion,
        comentarios,
        items: JSON.parse(JSON.stringify(carrito)),
        total
    });
    localStorage.setItem('pedidos', JSON.stringify(pedidos));

    alert('✅ ¡Pedido registrado correctamente!');
    carrito = [];
    guardarCarrito();
    cerrarCarrito();
    document.querySelector('form')?.reset();

    cerrarModalPedido();
}

function abrirModalPedido() {
    const modal = document.querySelector('.pedido-modal');
    if (modal) modal.classList.add('show');
}

function cerrarModalPedido() {
    const modal = document.querySelector('.pedido-modal');
    if (modal) modal.classList.remove('show');
}

document.addEventListener('DOMContentLoaded', function() {
    actualizarContadorCarrito();

    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', mostrarCarrito);
    }

    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', cerrarCarrito);
    }

    const cartModal = document.querySelector('.cart-modal');
    if (cartModal) {
        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) cerrarCarrito();
        });
    }

    const closePedidoBtn = document.querySelector('.close-pedido-btn');
    if (closePedidoBtn) {
        closePedidoBtn.addEventListener('click', cerrarModalPedido);
    }

    const pedidoModal = document.querySelector('.pedido-modal');
    if (pedidoModal) {
        pedidoModal.addEventListener('click', function(e) {
            if (e.target === pedidoModal) cerrarModalPedido();
        });
    }

    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', abrirModalPedido);
    }

    const submitBtn = document.querySelector('.submit-pedido-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', procesarPedido);
    }
});
