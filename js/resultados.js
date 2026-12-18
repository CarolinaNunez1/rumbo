/* PANEL DE FILTROS: el botón lo abre y lo cierra*/
const botonFiltros = document.querySelector(".btn-filtros");
const panelFiltros = document.querySelector(".filtros-panel");

botonFiltros.addEventListener("click", () => {
  panelFiltros.classList.toggle("activo");
});


/* FILTRAR (las que no cumplen reciben la clase .oculto) */
const cardsResultados = document.querySelectorAll(".resultados .card");
const pistaResultados = document.querySelector(".resultados .carrusel-pista");
const sinResultados = document.querySelector(".sin-resultados");

const precioDesde = document.getElementById("precio-desde");
const precioHasta = document.getElementById("precio-hasta");
const duracion = document.getElementById("duracion");
const tipo = document.getElementById("tipo");
const accesible = document.getElementById("accesible");

/* Texto que se escribió en el buscador de la nav (llega en la dirección: ?destino=...) */
const textoBuscado = (new URLSearchParams(location.search).get("destino") || "").toLowerCase();
document.querySelector(".buscador-input").value = textoBuscado;

function filtrar() {
  const desde = parseInt(precioDesde.value) || 0;
  const hasta = parseInt(precioHasta.value) || 0;
  let visibles = 0;

  cardsResultados.forEach((card) => {
    const precio = parseInt(card.dataset.precio);
    const dias = parseInt(card.dataset.dias);
    let mostrar = true;

    if (textoBuscado && !card.textContent.toLowerCase().includes(textoBuscado)) mostrar = false;
    if (desde && precio < desde) mostrar = false;
    if (hasta && precio > hasta) mostrar = false;
    if (duracion.value === "corta" && dias > 3) mostrar = false;
    if (duracion.value === "media" && (dias < 4 || dias > 5)) mostrar = false;
    if (duracion.value === "larga" && dias < 6) mostrar = false;
    if (tipo.value && card.dataset.tipo !== tipo.value) mostrar = false;
    if (accesible.checked && card.dataset.accesible !== "si") mostrar = false;

    if (mostrar) {
      card.classList.remove("oculto");
      visibles++;
    } else {
      card.classList.add("oculto");
    }
  });

  // contador "Filtros (n)": cuántos filtros están puestos
  let cantidad = 0;
  if (desde || hasta) cantidad++;
  if (duracion.value) cantidad++;
  if (tipo.value) cantidad++;
  if (accesible.checked) cantidad++;
  botonFiltros.textContent = cantidad > 0 ? "Filtros (" + cantidad + ")" : "Filtros";

  // si no quedó ninguna card, aparece el mensaje
  if (visibles === 0) sinResultados.classList.remove("oculto");
  else sinResultados.classList.add("oculto");

  // el carrusel vuelve al principio
  pistaResultados.dataset.index = 0;
  pistaResultados.style.transform = "translateX(0px)";
}

document.querySelector(".btn-aplicar").addEventListener("click", () => {
  filtrar();
  panelFiltros.classList.remove("activo");
});

document.querySelector(".btn-limpiar").addEventListener("click", () => {
  precioDesde.value = "";
  precioHasta.value = "";
  duracion.value = "";
  tipo.value = "";
  accesible.checked = false;
  filtrar();
  panelFiltros.classList.remove("activo");
});

// al entrar a la página se aplica el texto buscado
filtrar();


/*DETALLE
   Todos los detalles están en el HTML con la clase .oculto.
   Al tocar una card se oculta el que estaba abierto y se muestra el suyo;
   el link (href="#detalle-...") y baja la página hasta el mismo */
const detalles = document.querySelectorAll(".detalle");

document.querySelectorAll(".card-link").forEach((link) => {
  link.addEventListener("click", () => {
    detalles.forEach((detalle) => detalle.classList.add("oculto"));
    document.getElementById(link.dataset.detalle).classList.remove("oculto");
  });
});


/* GUARDAR (favorito desde el detalle)- usa las mismas funciones de favoritos de base.js. */
document.querySelectorAll(".btn-guardar").forEach((boton) => {
  const id = parseInt(boton.dataset.id);
  if (esFavorito(id)) boton.classList.add("lleno");

  boton.addEventListener("click", () => {
    cambiarFavorito(id);
    boton.classList.toggle("lleno");
    document.querySelector('.favorito[data-id="' + id + '"]').classList.toggle("lleno");
  });
});

/* Si se toca la estrella de la card, también cambia el botón Guardar de su detalle */
document.addEventListener("click", (e) => {
  const estrella = e.target.closest(".favorito");
  if (!estrella) return;
  document.querySelector('.btn-guardar[data-id="' + estrella.dataset.id + '"]').classList.toggle("lleno");
});

/* RESERVAR: al tocar "Reservar" se guarda qué experiencia se eligió y su precio,
   para que la página de Reserva los muestre en el resumen. */
document.querySelectorAll(".detalle-botones a").forEach((link) => {
  link.addEventListener("click", () => {
    const id = link.closest(".detalle-botones").querySelector(".btn-guardar").dataset.id;
    const card = document.querySelector('.favorito[data-id="' + id + '"]').closest(".card");
    const reserva = {
      experiencia: card.querySelector(".card-link").textContent,
      personas: parseInt(card.querySelectorAll("p")[2].textContent), // autocompleta los participantes según la experiencia
      precio: card.querySelectorAll("p")[3].lastChild.textContent.replace("Desde ", "").replace(" | ", "")
    };
    localStorage.setItem("rumboReserva", JSON.stringify(reserva));
  });
});