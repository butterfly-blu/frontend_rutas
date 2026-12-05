const trs_rutas = (table, data, acciones) => {
  const tbody = table.getElementsByTagName("tbody")[0];
  tbody.textContent = "";

  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No se encontraron rutas</td></tr>';
    return;
  }

  data.forEach((item) => {
    const tr = document.createElement("tr");
    tr.appendChild(td(item.ciudad_origen));
    tr.appendChild(td(item.ciudad_destino));
    tr.appendChild(td(Number(item.distancia).toLocaleString("es-CO") + " km"));
    tr.appendChild(td(item.tiempo_estimado));
    tr.appendChild(td(item.observaciones || "—"));

    const tdAcciones = td("");
    tdAcciones.className = "acciones";
    tdAcciones.appendChild(boton("Editar", () => acciones.editar(item)));
    tr.appendChild(tdAcciones);

    tbody.appendChild(tr);
  });
};