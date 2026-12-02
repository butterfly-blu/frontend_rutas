const token = localStorage.getItem("token");

const irAlLogin = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
  window.location.href = "index.html";
};

if (!token) {
  irAlLogin();
}

validarSesionService(token, {
  success: (data) => {
    document.getElementById("nombre-usuario").textContent = data.usuario.nombre;
    document.getElementById("rol-usuario").textContent = data.usuario.rol;
  },
  error: () => irAlLogin(),
});

document.getElementById("logout-btn").addEventListener("click", () => {
  logoutService(token, { success: irAlLogin, error: irAlLogin });
});

// Mensajes de éxito / error (se ocultan solos)
const msg = (texto, tipo = "exito") => {
  const content = document.getElementById("msg-content");
  content.getElementsByTagName("p")[0].textContent = texto;
  content.className = "msg " + tipo;
  setTimeout(() => content.classList.add("hidden"), 3000);
};