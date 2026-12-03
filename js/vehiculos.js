const table = document.getElementById("vehiculos-table");
const filtrosForm = document.forms["filtros-form"];
const vehiculoForm = document.forms["vehiculo-form"];
const formModal = document.getElementById("form-modal");
const formTitulo = document.getElementById("form-titulo");
const formError = document.getElementById("form-error");
const CAMPOS_VEHICULO = ["placa", "tipo_vehiculo", "marca", "modelo", "capacidad_carga", "estado"];
let idEditando = null;

// consultar 
const consultarVehiculos = () => {
  const filtros = {
    placa: filtrosForm["placa"].value.trim(),
    tipo: filtrosForm["tipo"].value.trim(),
    estado: filtrosForm["estado"].value,
  };
  queryVehiculos(filtros, {
    success: (data) => trs_vehiculos(table, data, { editar: abrirEditar, cambiarEstado }),
    error: (mensaje) => msg(mensaje, "error"),
  });
};

filtrosForm.addEventListener("submit", (e) => {
  e.preventDefault();
  consultarVehiculos();
});

filtrosForm.addEventListener("reset", () => setTimeout(consultarVehiculos, 0));

// formulario 
const abrirNuevo = () => {
  idEditando = null;
  vehiculoForm.reset();
  formTitulo.textContent = "Registrar vehículo";
  formError.classList.add("hidden");
  formModal.classList.remove("close");
};

const abrirEditar = (vehiculo) => {
  idEditando = vehiculo.id;
  formTitulo.textContent = "Editar vehículo";
  formError.classList.add("hidden");
  CAMPOS_VEHICULO.forEach((campo) => (vehiculoForm[campo].value = vehiculo[campo]));
  formModal.classList.remove("close");
};

const cerrarFormulario = () => formModal.classList.add("close");

document.getElementById("nuevo-btn").addEventListener("click", abrirNuevo);
document.getElementById("cancelar-btn").addEventListener("click", cerrarFormulario);

// validación básica en el cliente
const validarVehiculo = (data) => {
  for (const [campo, valor] of Object.entries(data)) {
    if (valor === "") return "Todos los campos son obligatorios (" + campo.replaceAll("_", " ") + ")";
  }
  if (!/^[A-Z0-9-]{5,10}$/.test(data.placa)) return "La placa solo puede tener letras y números (5 a 10 caracteres)";

  const anioSiguiente = new Date().getFullYear() + 1;
  const modelo = Number(data.modelo);
  if (!Number.isInteger(modelo) || modelo < 1980 || modelo > anioSiguiente) {
    return "El modelo debe ser un año entre 1980 y " + anioSiguiente;
  }

  if (!(Number(data.capacidad_carga) > 0)) return "La capacidad de carga debe ser mayor a 0";

  return null;
};

vehiculoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    placa: vehiculoForm["placa"].value.trim().toUpperCase(),
    tipo_vehiculo: vehiculoForm["tipo_vehiculo"].value,
    marca: vehiculoForm["marca"].value.trim(),
    modelo: vehiculoForm["modelo"].value.trim(),
    capacidad_carga: vehiculoForm["capacidad_carga"].value.trim(),
    estado: vehiculoForm["estado"].value,
  };

  const error = validarVehiculo(data);
  if (error) {
    formError.textContent = error;
    formError.classList.remove("hidden");
    return;
  }

  const callbacks = {
    success: (respuesta) => {
      msg(respuesta.message, "exito");
      cerrarFormulario();
      consultarVehiculos();
    },
    error: (mensaje) => {
      formError.textContent = mensaje; // ej: placa duplicada
      formError.classList.remove("hidden");
    },
  };

  if (idEditando === null) {
    saveVehiculo(data, callbacks);
  } else {
    updateVehiculo(idEditando, data, callbacks);
  }
});

// Cambiar estado 
const cambiarEstado = (vehiculo, nuevoEstado) => {
  cambiarEstadoVehiculo(vehiculo.id, nuevoEstado, {
    success: (respuesta) => {
      msg(respuesta.message, "exito");
      consultarVehiculos();
    },
    error: (mensaje) => {
      msg(mensaje, "error");
      consultarVehiculos();
    },
  });
};

// Carga inicial
consultarVehiculos();