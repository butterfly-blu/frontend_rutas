const ESTADOS_VEHICULO = {
  disponible: "Disponible",
  en_ruta: "En ruta",
  mantenimiento: "Mantenimiento",
  inactivo: "Inactivo",
};

const td = (texto) => {
  const celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
};

const badgeEstado = (estado) => {
  const span = document.createElement("span");
  span.className = "badge " + estado;
  span.textContent = ESTADOS_VEHICULO[estado] || estado;
  return span;
};

const selectEstado = (actual, onChange) => {
  const select = document.createElement("select");
  Object.entries(ESTADOS_VEHICULO).forEach(([valor, texto]) => {
    const option = document.createElement("option");
    option.value = valor;
    option.textContent = texto;
    option.selected = valor === actual;
    select.appendChild(option);
  });
  select.addEventListener("change", () => onChange(select.value));
  return select;
};

const trs_vehiculos = (table, data, acciones) => {
  const tbody = table.getElementsByTagName("tbody")[0];
  tbody.textContent = "";

  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">No se encontraron vehículos</td></tr>';
    return;
  }

  data.forEach((item) => {
    const tr = document.createElement("tr");
    tr.appendChild(td(item.placa));
    tr.appendChild(td(item.tipo_vehiculo));
    tr.appendChild(td(item.marca));
    tr.appendChild(td(item.modelo));
    tr.appendChild(td(Number(item.capacidad_carga).toLocaleString("es-CO") + " kg"));

    const tdEstado = td("");
    tdEstado.appendChild(badgeEstado(item.estado));
    tr.appendChild(tdEstado);

    const tdAcciones = td("");
    tdAcciones.className = "acciones";
    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", () => acciones.editar(item));
    tdAcciones.appendChild(btnEditar);
    tdAcciones.appendChild(selectEstado(item.estado, (nuevo) => acciones.cambiarEstado(item, nuevo)));
    tr.appendChild(tdAcciones);

    tbody.appendChild(tr);
  });
};