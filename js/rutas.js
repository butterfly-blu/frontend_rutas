const table = document.getElementById("rutas-table");
const filtrosForm = document.forms["filtros-form"];
const rutaForm = document.forms["ruta-form"];
const formModal = document.getElementById("form-modal");
const formTitulo = document.getElementById("form-titulo");
const formError = document.getElementById("form-error");
const CAMPOS_RUTA = ["ciudad_origen", "ciudad_destino", "distancia", "tiempo_estimado", "observaciones"];
let idEditando = null;

const consultarRutas = () => {
  const filtros = {
    origen: filtrosForm["origen"].value.trim(),
    destino: filtrosForm["destino"].value.trim(),
  };
  queryRutas(filtros, {
    success: (data) => trs_rutas(table, data, { editar: abrirEditar }),
    error: (mensaje) => msg(mensaje, "error"),
  });
};

filtrosForm.addEventListener("submit", (e) => {
  e.preventDefault();
  consultarRutas();
});

filtrosForm.addEventListener("reset", () => setTimeout(consultarRutas, 0));

const abrirNuevo = () => {
  idEditando = null;
  rutaForm.reset();
  formTitulo.textContent = "Registrar ruta";
  formError.classList.add("hidden");
  formModal.classList.remove("close");
};

const abrirEditar = (ruta) => {
  idEditando = ruta.id;
  formTitulo.textContent = "Editar ruta";
  formError.classList.add("hidden");
  CAMPOS_RUTA.forEach((campo) => (rutaForm[campo].value = ruta[campo] ?? ""));
  formModal.classList.remove("close");
};

const cerrarFormulario = () => formModal.classList.add("close");

document.getElementById("nuevo-btn").addEventListener("click", abrirNuevo);
document.getElementById("cancelar-btn").addEventListener("click", cerrarFormulario);

const validarRuta = (data) => {
  for (const campo of ["ciudad_origen", "ciudad_destino", "distancia", "tiempo_estimado"]) {
    if (data[campo] === "") return "El campo " + campo.replaceAll("_", " ") + " es obligatorio";
  }
  if (data.ciudad_origen.toLowerCase() === data.ciudad_destino.toLowerCase()) {
    return "La ciudad de origen y la de destino no pueden ser iguales";
  }
  if (!(Number(data.distancia) > 0)) return "La distancia debe ser mayor a 0";
  return null;
};

rutaForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {};
  CAMPOS_RUTA.forEach((campo) => (data[campo] = rutaForm[campo].value.trim()));

  const error = validarRuta(data);
  if (error) return mostrarError(formError, error);

  const callbacks = {
    success: (respuesta) => {
      msg(respuesta.message, "exito");
      cerrarFormulario();
      consultarRutas();
    },
    error: (mensaje) => mostrarError(formError, mensaje),
  };

  if (idEditando === null) {
    saveRuta(data, callbacks);
  } else {
    updateRuta(idEditando, data, callbacks);
  }
});

consultarRutas();