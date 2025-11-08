// Obtener elementos del DOM
const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

// Cargar los event listeners
cargarEventListeners();

function cargarEventListeners() {
  // Agregar curso al carrito
  elementos1.addEventListener('click', comprarElemento);
  // Eliminar elemento del carrito
  carrito.addEventListener('click', eliminarElemento);
  // Vaciar carrito
  vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
}

// Agrega un elemento al carrito
function comprarElemento(e) {
  e.preventDefault();
  if (e.target.classList.contains('agregar-carrito')) {
    const elemento = e.target.parentElement.parentElement;
    leerDatosElemento(elemento);
  }
}

// Lee los datos del producto
function leerDatosElemento(elemento) {
  const infoElemento = {
    imagen: elemento.querySelector('img').src,
    titulo: elemento.querySelector('h3').textContent,
    precio: elemento.querySelector('.precio').textContent,
    id: elemento.querySelector('a').getAttribute('data-id')
  };

  insertarCarrito(infoElemento);
}

// Muestra el producto en el carrito
function insertarCarrito(elemento) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>
      <img src="${elemento.imagen}" width="100">
    </td>
    <td>${elemento.titulo}</td>
    <td>${elemento.precio}</td>
    <td>
      <a href="#" class="borrar" data-id="${elemento.id}">x</a>
    </td>
  `;
  lista.appendChild(row);
}

// Elimina un elemento del carrito
function eliminarElemento(e) {
  e.preventDefault();
  if (e.target.classList.contains('borrar')) {
    e.target.parentElement.parentElement.remove();
  }
}

// Vacía el carrito completo
function vaciarCarrito() {
  while (lista.firstChild) {
    lista.removeChild(lista.firstChild);
  }
  return false;
}

