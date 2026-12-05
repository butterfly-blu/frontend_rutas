const table = document.getElementById("programaciones-table");
const filtrosForm = document.forms["filtros-form"];
const progForm = document.forms["programacion-form"];
const formModal = document.getElementById("form-modal");
const formTitulo = document.getElementById("form-titulo");
const formError = document.getElementById("form-error");
const CAMPOS_PROG = [
  "ruta_id", "conductor_id", "vehiculo_id", "fecha_salida",
  "hora_salida", "fecha_estimada_llegada", "observaciones",
];
let idEditando = null;

// Catálogos de los selects
const cargarCatalogos = () => {
  const error = (mensaje) => msg(mensaje, "error");

  queryRutas({}, {
    success: (data) => llenarSelect(progForm["ruta_id"], data,
      (r) => nombreRuta(r) + " (" + Number(r.distancia) + " km, " + r.tiempo_estimado + ")"),
    error,
  });

  // Los conductores inactivos aparecen pero no se pueden elegir
  queryConductoresCatalogo({
    success: (data) => llenarSelect(progForm["conductor_id"], data,
      (c) => nombreConductor(c) + " - " + c.estado,
      (c) => c.estado === "inactivo"),
    error,
  });

  // Los vehículos en mantenimiento o inactivos aparecen pero no se pueden elegir
  queryVehiculosCatalogo({
    success: (data) => llenarSelect(progForm["vehiculo_id"], data,
      (v) => nombreVehiculo(v) + " - " + v.estado,
      (v) => v.estado === "mantenimiento" || v.estado === "inactivo"),
    error,
  });
};

// Consultar 
const consultarProgramaciones = () => {
  const filtros = {
    estado: filtrosForm["estado"].value,
    fecha: filtrosForm["fecha"].value,
  };
  queryProgramaciones(filtros, {
    success: (data) => trs_programaciones(table, data, { editar: abrirEditar, cancelar }),
    error: (mensaje) => msg(mensaje, "error"),
  });
};

filtrosForm.addEventListener("submit", (e) => {
  e.preventDefault();
  consultarProgramaciones();
});

filtrosForm.addEventListener("reset", () => setTimeout(consultarProgramaciones, 0));

//Formulario 
const abrirNuevo = () => {
  idEditando = null;
  progForm.reset();
  formTitulo.textContent = "Programar viaje";
  formError.classList.add("hidden");
  formModal.classList.remove("close");
};

const abrirEditar = (p) => {
  idEditando = p.id;
  formTitulo.textContent = "Editar programación";
  formError.classList.add("hidden");
  CAMPOS_PROG.forEach((campo) => (progForm[campo].value = p[campo] ?? ""));
  progForm["hora_salida"].value = horaCorta(p.hora_salida);
  formModal.classList.remove("close");
};

const cerrarFormulario = () => formModal.classList.add("close");

document.getElementById("nuevo-btn").addEventListener("click", abrirNuevo);
document.getElementById("cancelar-btn").addEventListener("click", cerrarFormulario);

const validarProgramacion = (data) => {
  const nombres = {
    ruta_id: "la ruta", conductor_id: "el conductor", vehiculo_id: "el vehículo",
    fecha_salida: "la fecha de salida", hora_salida: "la hora de salida",
    fecha_estimada_llegada: "la fecha estimada de llegada",
  };
  for (const [campo, texto] of Object.entries(nombres)) {
    if (data[campo] === "") return "Seleccione o escriba " + texto;
  }
  if (data.fecha_salida < hoyTexto()) return "La fecha de salida no puede ser anterior a hoy";
  if (data.fecha_estimada_llegada < data.fecha_salida) {
    return "La fecha estimada de llegada no puede ser anterior a la de salida";
  }
  return null;
};

progForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {};
  CAMPOS_PROG.forEach((campo) => (data[campo] = progForm[campo].value.trim()));

  const error = validarProgramacion(data);
  if (error) return mostrarError(formError, error);

  const callbacks = {
    success: (respuesta) => {
      msg(respuesta.message, "exito");
      cerrarFormulario();
      consultarProgramaciones();
    },
    // Aquí llegan las validaciones del backend: conductor inactivo, vehículo en mantenimiento, ocupado, etc.
    error: (mensaje) => mostrarError(formError, mensaje),
  };

  if (idEditando === null) {
    saveProgramacion(data, callbacks);
  } else {
    updateProgramacion(idEditando, data, callbacks);
  }
});

//Cancelar 
const cancelar = (p) => {
  if (!confirm("¿Cancelar el viaje " + nombreRuta(p.ruta) + " del " + p.fecha_salida + "?")) return;

  cancelarProgramacion(p.id, {
    success: (respuesta) => {
      msg(respuesta.message, "exito");
      consultarProgramaciones();
    },
    error: (mensaje) => msg(mensaje, "error"),
  });
};

cargarCatalogos();
consultarProgramaciones();