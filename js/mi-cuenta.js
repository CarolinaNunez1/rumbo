/* PANELES: la campanita y la ruedita abren su panel, si se abre uno, se cierra el otro. */
const botonNotificaciones = document.querySelector(".btn-notificaciones");
const botonPreferencias = document.querySelector(".btn-preferencias");
const panelNotificaciones = document.querySelector(".panel-notificaciones");
const panelPreferencias = document.querySelector(".panel-preferencias");

botonNotificaciones.addEventListener("click", () => {
  panelNotificaciones.classList.toggle("activo");
  panelPreferencias.classList.remove("activo");
});

botonPreferencias.addEventListener("click", () => {
  panelPreferencias.classList.toggle("activo");
  panelNotificaciones.classList.remove("activo");
});


/* MIS RESERVAS: reserva guarda cada reserva confirmada en localStorage ("rumboReservas").
   acá se muestra la última. Si no hay ninguna, aparece el mensaje */
const reservas = JSON.parse(localStorage.getItem("rumboReservas")) || [];

if (reservas.length > 0) {
  const ultima = reservas[reservas.length - 1];
  document.getElementById("reserva-experiencia").textContent = ultima.experiencia;
  document.getElementById("reserva-fecha").textContent = ultima.fecha;
  document.getElementById("reserva-personas").textContent = ultima.personas;
  document.getElementById("reserva-precio").textContent = ultima.precio;
  // la notificación muestra la última solicitud
  document.getElementById("notificacion-texto").textContent = ultima.experiencia + " - " + ultima.personas + " personas";
} else {
  document.querySelector(".cuenta-reserva").classList.add("oculto");
  document.getElementById("notificacion-reserva").classList.add("oculto");
  document.querySelector(".sin-reservas").classList.remove("oculto");
}


/*MIS FAVORITOS:Todas las cards están en el HTML con .oculto.
   se muestran las que tienen su id guardado en favoritos (funciones de base.js). */
const sinFavoritos = document.querySelector(".sin-favoritos");

function mostrarFavoritos() {
  let cantidad = 0;
  document.querySelectorAll(".favoritos-grilla .card").forEach((card) => {
    const id = parseInt(card.querySelector(".favorito").dataset.id);
    if (esFavorito(id)) {
      card.classList.remove("oculto");
      cantidad++;
    } else {
      card.classList.add("oculto");
    }
  });

  if (cantidad === 0) sinFavoritos.classList.remove("oculto");
  else sinFavoritos.classList.add("oculto");
}

mostrarFavoritos();

// si se toca una estrella acá, se saca de favoritos y la card desaparece
document.addEventListener("click", (e) => {
  if (e.target.closest(".favorito")) mostrarFavoritos();
});