# Instrucciones de Despliegue en Vercel

## 📋 Requisitos Previos

1. Cuenta de Vercel (https://vercel.com)
2. Git y GitHub (para vincular el repositorio)
3. Node.js 18+ instalado

## 🚀 Opción 1: Despliegue con Backend Separado (Recomendado)

### Paso 1: Preparar la Base de Datos

Tu base de datos PostgreSQL debe ser accesible desde Vercel:
- Usar un servicio como Vercel PostgreSQL, Supabase, Railway, o una BD de producción existente
- Obtener las credenciales de conexión

### Paso 2: Desplegar el Frontend

```bash
# 1. Navega a la carpeta del frontend
cd frontend-bootstrap

# 2. Instala Vercel CLI (si no lo tienes)
npm install -g vercel

# 3. Despliega en Vercel
vercel

# Sigue los prompts:
# - Selecciona "Y" para crear un nuevo proyecto
# - Nombre del proyecto: ej. "producto-app-frontend"
```

### Paso 3: Desplegar el Backend

```bash
# 1. Navega a la carpeta del backend
cd Backend

# 2. Despliega en Vercel
vercel

# 3. Sigue los prompts:
# - Selecciona "Y" para crear un nuevo proyecto
# - Nombre: ej. "producto-app-backend"

# 4. Configura las variables de entorno en Vercel:
vercel env add DB_HOST
vercel env add DB_PORT
vercel env add DB_NAME
vercel env add DB_USER
vercel env add DB_PASSWORD
vercel env add NODE_ENV
```

### Paso 4: Actualizar URLs en el Frontend

Una vez que el backend esté desplegado en Vercel, el frontend detectará automáticamente la URL correcta.

Si necesitas una URL específica, puedes actualizar en `frontend-bootstrap/js/app.js`:

```javascript
// Para forzar una URL específica:
const API_URL = 'https://tu-backend-en-vercel.vercel.app/api';
```

## 🚀 Opción 2: Despliegue Monorepo (Frontend + Backend juntos)

Si prefieres desplegar ambos desde el mismo repositorio:

### Estructura esperada:
```
proyecto/
├── Backend/
│   ├── src/
│   └── vercel.json
├── frontend-bootstrap/
│   ├── js/
│   └── vercel.json
└── vercel.json (raíz del monorepo)
```

### Archivo vercel.json (raíz):
```json
{
  "version": 2,
  "projects": [
    {
      "name": "backend",
      "path": "Backend"
    },
    {
      "name": "frontend",
      "path": "frontend-bootstrap"
    }
  ]
}
```

## 📝 Variables de Entorno en Vercel

### Para el Backend:
```
DB_HOST=tu-host-postgres
DB_PORT=5432
DB_NAME=nombre-base-datos
DB_USER=usuario-db
DB_PASSWORD=contraseña-db
NODE_ENV=production
```

### Dashboard de Vercel:
1. Accede a tu proyecto en https://vercel.com/dashboard
2. Ve a Settings → Environment Variables
3. Agrega tus variables

## ✅ Verificación Después del Despliegue

1. **Health Check**: 
   ```
   GET https://tu-backend-en-vercel.vercel.app/health
   ```

2. **Métricas**:
   ```
   GET https://tu-backend-en-vercel.vercel.app/metrics
   ```

3. **API de Productos**:
   ```
   GET https://tu-backend-en-vercel.vercel.app/api/productos
   ```

4. **Frontend**:
   - Abre https://tu-frontend-en-vercel.vercel.app
   - Prueba crear, editar y eliminar productos

## 🔧 Solución de Problemas

### Error: "Cannot find module"
```bash
# En el Backend, asegúrate de tener todas las dependencias
npm install
```

### Error: "Database connection failed"
- Verifica que las credenciales DB sean correctas
- Asegúrate que la BD es accesible desde Vercel (no localhost)
- Comprueba que el firewall permite conexiones de Vercel

### Error: "CORS error"
- El backend tiene CORS habilitado para todos los orígenes (*)
- Si necesitas restricción: actualiza en `Backend/src/app.js`

### Frontend no encuentra la API
- El código detecta automáticamente si está en Vercel
- Si no funciona, abre la consola (F12) y verifica la URL en Network

## 📊 Monitoreo Después del Despliegue

Vercel proporciona:
- **Analytics**: Ver requests, errores, performance
- **Deployments**: Historial de despliegues
- **Logs**: Ver logs del servidor

## 🔄 Actualizar Despliegues

Después de cambios locales:

```bash
# Frontend
cd frontend-bootstrap
vercel --prod

# Backend
cd Backend
vercel --prod
```

O simplemente haz push a tu rama main en GitHub y Vercel desplegará automáticamente (si lo configuraste).

## 📚 Recursos Útiles

- [Docs Vercel Node.js](https://vercel.com/docs/functions/nodejs)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)

---

¡Tu aplicación está lista para producción en Vercel! 🎉
