const API = '/api/productos';

const lista = document.getElementById('listaProductos');
const form = document.getElementById('formProducto');
const buscar = document.getElementById('buscar');

// Cargar productos
async function cargarProductos(filtro = '') {
    let url = API;

    if (filtro) {
        url += `?nombre=${filtro}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    lista.innerHTML = '';

    data.forEach(p => {
        const div = document.createElement('div');
        div.className = 'col-md-4';

        div.innerHTML = `
            <div class="card mb-3 shadow-sm">
                <div class="card-body">
                    <h5 class="card-title">${p.nombre}</h5>
                    <p class="card-text">${p.descripcion || ''}</p>
                    <p><strong>Precio:</strong> S/.${p.precio}</p>
                    <p><strong>Stock:</strong> ${p.stock}</p>

                    <button class="btn btn-warning btn-sm me-2"
                        onclick="editar(${p.id}, '${p.nombre}', '${p.descripcion}', ${p.precio}, ${p.stock})">
                        Editar
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="eliminar(${p.id})">
                        Eliminar
                    </button>
                </div>
            </div>
        `;

        lista.appendChild(div);
    });
}

// Crear producto
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('productoId').value;

    const producto = {
        nombre: document.getElementById('nombre').value,
        descripcion: document.getElementById('descripcion').value,
        precio: Number(document.getElementById('precio').value),
        stock: Number(document.getElementById('stock').value)
    };

    if (id) {
        // UPDATE
        await fetch(`${API}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(producto)
        });
    } else {
        // CREATE
        await fetch(API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(producto)
        });
    }

    form.reset();
    document.getElementById('productoId').value = '';
    cargarProductos();
});

function editar(id, nombre, descripcion, precio, stock) {
    document.getElementById('productoId').value = id;
    document.getElementById('nombre').value = nombre;
    document.getElementById('descripcion').value = descripcion;
    document.getElementById('precio').value = precio;
    document.getElementById('stock').value = stock;
}

// Eliminar producto
async function eliminar(id) {
    await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });

    cargarProductos();
}

// Buscar
buscar.addEventListener('input', (e) => {
    cargarProductos(e.target.value);
});

// Inicial
cargarProductos();