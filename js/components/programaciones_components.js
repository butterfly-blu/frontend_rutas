const trs_programaciones = (table, data, acciones) => {
  const tbody = table.getElementsByTagName("tbody")[0];
  tbody.textContent = "";

  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">No se encontraron viajes programados</td></tr>';
    return;
  }

  data.forEach((item) => {
    const tr = document.createElement("tr");
    tr.appendChild(td(item.fecha_salida + " " + horaCorta(item.hora_salida)));
    tr.appendChild(td(item.fecha_estimada_llegada));
    tr.appendChild(td(nombreRuta(item.ruta)));
    tr.appendChild(td(nombreConductor(item.conductor)));
    tr.appendChild(td(nombreVehiculo(item.vehiculo)));

    const tdEstado = td("");
    tdEstado.appendChild(badge(item.estado, ESTADOS_VIAJE));
    tr.appendChild(tdEstado);

    const tdAcciones = td("");
    tdAcciones.className = "acciones";
    if (item.estado === "programado") {
      tdAcciones.appendChild(boton("Editar", () => acciones.editar(item)));
      tdAcciones.appendChild(boton("Cancelar", () => acciones.cancelar(item), "btn-peligro"));
    } else {
      tdAcciones.textContent = "—";
    }
    tr.appendChild(tdAcciones);

    tbody.appendChild(tr);
  });
};