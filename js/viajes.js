const table = document.getElementById("viajes-table");
const filtrosForm = document.forms["filtros-form"];
const accionForm = document.forms["accion-form"];
const accionModal = document.getElementById("accion-modal");
const accionTitulo = document.getElementById("accion-titulo");
const campoEstado = document.getElementById("campo-estado");
const formError = document.getElementById("form-error");
const historialModal = document.getElementById("historial-modal");
const historialTitulo = document.getElementById("historial-titulo");
const historialLista = document.getElementById("historial-lista");

const TITULOS = {
  iniciar: "Iniciar viaje",
  novedad: "Registrar novedad",
  finalizar: "Finalizar viaje",
};

let viajeActual = null;
let accionActual = null;

//Consultar 
const consultarViajes = () => {
  queryProgramaciones({ estado: filtrosForm["estado"].value }, {
    success: (data) =>
      trs_viajes(table, data, {
        iniciar: (v) => abrirAccion(v, "iniciar"),
        novedad: (v) => abrirAccion(v, "novedad"),
        finalizar: (v) => abrirAccion(v, "finalizar"),
        historial: verHistorial,
      }),
    error: (mensaje) => msg(mensaje, "error"),
  });
};

filtrosForm.addEventListener("submit", (e) => {
  e.preventDefault();
  consultarViajes();
});

filtrosForm.addEventListener("reset", () => setTimeout(consultarViajes, 0));

//iniciar / novedad / finalizar
const abrirAccion = (viaje, accion) => {
  viajeActual = viaje;
  accionActual = accion;
  accionForm.reset();
  accionTitulo.textContent = TITULOS[accion] + ": " + nombreRuta(viaje.ruta);
  campoEstado.classList.toggle("hidden", accion !== "novedad");
  if (accion === "novedad") accionForm["estado"].value = viaje.estado;
  formError.classList.add("hidden");
  accionModal.classList.remove("close");
};

document.getElementById("cerrar-accion-btn").addEventListener("click", () => accionModal.classList.add("close"));

accionForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const novedad = accionForm["novedad"].value.trim();
  if (accionActual === "novedad" && novedad === "") {
    return mostrarError(formError, "Escriba la novedad del viaje");
  }

  const callbacks = {
    success: (respuesta) => {
      msg(respuesta.message, "exito");
      accionModal.classList.add("close");
      consultarViajes();
    },
    error: (mensaje) => mostrarError(formError, mensaje),
  };

  if (accionActual === "iniciar") iniciarViaje(viajeActual.id, novedad, callbacks);
  if (accionActual === "novedad") registrarNovedad(viajeActual.id, accionForm["estado"].value, novedad, callbacks);
  if (accionActual === "finalizar") finalizarViaje(viajeActual.id, novedad, callbacks);
});

//Historial
const verHistorial = (viaje) => {
  historialTitulo.textContent = "Historial: " + nombreRuta(viaje.ruta) + " (" + viaje.fecha_salida + ")";
  querySeguimientos(viaje.id, {
    success: (data) => {
      lista_seguimientos(historialLista, data);
      historialModal.classList.remove("close");
    },
    error: (mensaje) => msg(mensaje, "error"),
  });
};

document.getElementById("cerrar-historial-btn").addEventListener("click", () => historialModal.classList.add("close"));

consultarViajes();