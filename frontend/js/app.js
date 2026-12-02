// ====== UrbanShop - Frontend ======
const API_PRODUCTOS = 'http://localhost:8080/api/productos';
const API_PEDIDOS = 'http://localhost:8080/api/pedidos';

let productos = [];
let categoriaActiva = '';
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// ====== Cargar productos del backend ======
async function cargarProductos() {
    try {
        const respuesta = await fetch(API_PRODUCTOS);
        if (!respuesta.ok) throw new Error('Error al conectar con el servidor');
        productos = await respuesta.json();
        renderProductos();
    } catch (error) {
        document.getElementById('grid').innerHTML =
            '<p class="cargando">⚠️ No se pudo conectar al backend. Verifica que este corriendo en http://localhost:8080</p>';
        console.error(error);
    }
}

// ====== Renderizar productos ======
function renderProductos() {
    const grid = document.getElementById('grid');
    const filtrados = categoriaActiva
        ? productos.filter(p => p.categoria === categoriaActiva)
        : productos;

    if (filtrados.length === 0) {
        grid.innerHTML = '<p class="cargando">No hay productos en esta categoria 😢</p>';
        return;
    }

    grid.innerHTML = filtrados.map(p => `
        <div class="card">
            <div class="card-img">${p.imagenUrl || '📦'}</div>
            <div class="card-body">
                <span class="card-categoria">${p.categoria}</span>
                <h3 class="card-nombre">${p.nombre}</h3>
                <p class="card-desc">${p.descripcion}</p>
                <span class="card-talla">Talla: ${p.talla} | Stock: ${p.stock}</span>
                <span class="card-precio">S/ ${Number(p.precio).toFixed(2)}</span>
                <button class="btn-agregar" onclick="agregarAlCarrito(${p.id})">🛒 Agregar al carrito</button>
            </div>
        </div>
    `).join('');
}

// ====== Filtros de categoria ======
document.querySelectorAll('.btn-filtro').forEach(boton => {
    boton.addEventListener('click', () => {
        document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('activo'));
        boton.classList.add('activo');
        categoriaActiva = boton.dataset.categoria;
        renderProductos();
    });
});

// ====== Carrito ======
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    const item = carrito.find(i => i.id === id);
    if (item) {
        item.cantidad++;
    } else {
        carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 });
    }
    guardarCarrito();
    mostrarMensaje('✅ ' + producto.nombre + ' agregado al carrito');
}

function cambiarCantidad(id, delta) {
    const item = carrito.find(i => i.id === id);
    if (!item) return;
    item.cantidad += delta;
    if (item.cantidad <= 0) {
        carrito = carrito.filter(i => i.id !== id);
    }
    guardarCarrito();
}

function quitarDelCarrito(id) {
    carrito = carrito.filter(i => i.id !== id);
    guardarCarrito();
}

function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    renderCarrito();
}

function renderCarrito() {
    const lista = document.getElementById('lista-carrito');
    const total = carrito.reduce((suma, i) => suma + i.precio * i.cantidad, 0);
    const unidades = carrito.reduce((suma, i) => suma + i.cantidad, 0);

    document.getElementById('total').textContent = 'S/ ' + total.toFixed(2);
    document.getElementById('contador').textContent = unidades;

    if (carrito.length === 0) {
        lista.innerHTML = '<p class="carrito-vacio">Tu carrito esta vacio 🛒</p>';
        return;
    }

    lista.innerHTML = carrito.map(i => `
        <div class="item-carrito">
            <div>
                <strong>${i.nombre}</strong><br>
                S/ ${Number(i.precio).toFixed(2)} c/u
            </div>
            <div class="cantidad-controls">
                <button class="btn-cant" onclick="cambiarCantidad(${i.id}, -1)">−</button>
                <span>${i.cantidad}</span>
                <button class="btn-cant" onclick="cambiarCantidad(${i.id}, 1)">+</button>
                <button class="btn-quitar" onclick="quitarDelCarrito(${i.id})">🗑</button>
            </div>
        </div>
    `).join('');
}

// ====== Abrir / cerrar panel ======
document.getElementById('btn-carrito').addEventListener('click', () => {
    document.getElementById('panel-carrito').classList.remove('oculto');
});
document.getElementById('btn-cerrar').addEventListener('click', () => {
    document.getElementById('panel-carrito').classList.add('oculto');
});

// ====== Finalizar compra (envia el pedido al backend) ======
document.getElementById('btn-comprar').addEventListener('click', async () => {
    if (carrito.length === 0) {
        mostrarMensaje('⚠️ Tu carrito esta vacio');
        return;
    }
    const cliente = document.getElementById('nombre-cliente').value.trim();
    const email = document.getElementById('email-cliente').value.trim();
    if (!cliente || !email) {
        mostrarMensaje('⚠️ Ingresa tu nombre y correo');
        return;
    }

    const total = carrito.reduce((suma, i) => suma + i.precio * i.cantidad, 0);
    const detalle = carrito.map(i => i.nombre + ' x' + i.cantidad).join(', ');

    try {
        const respuesta = await fetch(API_PEDIDOS, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cliente, email, total, detalle })
        });
        if (!respuesta.ok) throw new Error('Error al registrar el pedido');
        const pedido = await respuesta.json();
        carrito = [];
        guardarCarrito();
        document.getElementById('nombre-cliente').value = '';
        document.getElementById('email-cliente').value = '';
        document.getElementById('panel-carrito').classList.add('oculto');
        mostrarMensaje('🎉 Pedido #' + pedido.id + ' registrado. ¡Gracias por tu compra, ' + cliente + '!');
    } catch (error) {
        console.error(error);
        mostrarMensaje('⚠️ No se pudo registrar el pedido');
    }
});

// ====== Mensaje flotante ======
function mostrarMensaje(texto) {
    const mensaje = document.getElementById('mensaje');
    mensaje.textContent = texto;
    mensaje.classList.remove('oculto');
    setTimeout(() => mensaje.classList.add('oculto'), 3000);
}

// ====== Inicio ======
renderCarrito();
cargarProductos();
