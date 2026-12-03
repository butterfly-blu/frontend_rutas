const VEHICULOS_URL = "http://127.0.0.1:8083/vehiculos";

// Petición genérica con token
const requestVehiculos = async (url, options, callbacks) => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    });
    const data = await response.json();

    if (response.status === 401) {
      irAlLogin(); // sesión vencida o token inválido
      return;
    }

    if (response.ok) {
      callbacks.success(data);
    } else {
      callbacks.error(data.message);
    }
  } catch (exception) {
    console.error(exception);
    callbacks.error("No se pudo conectar con el microservicio de vehículos");
  }
};

const queryVehiculos = (filtros, callbacks) => {
  const params = new URLSearchParams();
  Object.entries(filtros).forEach(([clave, valor]) => {
    if (valor !== "") params.append(clave, valor);
  });
  requestVehiculos(VEHICULOS_URL + "?" + params.toString(), { method: "GET" }, callbacks);
};

const saveVehiculo = (vehiculo, callbacks) => {
  requestVehiculos(VEHICULOS_URL, { method: "POST", body: JSON.stringify(vehiculo) }, callbacks);
};

const updateVehiculo = (id, vehiculo, callbacks) => {
  requestVehiculos(VEHICULOS_URL + "/" + id, { method: "PUT", body: JSON.stringify(vehiculo) }, callbacks);
};

const cambiarEstadoVehiculo = (id, estado, callbacks) => {
  requestVehiculos(
    VEHICULOS_URL + "/" + id + "/estado",
    { method: "PATCH", body: JSON.stringify({ estado }) },
    callbacks
  );
};