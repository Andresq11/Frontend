# Frontend

Aplicacion web construida en React que consume los servicios de autenticacion y gestion de piezas. Es una SPA completamente desacoplada del backend.

## Tecnologias

- React 19
- Vite 8
- React Router DOM 7
- Axios
- Recharts

## Requisitos previos

- Node.js 18 o superior
- npm
- El auth-service corriendo en el puerto 8001
- El pieces-service corriendo en el puerto 8002

## Instalacion

Clona el repositorio

git clone https://github.com/Andresq11/Frontend.git

Entra a la carpeta

cd frontend

Instala las dependencias

npm install

Levanta el servidor de desarrollo

npm run dev

La aplicacion queda corriendo en http://localhost:5173

## Paginas

La aplicacion tiene cuatro paginas.

La primera es el login en la ruta /, donde el usuario ingresa su correo y contrasena. Cuando las credenciales son correctas el token que devuelve el auth-service se guarda en el localStorage y el usuario es redirigido al panel principal.

La segunda es el panel en la ruta /panel, donde el usuario puede seleccionar un proyecto, luego un bloque que depende del proyecto seleccionado, y registrar una pieza con su peso teorico y peso real. La diferencia de peso se calcula automaticamente en el navegador. Si el usuario no tiene sesion activa y trata de entrar directamente, es redirigido al login.

La tercera es la lista en la ruta /lista, donde se muestran todas las piezas registradas con filtros por proyecto y estado.

La cuarta es el reporte en la ruta /reportes, donde se muestran las estadisticas de fabricacion con el total de piezas, cuantas estan fabricadas y cuantas pendientes, con una barra de progreso por proyecto.

## Estructura del proyecto

src/pages contiene las cuatro paginas: Login, Panel, Lista y Reportes.

src/components contiene el componente ProtectedRoute que protege las rutas que requieren autenticacion.

src/services contiene el archivo api.js donde estan configuradas las conexiones a los dos servicios backend.

## Variables de entorno

No se requieren variables de entorno adicionales. Las URLs de los servicios estan configuradas directamente en src/services/api.js

AUTH_URL = http://127.0.0.1:8001/api
PIECES_URL = http://127.0.0.1:8002/api

## Decisiones tecnicas

Se uso Vite en lugar de Create React App porque es mas rapido para desarrollo local.

Se uso React Router DOM para manejar la navegacion entre paginas sin recargar, que es el comportamiento esperado en una SPA.

Se uso Axios para las peticiones HTTP porque permite agregar el token de autorizacion automaticamente en cada peticion al pieces-service sin tener que escribirlo manualmente cada vez.

Las rutas privadas se protegen con un componente ProtectedRoute que verifica si hay un token en el localStorage antes de mostrar el contenido.