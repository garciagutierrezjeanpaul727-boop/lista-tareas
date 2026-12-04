const PERMITIR_DESMARCAR = false;

const campo = document.querySelector("#campo-tarea");
const botonAgregar = document.querySelector("#btn-agregar");
const mensajeError = document.querySelector("#error");
const lista = document.querySelector("#lista");
const mensajeVacio = document.querySelector("#vacio");
const contadores = document.querySelector("#contadores");
const barra = document.querySelector("#barra");
const relleno = document.querySelector("#relleno");
const porcentaje = document.querySelector("#porcentaje");

function actualizarResumen() {
  const total = lista.querySelectorAll("li").length;
  const completadas = lista.querySelectorAll("li.completada").length;
  const pendientes = total - completadas;
  const avance = total === 0 ? 0 : Math.round((completadas / total) * 100);

  contadores.textContent = `Total: ${total} | Completadas: ${completadas} | Pendientes: ${pendientes}`;
  relleno.style.width = `${avance}%`;
  barra.setAttribute("aria-valuenow", avance);
  porcentaje.textContent = `${avance} % completado`;
  mensajeVacio.hidden = total > 0;
}

function crearTarea(texto) {
  const item = document.createElement("li");
  item.classList.add("tarea");

  const span = document.createElement("span");
  span.classList.add("tarea__texto");
  span.textContent = texto;

  const botonCompletar = document.createElement("button");
  botonCompletar.type = "button";
  botonCompletar.classList.add("btn", "btn--completar");
  botonCompletar.textContent = "Completar";

  const botonEliminar = document.createElement("button");
  botonEliminar.type = "button";
  botonEliminar.classList.add("btn", "btn--eliminar");
  botonEliminar.textContent = "Eliminar";

  const acciones = document.createElement("div");
  acciones.classList.add("tarea__acciones");
  acciones.append(botonCompletar, botonEliminar);

  item.append(span, acciones);
  return item;
}

function agregarTarea() {
  const texto = campo.value.trim();

  if (texto === "") {
    mensajeError.textContent = "Escribe una tarea antes de agregarla.";
    campo.focus();
    return;
  }

  lista.append(crearTarea(texto));
  mensajeError.textContent = "";
  campo.value = "";
  campo.focus();
  actualizarResumen();
}

function completarTarea(item, boton) {
  if (PERMITIR_DESMARCAR) {
    const completada = item.classList.toggle("completada");
    boton.textContent = completada ? "Desmarcar" : "Completar";
  } else {
    item.classList.add("completada");
    boton.disabled = true;
  }
}

botonAgregar.addEventListener("click", agregarTarea);

campo.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    agregarTarea();
  }
});

lista.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button");
  if (!boton || boton.disabled) return;

  const item = boton.closest("li");
  if (!item) return;

  if (boton.classList.contains("btn--completar")) {
    completarTarea(item, boton);
  } else if (boton.classList.contains("btn--eliminar")) {
    item.remove();
  }
  actualizarResumen();
});

actualizarResumen();
