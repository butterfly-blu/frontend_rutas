const ESTADOS_CONDUCTOR = {
  disponible: "Disponible",
  en_ruta: "En ruta",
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
  span.textContent = ESTADOS_CONDUCTOR[estado] || estado;
  return span;
};

// Muestra la fecha con un color según los días que faltan para vencer
const tdVencimiento = (fecha) => {
  const celda = td(fecha);
  const dias = Math.ceil((new Date(fecha + "T00:00:00") - new Date()) / 86400000);
  if (dias < 0) {
    celda.className = "vencida";
    celda.title = "Licencia vencida";
  } else if (dias <= 30) {
    celda.className = "por-vencer";
    celda.title = "Vence en " + dias + " días";
  }
  return celda;
};

const selectEstado = (actual, onChange) => {
  const select = document.createElement("select");
  Object.entries(ESTADOS_CONDUCTOR).forEach(([valor, texto]) => {
    const option = document.createElement("option");
    option.value = valor;
    option.textContent = texto;
    option.selected = valor === actual;
    select.appendChild(option);
  });
  select.addEventListener("change", () => onChange(select.value));
  return select;
};

const trs_conductores = (table, data, acciones) => {
  const tbody = table.getElementsByTagName("tbody")[0];
  tbody.textContent = "";

  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7">No se encontraron conductores</td></tr>';
    return;
  }

  data.forEach((item) => {
    const tr = document.createElement("tr");
    tr.appendChild(td(item.nombres + " " + item.apellidos));
    tr.appendChild(td(item.documento));
    tr.appendChild(td(item.telefono));
    tr.appendChild(td(item.numero_licencia + " (" + item.categoria_licencia + ")"));
    tr.appendChild(tdVencimiento(item.fecha_vencimiento_licencia));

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