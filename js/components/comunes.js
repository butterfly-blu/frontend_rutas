const ESTADOS_VIAJE = {
  programado: "Programado",
  en_transito: "En tránsito",
  retrasado: "Retrasado",
  finalizado: "Finalizado",
  cancelado: "Cancelado",
};

const td = (texto) => {
  const celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
};

const badge = (estado, nombres) => {
  const span = document.createElement("span");
  span.className = "badge " + estado;
  span.textContent = nombres[estado] || estado;
  return span;
};

const boton = (texto, onClick, clase = "") => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = texto;
  if (clase) b.className = clase;
  b.addEventListener("click", onClick);
  return b;
};

const llenarSelect = (select, items, textoFn, deshabilitarFn = () => false) => {
  select.textContent = "";
  const vacia = document.createElement("option");
  vacia.value = "";
  vacia.textContent = "Seleccione...";
  select.appendChild(vacia);
  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = textoFn(item);
    option.disabled = deshabilitarFn(item);
    select.appendChild(option);
  });
};

const mostrarError = (elemento, texto) => {
  elemento.textContent = texto;
  elemento.classList.remove("hidden");
};

const hoyTexto = () => {
  const hoy = new Date();
  return hoy.getFullYear() + "-" +
    String(hoy.getMonth() + 1).padStart(2, "0") + "-" +
    String(hoy.getDate()).padStart(2, "0");
};

const horaCorta = (hora) => (hora || "").substring(0, 5);
const nombreRuta = (r) => (r ? r.ciudad_origen + " → " + r.ciudad_destino : "—");
const nombreConductor = (c) => (c ? c.nombres + " " + c.apellidos : "—");
const nombreVehiculo = (v) => (v ? v.placa + " (" + v.tipo_vehiculo + ")" : "—");