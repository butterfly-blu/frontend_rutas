const PROGRAMACIONES_URL = "http://127.0.0.1:8084/programaciones";

const queryProgramaciones = (filtros, callbacks) =>
  apiRequest(PROGRAMACIONES_URL + "?" + queryString(filtros), { method: "GET" }, callbacks, "rutas");

const saveProgramacion = (data, callbacks) =>
  apiRequest(PROGRAMACIONES_URL, { method: "POST", body: JSON.stringify(data) }, callbacks, "rutas");

const updateProgramacion = (id, data, callbacks) =>
  apiRequest(PROGRAMACIONES_URL + "/" + id, { method: "PUT", body: JSON.stringify(data) }, callbacks, "rutas");

const cancelarProgramacion = (id, callbacks) =>
  apiRequest(PROGRAMACIONES_URL + "/" + id + "/cancelar", { method: "PATCH" }, callbacks, "rutas");

// Catálogos para los selects (vienen de los otros microservicios)
const queryConductoresCatalogo = (callbacks) =>
  apiRequest("http://127.0.0.1:8082/conductores", { method: "GET" }, callbacks, "conductores");

const queryVehiculosCatalogo = (callbacks) =>
  apiRequest("http://127.0.0.1:8083/vehiculos", { method: "GET" }, callbacks, "vehículos");
