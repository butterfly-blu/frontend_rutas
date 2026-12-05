# Frontend - Sistema Web de Control de Rutas y Transporte de Carga

Interfaz web de **LogiTrans Express**, desarrollada con **HTML5, CSS3 y JavaScript Vanilla (ES6+)** sin frameworks externos. Consume de forma independiente los cinco microservicios REST del sistema mediante la API `fetch`.

## Arquitectura y Conexión con Microservicios

Cada módulo de la interfaz se comunica directamente con su microservicio y envía el token de sesión en la cabecera `Authorization: Bearer <token>`:

| Módulo en Interfaz | Microservicio Destino | URL Base | Archivo JS |
| :--- | :--- | :--- | :--- |
| Inicio y Cierre de Sesión | `ms-auth` | `http://127.0.0.1:8081` | `js/app.js`, `js/sesion.js` |
| Gestión de Conductores | `ms-conductores` | `http://127.0.0.1:8082` | `js/conductores.js` |
| Gestión de Vehículos | `ms-vehiculos` | `http://127.0.0.1:8083` | `js/vehiculos.js` |
| Gestión de Rutas | `ms-rutas` | `http://127.0.0.1:8084` | `js/rutas.js` |
| Programación de Viajes | `ms-rutas` | `http://127.0.0.1:8084` | `js/programacion.js` |
| Seguimiento de Viajes | `ms-viajes` | `http://127.0.0.1:8085` | `js/viajes.js` |

## Estructura del Proyecto

```text
frontend_rutas/
├── index.html                  # Pantalla de inicio de sesión
├── inicio.html                 # Panel principal con el menú de módulos
├── conductores.html            # Gestión de conductores
├── vehiculos.html              # Gestión de vehículos
├── rutas.html                  # Gestión de rutas
├── programacion.html           # Programación de viajes
├── viajes.html                 # Seguimiento de viajes
├── css/
│   ├── styles.css              # Estilos del login
│   ├── inicio.css              # Barra superior, menú y mensajes
│   ├── conductores.css         # Tablas, filtros, modales y formularios
│   ├── vehiculos.css           # Insignia del estado mantenimiento
│   └── modulos.css             # Insignias de estados de viaje e historial
├── js/
│   ├── services/
│   │   ├── auth_services.js            # Login, logout y validación de sesión
│   │   ├── api.js                      # Helper apiRequest() con el token
│   │   ├── conductores_services.js     # Peticiones a ms-conductores
│   │   ├── vehiculos_services.js       # Peticiones a ms-vehiculos
│   │   ├── rutas_services.js           # Peticiones a ms-rutas (rutas)
│   │   ├── programaciones_services.js  # Peticiones a ms-rutas (programación)
│   │   └── viajes_services.js          # Peticiones a ms-viajes
│   ├── components/
│   │   ├── comunes.js                  # Celdas, insignias, botones y selects
│   │   ├── conductores_components.js   # Filas de la tabla de conductores
│   │   ├── vehiculos_components.js     # Filas de la tabla de vehículos
│   │   ├── rutas_components.js         # Filas de la tabla de rutas
│   │   ├── programaciones_components.js# Filas de la tabla de programación
│   │   └── viajes_components.js        # Filas de viajes e historial
│   ├── app.js                  # Lógica del login
│   ├── inicio.js               # Lógica del panel principal
│   ├── sesion.js               # Validación de sesión, logout y mensajes
│   ├── conductores.js          # CRUD, búsqueda y cambio de estado de conductores
│   ├── vehiculos.js            # CRUD, búsqueda y cambio de estado de vehículos
│   ├── rutas.js                # Registro, edición y búsqueda de rutas
│   ├── programacion.js         # Programar, editar y cancelar viajes
│   └── viajes.js               # Iniciar, novedades, finalizar e historial
└── README.md
```

## Ejecución

1. Clonar el repositorio dentro de `htdocs` de XAMPP y encender **Apache**.
2. Levantar los cinco microservicios del backend (ver el README del repositorio `parcial_final`).
3. Abrir `http://localhost/frontend-logistica/index.html` e ingresar con `admin` / `admin123`.
