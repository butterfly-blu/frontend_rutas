const apiRequest = async (url, options, callbacks, servicio) => {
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
      irAlLogin();
      return;
    }

    if (response.ok) {
      callbacks.success(data);
    } else {
      callbacks.error(data.message);
    }
  } catch (exception) {
    console.error(exception);
    callbacks.error("No se pudo conectar con el microservicio de " + servicio);
  }
};

const queryString = (filtros) => {
  const params = new URLSearchParams();
  Object.entries(filtros).forEach(([clave, valor]) => {
    if (valor !== "" && valor !== null && valor !== undefined) params.append(clave, valor);
  });
  return params.toString();
};