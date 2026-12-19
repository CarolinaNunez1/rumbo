/* lo que se repite en todas las páginas de Rumbo*/


/*1. BUSCADOR: boton desplegable flecha: El botón hace classList.toggle sobre el panel oculto
   y sobre sí mismo (la flecha gira 180°). */
const flechaBuscador = document.querySelector(".buscador-flecha");
const panelBuscador = document.querySelector(".buscador-panel");

if (flechaBuscador && panelBuscador) {
  flechaBuscador.addEventListener("click", () => {
    flechaBuscador.classList.toggle("abierto");
    panelBuscador.classList.toggle("activo");
  });

  // clic fuera del buscador -> se cierra
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".buscador")) {
      flechaBuscador.classList.remove("abierto");
      panelBuscador.classList.remove("activo");
    }
  });
}

/* Contador de personas: botones − y + (con forEach, porque en Resultados hay otro contador en el panel de filtros) */
document.querySelectorAll(".contador").forEach((contador) => {
  const inputPersonas = contador.querySelector(".contador-input");
  const botonRestar = contador.querySelector(".contador-btn.restar");
  const botonSumar = contador.querySelector(".contador-btn.sumar");

  botonRestar.addEventListener("click", () => {
    let valor = parseInt(inputPersonas.value);
    if (valor > 1) valor--;
    inputPersonas.value = valor;
  });

  botonSumar.addEventListener("click", () => {
    let valor = parseInt(inputPersonas.value);
    if (valor < 20) valor++;
    inputPersonas.value = valor;
  });
});


/* 2. FAVORITOS: se guardan los id en localStorage para que después aparezcan en Mi cuenta. */
function leerFavoritos() {
  return JSON.parse(localStorage.getItem("rumboFavoritos")) || [];
}

function esFavorito(id) {
  return leerFavoritos().includes(id);
}

function cambiarFavorito(id) {
  let favoritos = leerFavoritos();
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter((fav) => fav !== id); // lo saco
  } else {
    favoritos.push(id);                                 // lo agrego
  }
  localStorage.setItem("rumboFavoritos", JSON.stringify(favoritos));
}

/* Al cargar la página, las que ya estaban guardadas arrancan llenas */
document.querySelectorAll(".favorito").forEach((estrella) => {
  if (esFavorito(parseInt(estrella.dataset.id))) estrella.classList.add("lleno");
});

/* Un solo "escuchador" para todas las estrellas */
document.addEventListener("click", (e) => {
  const estrella = e.target.closest(".favorito");
  if (!estrella) return;

  cambiarFavorito(parseInt(estrella.dataset.id));
  estrella.classList.toggle("lleno"); // Vacía <-> Llena (el CSS la rellena)
});


/* 3. CARRUSELES: recorre todos los .carrusel con querySelectorAll + forEach, y cada uno guarda su propio índice. */
document.querySelectorAll(".carrusel").forEach((carrusel) => {
  const ventana = carrusel.querySelector(".carrusel-ventana");
  const pista = carrusel.querySelector(".carrusel-pista");
  const prev = carrusel.querySelector(".carrusel-flecha.prev");
  const next = carrusel.querySelector(".carrusel-flecha.next");
  const cards = pista.querySelectorAll(".card");
  let index = 0;

  // cuánto se mueve por clic: ancho de una card + el medianil
  const paso = () => cards[0].offsetWidth + parseFloat(getComputedStyle(pista).columnGap);
  // cuántas cards entran a la vista (4)
  const visibles = () => Math.round((ventana.clientWidth + parseFloat(getComputedStyle(pista).columnGap)) / paso());
  const maximo = () => cards.length - visibles();

  const actualizar = () => {
    pista.style.transform = `translateX(-${index * paso()}px)`;
  };

  // al llegar al final vuelve al principio, y al revés
  next.addEventListener("click", () => {
    if (index < maximo()) index++;
    else index = 0;
    actualizar();
  });

  prev.addEventListener("click", () => {
    if (index > 0) index--;
    else index = maximo();
    actualizar();
  });

  // si cambia el ancho de la ventana, se recalcula la posición
  window.addEventListener("resize", actualizar);
});