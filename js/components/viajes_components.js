const trs_viajes = (table, data, acciones) => {
  const tbody = table.getElementsByTagName("tbody")[0];
  tbody.textContent = "";

  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No se encontraron viajes</td></tr>';
    return;
  }

  data.forEach((item) => {
    const tr = document.createElement("tr");
    tr.appendChild(td(item.fecha_salida + " " + horaCorta(item.hora_salida)));
    tr.appendChild(td(nombreRuta(item.ruta)));
    tr.appendChild(td(nombreConductor(item.conductor)));
    tr.appendChild(td(nombreVehiculo(item.vehiculo)));

    const tdEstado = td("");
    tdEstado.appendChild(badge(item.estado, ESTADOS_VIAJE));
    tr.appendChild(tdEstado);

    // Los botones dependen del estado del viaje
    const tdAcciones = td("");
    tdAcciones.className = "acciones";
    if (item.estado === "programado") {
      tdAcciones.appendChild(boton("Iniciar", () => acciones.iniciar(item), "btn-principal"));
    }
    if (item.estado === "en_transito" || item.estado === "retrasado") {
      tdAcciones.appendChild(boton("Novedad", () => acciones.novedad(item)));
      tdAcciones.appendChild(boton("Finalizar", () => acciones.finalizar(item), "btn-principal"));
    }
    tdAcciones.appendChild(boton("Historial", () => acciones.historial(item)));
    tr.appendChild(tdAcciones);

    tbody.appendChild(tr);
  });
};

const lista_seguimientos = (ul, data) => {
  ul.textContent = "";

  if (data.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Este viaje aún no tiene seguimientos";
    ul.appendChild(li);
    return;
  }

  data.forEach((item) => {
    const li = document.createElement("li");

    const cabecera = document.createElement("div");
    cabecera.className = "cabecera";
    const fecha = document.createElement("strong");
    fecha.textContent = item.fecha + " " + horaCorta(item.hora);
    cabecera.appendChild(fecha);
    cabecera.appendChild(badge(item.estado, ESTADOS_VIAJE));

    const novedad = document.createElement("p");
    novedad.textContent = item.novedad || "Sin novedad";

    li.appendChild(cabecera);
    li.appendChild(novedad);
    ul.appendChild(li);
  });
};