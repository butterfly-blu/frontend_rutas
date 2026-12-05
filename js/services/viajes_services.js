const VIAJES_URL = "http://127.0.0.1:8085/viajes";

const iniciarViaje = (id, novedad, callbacks) =>
  apiRequest(VIAJES_URL + "/" + id + "/iniciar", { method: "POST", body: JSON.stringify({ novedad }) }, callbacks, "viajes");

const registrarNovedad = (id, estado, novedad, callbacks) =>
  apiRequest(VIAJES_URL + "/" + id + "/novedad", { method: "POST", body: JSON.stringify({ estado, novedad }) }, callbacks, "viajes");

const finalizarViaje = (id, novedad, callbacks) =>
  apiRequest(VIAJES_URL + "/" + id + "/finalizar", { method: "POST", body: JSON.stringify({ novedad }) }, callbacks, "viajes");

const querySeguimientos = (id, callbacks) =>
  apiRequest(VIAJES_URL + "/" + id + "/seguimientos", { method: "GET" }, callbacks, "viajes");