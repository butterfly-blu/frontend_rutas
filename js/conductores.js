const table = document.getElementById("conductores-table");
const filtrosForm = document.forms["filtros-form"];
const conductorForm = document.forms["conductor-form"];
const formModal = document.getElementById("form-modal");
const formTitulo = document.getElementById("form-titulo");
const formError = document.getElementById("form-error");
let idEditando = null;

// ---------- Consultar ----------
const consultarConductores = () => {
  const filtros = {
    documento: filtrosForm["documento"].value.trim(),
    licencia: filtrosForm["licencia"].value.trim(),
    estado: filtrosForm["estado"].value,
  };
  queryConductores(filtros, {
    success: (data) => trs_conductores(table, data, { editar: abrirEditar, cambiarEstado }),
    error: (mensaje) => msg(mensaje, "error"),
  });
};

filtrosForm.addEventListener("submit", (e) => {
  e.preventDefault();
  consultarConductores();
});

filtrosForm.addEventListener("reset", () => setTimeout(consultarConductores, 0));

// ---------- Formulario ----------
const abrirNuevo = () => {
  idEditando = null;
  conductorForm.reset();
  formTitulo.textContent = "Registrar conductor";
  formError.classList.add("hidden");
  formModal.classList.remove("close");
};

const abrirEditar = (conductor) => {
  idEditando = conductor.id;
  formTitulo.textContent = "Editar conductor";
  formError.classList.add("hidden");
  [
    "nombres", "apellidos", "documento", "telefono", "correo",
    "numero_licencia", "categoria_licencia", "fecha_vencimiento_licencia", "estado",
  ].forEach((campo) => (conductorForm[campo].value = conductor[campo]));
  formModal.classList.remove("close");
};

const cerrarFormulario = () => formModal.classList.add("close");

document.getElementById("nuevo-btn").addEventListener("click", abrirNuevo);
document.getElementById("cancelar-btn").addEventListener("click", cerrarFormulario);

// Validación básica en el cliente
const validarConductor = (data) => {
  for (const [campo, valor] of Object.entries(data)) {
    if (valor === "") return "Todos los campos son obligatorios (" + campo.replaceAll("_", " ") + ")";
  }
  if (!/^[0-9]{5,15}$/.test(data.documento)) return "El documento debe tener solo números (5 a 15 dígitos)";
  if (!/^[0-9]{7,15}$/.test(data.telefono)) return "El teléfono debe tener solo números (7 a 15 dígitos)";
  if (!/^\S+@\S+\.\S+$/.test(data.correo)) return "El correo electrónico no es válido";

  const hoy = new Date();
  const hoyTexto = hoy.getFullYear() + "-" +
    String(hoy.getMonth() + 1).padStart(2, "0") + "-" +
    String(hoy.getDate()).padStart(2, "0");
  if (data.fecha_vencimiento_licencia <= hoyTexto) return "La fecha de vencimiento de la licencia debe ser posterior a hoy";

  return null;
};

conductorForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    nombres: conductorForm["nombres"].value.trim(),
    apellidos: conductorForm["apellidos"].value.trim(),
    documento: conductorForm["documento"].value.trim(),
    telefono: conductorForm["telefono"].value.trim(),
    correo: conductorForm["correo"].value.trim(),
    numero_licencia: conductorForm["numero_licencia"].value.trim(),
    categoria_licencia: conductorForm["categoria_licencia"].value,
    fecha_vencimiento_licencia: conductorForm["fecha_vencimiento_licencia"].value,
    estado: conductorForm["estado"].value,
  };

  const error = validarConductor(data);
  if (error) {
    formError.textContent = error;
    formError.classList.remove("hidden");
    return;
  }

  const callbacks = {
    success: (respuesta) => {
      msg(respuesta.message, "exito");
      cerrarFormulario();
      consultarConductores();
    },
    error: (mensaje) => {
      formError.textContent = mensaje; // ej: documento duplicado
      formError.classList.remove("hidden");
    },
  };

  if (idEditando === null) {
    saveConductor(data, callbacks);
  } else {
    updateConductor(idEditando, data, callbacks);
  }
});

// ---------- Cambiar estado ----------
const cambiarEstado = (conductor, nuevoEstado) => {
  cambiarEstadoConductor(conductor.id, nuevoEstado, {
    success: (respuesta) => {
      msg(respuesta.message, "exito");
      consultarConductores();
    },
    error: (mensaje) => {
      msg(mensaje, "error");
      consultarConductores();
    },
  });
};

// Carga inicial
consultarConductores();