const RUTAS_URL = "http://127.0.0.1:8084/rutas";

const queryRutas = (filtros, callbacks) =>
  apiRequest(RUTAS_URL + "?" + queryString(filtros), { method: "GET" }, callbacks, "rutas");

const saveRuta = (ruta, callbacks) =>
  apiRequest(RUTAS_URL, { method: "POST", body: JSON.stringify(ruta) }, callbacks, "rutas");

const updateRuta = (id, ruta, callbacks) =>
  apiRequest(RUTAS_URL + "/" + id, { method: "PUT", body: JSON.stringify(ruta) }, callbacks, "rutas");
