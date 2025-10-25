# SchoolAPIJWT

API REST para la gestión de estudiantes en una escuela, implementada con Node.js y Express. Incluye autenticación JWT para rutas protegidas.

## Características
- CRUD de estudiantes
- Autenticación de estudiantes con JWT
- Rutas protegidas
- Manejo de errores

## Instalación
1. Clona el repositorio
2. Instala dependencias:
   ```
   npm install
   ```
3. Crea un archivo `.env` con las variables necesarias (por ejemplo, `PORT` y `SECRET_KEY`)
4. Inicia el servidor:
   ```
   node app.js
   ```

## Endpoints principales
- `POST /auth/login` — Login y obtención de token JWT
- `GET /protected` — Ruta protegida (requiere token)
- `GET /api/v1/` — Listado de estudiantes
- `POST /api/v1/student` — Agregar estudiante
- `PUT /api/v1/student/:id` — Actualizar estudiante
- `DELETE /api/v1/student/:id` — Eliminar estudiante