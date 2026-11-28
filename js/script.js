const productos = [
  { id: 1, nombre: "Teclado Mecánico", precio: 80 },
  { id: 2, nombre: "Ratón Inalámbrico", precio: 45 },
  { id: 3, nombre: "Auriculares", precio: 60 },
  { id: 4, nombre: "Alfombrilla XL", precio: 20 },
];

const body = document.body;
const catalogo = document.getElementById("catalogo");
const btnTema = document.getElementById("btn-tema");
const btnMenu = document.getElementById("btn-menu");
const panelCarrito = document.getElementById("panel-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const contador = document.getElementById("contador");
const totalPrecio = document.getElementById("total-precio");
const btnVaciar = document.getElementById("btn-vaciar");
const btnResetTotal = document.getElementById("btn-reset-total");

function aplicarTemaGuardado() {
  const tema = localStorage.getItem("tema");

  if (tema === "oscuro") {
    body.classList.add("oscuro");
    btnTema.textContent = "☀️ Modo claro";
  }
}
btnTema.addEventListener("click", () => {
  body.classList.toggle("oscuro");

  if (body.classList.contains("oscuro")) {
    localStorage.setItem("tema", "oscuro");
    btnTema.textContent = "☀️ Modo Claro";
  } else {
    localStorage.setItem("tema", "claro");
    btnTema.textContent = "🌙 Modo Oscuro";
  }
});

btnResetTotal.addEventListener("click", () => {
  localStorage.clear();
  location.reload();
});

//CARRITO

btnMenu.addEventListener("click", (event) => {
  event.stopPropagation();
  panelCarrito.classList.toggle("panel-oculto");
  console.log("Has hecho click en el carrito");
});

panelCarrito.addEventListener("click", (event) => {
  event.stopPropagation();
  console.log("Has hecho click en el panel del carrito");
});

document.addEventListener("click", () => {
  panelCarrito.classList.add("panel-oculto");
  console.log("Has hecho click en el documento");
});

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function pintarCatalogo() {
  catalogo.innerHTML = productos
    .map(
      ({ id, nombre, precio }) => `
    <div class="card">
      <h3>${nombre}</h3>
      <p>${precio}</p>
      <button class="btn-add" data-id="${id}">Añadir</button>
    </div>
  `,
    )
    .join("");
}

function pintarCarrito() {
  if (carrito === 0) {
    listaCarrito.innerHTML = `<p>El carrito está vacío</p>`;
    contador.textContent = "0";
    totalPrecio.textContent = "0€";
    return;
  }

  listaCarrito.innerHTML = carrito
    .map(
      ({ id, nombre, precio, cantidad }) => `
    <div class="item-carrito">
      <span>${nombre} (x${cantidad})</span>
      <span>${precio * cantidad}€</span>
      <button class="btn-borrar" data-id="${id}">X</button>
    </div>
    `,
    )
    .join("");

  const total = carrito.reduce(
    (suma, { precio, cantidad }) => suma + precio * cantidad,
    0,
  );

  const unidades = carrito.reduce((suma, { cantidad }) => suma + cantidad, 0);

  totalPrecio.textContent = `${total}€`;
  contador.textContent = unidades;
}

function agregarProducto(idProducto) {
  const producto = productos.find((p) => p.id === idProducto);
  const productoEnCarrito = carrito.find((item) => item.id === idProducto);

  if (productoEnCarrito) {
    carrito = carrito.map((item) =>
      item.id === idProducto ? { ...item, cantidad: item.cantidad + 1 } : item,
    );
  } else {
    carrito = [...carrito, { ...producto, cantidad: 1 }];
  }

  guardarCarrito();
  pintarCarrito();
}

function eliminarProducto(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  guardarCarrito();
  pintarCarrito();
}

//DELEGACIÓN DE EVENTO PARA AÑADIR PRODUCTOS

catalogo.addEventListener("click", (evento) => {
  if (evento.target.classList.contains("btn-add"))
    agregarProducto(Number(evento.target.dataset.id));
});

listaCarrito.addEventListener("click", (evento) => {
  if (evento.target.classList.contains("btn-borrar")) {
    eliminarProducto(Number(evento.target.dataset.id));
  }
});

btnVaciar.addEventListener("click", () => {
  carrito = [];
  localStorage.removeItem("carrito");
  pintarCarrito();
});

// INICIALIZACIÓN
aplicarTemaGuardado();
pintarCatalogo();
pintarCarrito();
