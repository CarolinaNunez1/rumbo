/*la experiencia y el precio los guarda Resultados al tocar "Reservar".
La fecha y las personas se copian del formulario cuando cambian.*/

const reservaElegida = JSON.parse(localStorage.getItem("rumboReserva"));

const resumenExperiencia = document.getElementById("resumen-experiencia");
const resumenFecha = document.getElementById("resumen-fecha");
const resumenPersonas = document.getElementById("resumen-personas");
const resumenPrecio = document.getElementById("resumen-precio");

if (reservaElegida) {
  resumenExperiencia.textContent = reservaElegida.experiencia;
  resumenPrecio.textContent = reservaElegida.precio;
  // el precio es por el paquete: los participantes son los de la experiencia y no se cambian
  document.getElementById("participantes").value = reservaElegida.personas;
  document.getElementById("participantes").readOnly = true;
  resumenPersonas.textContent = reservaElegida.personas;
}

const inputFecha = document.getElementById("fecha");
const inputParticipantes = document.getElementById("participantes");

inputFecha.addEventListener("change", () => {
  resumenFecha.textContent = inputFecha.value;
});

inputParticipantes.addEventListener("change", () => {
  resumenPersonas.textContent = inputParticipantes.value;
});

/*ERRORES: revisarCampos() recorre todos los campos del formulario.
   Si uno está vacío (o el email no tiene @), le agrega la clase .error,
   que pone el borde rojo y el asterisco. Si está completo, se la saca.
   Devuelve true si está todo completo y false si falta algo.
   Además, cuando el usuario completa un campo (evento change), ese campo pierde el error. */
const campos = document.querySelectorAll(".reserva-campo");

function revisarCampos() {
  let completo = true;
  campos.forEach((campo) => {
    const input = campo.querySelector("input");
    if (input.value === "" || (input.type === "email" && !input.value.includes("@"))) {
      campo.classList.add("error");
      completo = false;
    } else {
      campo.classList.remove("error");
    }
  });
  return completo;
}

campos.forEach((campo) => {
  campo.querySelector("input").addEventListener("change", () => {
    if (campo.querySelector("input").value !== "") campo.classList.remove("error");
  });
});

/*CONFIRMAR: si el formulario está completo (required), el botón pasa a "Confirmando…", 
y a los 2 segundos aparece el aviso y la reserva se guarda para Mi cuenta. */
const formReserva = document.querySelector(".reserva-form");
const botonConfirmar = document.querySelector(".btn-confirmar");
const avisoReserva = document.querySelector(".aviso-reserva");

formReserva.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!revisarCampos()) return;// si falta algún dato, corta acá y no confirma la reserva
  botonConfirmar.textContent = "Confirmando…";
  botonConfirmar.classList.add("cargando");
  botonConfirmar.disabled = true;

  setTimeout(() => {
    // se guarda en la lista de reservas (para Mis reservas en Mi cuenta)
    const reservas = JSON.parse(localStorage.getItem("rumboReservas")) || [];
    reservas.push({
      experiencia: resumenExperiencia.textContent,
      fecha: inputFecha.value,
      personas: inputParticipantes.value,
      precio: resumenPrecio.textContent
    });
    localStorage.setItem("rumboReservas", JSON.stringify(reservas));

    botonConfirmar.textContent = "Confirmar";
    botonConfirmar.classList.remove("cargando");
    botonConfirmar.disabled = false;
    avisoReserva.classList.add("activo");

    // el aviso se va solo a los 3 segundos
    setTimeout(() => {
      avisoReserva.classList.remove("activo");
    }, 3000);
  }, 2000);
});