// Lista inicial de productos.
// Más adelante estos datos vendrán del backend de Java.
let productos = [
    {
        id: 1,
        codigo: "PROD-001",
        nombre: "Teclado mecánico",
        categoria: "Periféricos",
        precio: 120000,
        cantidad: 15,
        stockMinimo: 5
    },
    {
        id: 2,
        codigo: "PROD-002",
        nombre: "Mouse inalámbrico",
        categoria: "Periféricos",
        precio: 65000,
        cantidad: 3,
        stockMinimo: 5
    },
    {
        id: 3,
        codigo: "PROD-003",
        nombre: "Disco sólido 1 TB",
        categoria: "Almacenamiento",
        precio: 310000,
        cantidad: 0,
        stockMinimo: 4
    }
];


// Elementos de la tabla y el buscador
const tablaProductos =
    document.getElementById("tablaProductos");

const mensajeVacio =
    document.getElementById("mensajeVacio");

const buscador =
    document.getElementById("buscador");


// Elementos del formulario y la ventana modal
const modalProducto =
    document.getElementById("modalProducto");

const formularioProducto =
    document.getElementById("formularioProducto");

const tituloFormulario =
    document.getElementById("tituloFormulario");

const mensajeFormulario =
    document.getElementById("mensajeFormulario");


// Botones
const btnNuevoProducto =
    document.getElementById("btnNuevoProducto");

const btnCerrarModal =
    document.getElementById("btnCerrarModal");

const btnCancelar =
    document.getElementById("btnCancelar");


// Campos del formulario
const campoId =
    document.getElementById("productoId");

const campoCodigo =
    document.getElementById("codigo");

const campoNombre =
    document.getElementById("nombre");

const campoCategoria =
    document.getElementById("categoria");

const campoPrecio =
    document.getElementById("precio");

const campoCantidad =
    document.getElementById("cantidad");

const campoStockMinimo =
    document.getElementById("stockMinimo");


// Formato para mostrar precios en pesos colombianos
const formatoMoneda = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
});


/*
    Protege el contenido antes de mostrarlo en la tabla.
*/
function escaparHTML(texto) {
    const elemento = document.createElement("div");
    elemento.textContent = texto;
    return elemento.innerHTML;
}


/*
    Muestra los productos dentro de la tabla.
*/
function mostrarProductos(listaProductos) {
    tablaProductos.innerHTML = "";

    if (listaProductos.length === 0) {
        mensajeVacio.style.display = "block";
    } else {
        mensajeVacio.style.display = "none";
    }

    listaProductos.forEach((producto) => {
        const fila = document.createElement("tr");

        const estado = obtenerEstado(producto);

        fila.innerHTML = `
            <td>${escaparHTML(producto.codigo)}</td>

            <td>${escaparHTML(producto.nombre)}</td>

            <td>${escaparHTML(producto.categoria)}</td>

            <td>
                ${formatoMoneda.format(producto.precio)}
            </td>

            <td>${producto.cantidad}</td>

            <td>
                <span class="estado ${estado.clase}">
                    ${estado.texto}
                </span>
            </td>

            <td>
                <button
                    type="button"
                    class="btn-editar"
                    data-id="${producto.id}"
                >
                    Editar
                </button>

                <button
                    type="button"
                    class="btn-eliminar"
                    data-id="${producto.id}"
                >
                    Eliminar
                </button>
            </td>
        `;

        tablaProductos.appendChild(fila);
    });

    actualizarResumen();
}


/*
    Determina el estado de cada producto.
*/
function obtenerEstado(producto) {
    if (producto.cantidad === 0) {
        return {
            texto: "Agotado",
            clase: "estado-agotado"
        };
    }

    if (producto.cantidad <= producto.stockMinimo) {
        return {
            texto: "Stock bajo",
            clase: "estado-bajo"
        };
    }

    return {
        texto: "Disponible",
        clase: "estado-disponible"
    };
}


/*
    Actualiza las tres tarjetas de resumen.
*/
function actualizarResumen() {
    const totalProductos = productos.length;

    const totalUnidades = productos.reduce(
        (total, producto) => {
            return total + producto.cantidad;
        },
        0
    );

    const productosBajoStock = productos.filter(
        (producto) => {
            return producto.cantidad <= producto.stockMinimo;
        }
    ).length;

    document.getElementById("totalProductos").textContent =
        totalProductos;

    document.getElementById("totalUnidades").textContent =
        totalUnidades;

    document.getElementById("productosBajoStock").textContent =
        productosBajoStock;
}


/*
    Abre la ventana del formulario.
*/
function abrirModal() {
    modalProducto.classList.remove("oculto");

    setTimeout(() => {
        campoCodigo.focus();
    }, 100);
}


/*
    Cierra la ventana y limpia el formulario.
*/
function cerrarModal() {
    modalProducto.classList.add("oculto");

    formularioProducto.reset();

    campoId.value = "";

    mensajeFormulario.textContent = "";

    tituloFormulario.textContent =
        "Registrar producto";
}


/*
    Abre el formulario para crear un producto.
*/
btnNuevoProducto.addEventListener("click", () => {
    cerrarModal();
    abrirModal();
});


/*
    Cierra el formulario con la X.
*/
btnCerrarModal.addEventListener("click", () => {
    cerrarModal();
});


/*
    Cierra el formulario con el botón Cancelar.
*/
btnCancelar.addEventListener("click", () => {
    cerrarModal();
});


/*
    Cierra el formulario al hacer clic fuera de la ventana.
*/
modalProducto.addEventListener("click", (evento) => {
    if (evento.target === modalProducto) {
        cerrarModal();
    }
});


/*
    Cierra el formulario al presionar Escape.
*/
document.addEventListener("keydown", (evento) => {
    if (
        evento.key === "Escape" &&
        !modalProducto.classList.contains("oculto")
    ) {
        cerrarModal();
    }
});


/*
    Guarda un producto nuevo o actualiza uno existente.
*/
formularioProducto.addEventListener("submit", (evento) => {
    evento.preventDefault();

    mensajeFormulario.textContent = "";

    const id = campoId.value;

    const codigo = campoCodigo.value
        .trim()
        .toUpperCase();

    const nombre = campoNombre.value.trim();

    const categoria = campoCategoria.value;

    const precio = Number(campoPrecio.value);

    const cantidad = Number(campoCantidad.value);

    const stockMinimo = Number(campoStockMinimo.value);


    // Validación de campos vacíos
    if (
        codigo === "" ||
        nombre === "" ||
        categoria === "" ||
        campoPrecio.value === "" ||
        campoCantidad.value === "" ||
        campoStockMinimo.value === ""
    ) {
        mensajeFormulario.textContent =
            "Todos los campos son obligatorios.";

        return;
    }


    // Validación de números
    if (
        !Number.isFinite(precio) ||
        !Number.isInteger(cantidad) ||
        !Number.isInteger(stockMinimo) ||
        precio < 0 ||
        cantidad < 0 ||
        stockMinimo < 0
    ) {
        mensajeFormulario.textContent =
            "El precio, la cantidad y el stock no pueden ser negativos.";

        return;
    }


    // Revisa que el código no esté repetido
    const codigoRepetido = productos.some(
        (producto) => {
            return (
                producto.codigo.toLowerCase() ===
                    codigo.toLowerCase() &&
                producto.id !== Number(id)
            );
        }
    );

    if (codigoRepetido) {
        mensajeFormulario.textContent =
            "Ya existe un producto con ese código.";

        campoCodigo.focus();

        return;
    }


    // Objeto con la información del producto
    const datosProducto = {
        codigo: codigo,
        nombre: nombre,
        categoria: categoria,
        precio: precio,
        cantidad: cantidad,
        stockMinimo: stockMinimo
    };


    // Si no hay ID, se crea un producto nuevo
    if (id === "") {
        const productoNuevo = {
            id: Date.now(),
            ...datosProducto
        };

        productos.push(productoNuevo);
    } else {
        // Si hay ID, se actualiza el producto
        const posicion = productos.findIndex(
            (producto) => {
                return producto.id === Number(id);
            }
        );

        if (posicion !== -1) {
            productos[posicion] = {
                id: Number(id),
                ...datosProducto
            };
        }
    }

    buscador.value = "";

    mostrarProductos(productos);

    cerrarModal();
});


/*
    Coloca los datos del producto en el formulario para editarlo.
*/
function editarProducto(id) {
    const producto = productos.find(
        (elemento) => {
            return elemento.id === id;
        }
    );

    if (!producto) {
        return;
    }

    campoId.value = producto.id;
    campoCodigo.value = producto.codigo;
    campoNombre.value = producto.nombre;
    campoCategoria.value = producto.categoria;
    campoPrecio.value = producto.precio;
    campoCantidad.value = producto.cantidad;
    campoStockMinimo.value = producto.stockMinimo;

    tituloFormulario.textContent =
        "Editar producto";

    mensajeFormulario.textContent = "";

    abrirModal();
}


/*
    Elimina un producto después de pedir confirmación.
*/
function eliminarProducto(id) {
    const producto = productos.find(
        (elemento) => {
            return elemento.id === id;
        }
    );

    if (!producto) {
        return;
    }

    const confirmar = window.confirm(
        `¿Deseas eliminar el producto "${producto.nombre}"?`
    );

    if (confirmar) {
        productos = productos.filter(
            (elemento) => {
                return elemento.id !== id;
            }
        );

        aplicarBusqueda();
    }
}


/*
    Detecta los botones Editar y Eliminar de la tabla.
*/
tablaProductos.addEventListener("click", (evento) => {
    const botonEditar =
        evento.target.closest(".btn-editar");

    const botonEliminar =
        evento.target.closest(".btn-eliminar");

    if (botonEditar) {
        const idProducto = Number(
            botonEditar.dataset.id
        );

        editarProducto(idProducto);
    }

    if (botonEliminar) {
        const idProducto = Number(
            botonEliminar.dataset.id
        );

        eliminarProducto(idProducto);
    }
});


/*
    Filtra los productos según el contenido del buscador.
*/
function aplicarBusqueda() {
    const texto = buscador.value
        .toLowerCase()
        .trim();

    const resultados = productos.filter(
        (producto) => {
            return (
                producto.nombre
                    .toLowerCase()
                    .includes(texto) ||

                producto.codigo
                    .toLowerCase()
                    .includes(texto) ||

                producto.categoria
                    .toLowerCase()
                    .includes(texto)
            );
        }
    );

    mostrarProductos(resultados);
}


/*
    Ejecuta la búsqueda mientras se escribe.
*/
buscador.addEventListener("input", () => {
    aplicarBusqueda();
});


/*
    Muestra los productos cuando se abre la página.
*/
mostrarProductos(productos);