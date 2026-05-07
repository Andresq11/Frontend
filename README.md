# Frontend

Aplicacion web construida en React que consume los servicios de autenticacion y gestion de piezas. Es una SPA completamente desacoplada del backend. Corre en el puerto 5173.

## Tecnologias

- React 19
- Vite 8
- React Router DOM 7
- Axios

## Requisitos previos

- Node.js 18 o superior
- npm
- El auth-service corriendo en el puerto 8001
- El pieces-service corriendo en el puerto 8002

## Descripcion del servicio

El frontend es una SPA que se comunica con dos servicios backend independientes. Usa dos instancias de Axios separadas, una para el auth-service y otra para el pieces-service. La del pieces-service tiene un interceptor que agrega el token automaticamente en cada peticion.

Las rutas privadas estan protegidas con un componente ProtectedRoute que verifica si hay un token en el localStorage antes de mostrar el contenido. Si no hay token redirige al login automaticamente.

---

## Endpoints que consume

Del auth-service:
- POST http://127.0.0.1:8001/api/login
- POST http://127.0.0.1:8001/api/logout

Del pieces-service:
- GET http://127.0.0.1:8002/api/v1/projects
- GET http://127.0.0.1:8002/api/v1/projects/{id}/blocks
- GET http://127.0.0.1:8002/api/v1/blocks/{id}/pieces
- POST http://127.0.0.1:8002/api/v1/blocks/{id}/pieces
- GET http://127.0.0.1:8002/api/v1/pieces
- GET http://127.0.0.1:8002/api/v1/reports/pending-by-project
- GET http://127.0.0.1:8002/api/v1/reports/totals-by-status

---

## Variables de entorno

No se requieren variables de entorno adicionales. Las URLs de los servicios estan configuradas directamente en src/services/api.js

AUTH_URL = http://127.0.0.1:8001/api
PIECES_URL = http://127.0.0.1:8002/api

---

## Pasos de ejecucion

Paso 1 - Clona el repositorio

git clone https://github.com/Andresq11/Frontend.git
cd frontend

Paso 2 - Instala las dependencias

npm install

Paso 3 - Levanta el servidor de desarrollo

npm run dev

La aplicacion queda corriendo en http://localhost:5173

---

## Paginas de la aplicacion

Login en la ruta / - formulario de inicio de sesion con validaciones en el navegador. Si las credenciales son correctas guarda el token en el localStorage y redirige al panel.

Panel en la ruta /panel - formulario para registrar piezas. Tiene carga dinamica de proyectos, bloques dependientes del proyecto seleccionado, y calcula la diferencia de peso en tiempo real mientras el usuario escribe.

Lista en la ruta /lista - tabla con todas las piezas registradas. Tiene filtros por proyecto y por estado que consultan directamente al backend.

Reportes en la ruta /reportes - resumen de fabricacion con total de piezas, fabricadas y pendientes. Muestra una tabla con el detalle por proyecto y una barra de progreso con el porcentaje de avance de cada uno.

---

## Decisiones tecnicas

Use Vite en lugar de Create React App porque es mas rapido para desarrollo local.

Use React Router DOM para manejar la navegacion entre paginas sin recargar, que es el comportamiento esperado en una SPA.

Use Axios con dos instancias separadas porque el auth-service y el pieces-service tienen comportamientos diferentes. La instancia del pieces-service tiene un interceptor que agrega el token automaticamente en cada peticion sin tener que escribirlo manualmente cada vez.

Las rutas privadas se protegen con un componente ProtectedRoute que verifica si hay un token en el localStorage. Si no hay token redirige al login sin importar a que ruta intente acceder el usuario.