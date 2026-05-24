# Fitova Backend

API REST del MVP Fitova (NestJS + PostgreSQL). Pensada para consumirse desde el frontend React Native/Expo descrito en la guía del proyecto.

## Requisitos

- Node.js >= 18
- PostgreSQL en ejecución
- Catálogo SQLite de alimentos (`npm run seed:foods`)

## Configuración

```bash
npm install
cp .env.example .env
# Editar .env con credenciales de PostgreSQL
npm run seed:foods
npm run start:dev
```

El servidor escucha en **http://localhost:3000** por defecto (`PORT` en `.env`).

Para el frontend Expo, usar:

```env
EXPO_PUBLIC_API_URL=http://localhost:3000
```

En dispositivo físico, reemplazar `localhost` por la IP LAN de tu máquina.

## Endpoints principales

### Auth (`/auth`)

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/auth/register` | No | Registro por correo |
| POST | `/auth/login` | No | Login → `{ token, userId, role, sessionId }` |
| POST | `/auth/logout` | Bearer | Cerrar sesión |
| POST | `/auth/forgot-password` | No | Solicitar recuperación |
| POST | `/auth/reset-password` | No | Confirmar nueva contraseña |
| GET | `/auth/google` | No | Redirect web a Google OAuth |
| GET | `/auth/google/url` | No | URL OAuth para móvil → `{ url }` |
| POST | `/auth/google` | No | Login móvil → body `{ token: idToken }` |
| POST | `/auth/google/callback` | No | Alias del login móvil Google |
| GET | `/auth/meta` | No | Redirect web a Meta OAuth |
| GET | `/auth/meta/url` | No | URL OAuth para móvil → `{ url }` |
| POST | `/auth/meta` | No | Login móvil → body `{ token: accessToken }` |
| POST | `/auth/meta/callback` | No | Alias del login móvil Meta |

### Ejercicios (`/exercises`) — requiere JWT

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/exercises` | Listar (orden descendente). Query: `startDate`, `endDate` |
| GET | `/exercises/:id` | Detalle para edición |
| POST | `/exercises` | Crear |
| PUT | `/exercises/:id` | Actualizar |
| DELETE | `/exercises/:id` | Eliminar |

### Alimentos (`/foods`)

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| GET | `/foods/catalog` | No | Catálogo completo para sincronizar SQLite local |
| GET | `/foods/search?q=` | No | Búsqueda en catálogo → `{ results: [{ id, name, calories, servingSize }] }` |
| GET | `/foods` | Bearer | Diario del usuario. Query: `startDate`, `endDate` |
| GET | `/foods/:id` | Bearer | Detalle para edición |
| POST | `/foods` | Bearer | Registrar entrada |
| PUT | `/foods/:id` | Bearer | Actualizar |
| DELETE | `/foods/:id` | Bearer | Eliminar |

### Progreso (`/progress`) — requiere JWT

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/progress/dashboard` | Métricas del día y resumen |
| GET | `/progress/history` | Historial filtrado. Query: `startDate`, `endDate` |

**Respuesta `/progress/dashboard` (compatible con frontend):**

```json
{
  "todayCalories": 0,
  "todayProtein": 0,
  "todayCarbs": 0,
  "todayFat": 0,
  "totalSessions": 0,
  "totalExercises": 0,
  "totalFoodEntries": 0,
  "recentExercises": [],
  "recentFoods": [],
  "metrics": { "totalExercises": 0, "totalFoodEntries": 0, "totalCalories": 0 },
  "calories": { "totalCalories": 0, "protein": 0, "carbs": 0, "fat": 0 }
}
```

**Respuesta `/progress/history`:**

```json
{
  "exercises": [],
  "foods": [],
  "metrics": { "exerciseCount": 0, "foodCount": 0, "totalSessions": 0 }
}
```

## Errores

Todas las respuestas de error siguen el formato:

```json
{
  "statusCode": 400,
  "message": ["Texto del error"],
  "timestamp": "...",
  "path": "/ruta"
}
```

El frontend debe leer `message[0]` para mostrar el primer error.

## CORS

Orígenes permitidos configurables en `CORS_ORIGINS` (separados por coma). Por defecto incluye los puertos de Expo Web y desarrollo local.

## Scripts

```bash
npm run start:dev    # Desarrollo con hot-reload
npm run build        # Compilar
npm run seed:foods   # Poblar catálogo SQLite
npm run test         # Tests unitarios
```

## Integración con el frontend

1. Configurar `EXPO_PUBLIC_API_URL=http://localhost:3000`
2. OAuth móvil: obtener URL con `GET /auth/google/url`, abrir en navegador, luego `POST /auth/google` con el token
3. Catálogo offline: sincronizar con `GET /foods/catalog` al iniciar la app
4. Adjuntar JWT en header: `Authorization: Bearer <token>`
5. El interceptor del frontend debe manejar `401` limpiando la sesión

## Licencia

UNLICENSED — Proyecto académico ITM.
