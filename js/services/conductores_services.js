const CONDUCTORES_URL = "http://127.0.0.1:8082/conductores";

// Petición genérica con token
const requestConductores = async (url, options, callbacks) => {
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
    callbacks.error("No se pudo conectar con el microservicio de conductores");
  }
};

const queryConductores = (filtros, callbacks) => {
  const params = new URLSearchParams();
  Object.entries(filtros).forEach(([clave, valor]) => {
    if (valor !== "") params.append(clave, valor);
  });
  requestConductores(CONDUCTORES_URL + "?" + params.toString(), { method: "GET" }, callbacks);
};

const saveConductor = (conductor, callbacks) => {
  requestConductores(CONDUCTORES_URL, { method: "POST", body: JSON.stringify(conductor) }, callbacks);
};

const updateConductor = (id, conductor, callbacks) => {
  requestConductores(CONDUCTORES_URL + "/" + id, { method: "PUT", body: JSON.stringify(conductor) }, callbacks);
};

const cambiarEstadoConductor = (id, estado, callbacks) => {
  requestConductores(
    CONDUCTORES_URL + "/" + id + "/estado",
    { method: "PATCH", body: JSON.stringify({ estado }) },
    callbacks
  );
};