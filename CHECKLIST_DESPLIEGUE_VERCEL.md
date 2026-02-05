# 📋 Checklist de Despliegue en Vercel

## Pre-Despliegue

### Preparación Local
- [ ] Instala Node.js 18+ (verifica: `node -v`)
- [ ] Instala Git (verifica: `git -v`)
- [ ] Crea cuenta en Vercel (https://vercel.com)
- [ ] Crea repositorio en GitHub (https://github.com)

### Backend - Verificaciones
- [ ] Pruebas locales pasan: `npm test` ✅ (11/11 tests)
- [ ] Servidor inicia sin errores: `npm run dev`
- [ ] Health check funciona: `http://localhost:3000/health`
- [ ] Archivo `.env.example` existe en Backend/
- [ ] Archivo `vercel.json` existe en Backend/
- [ ] Archivo `.vercelignore` existe en Backend/
- [ ] Archivo `.gitignore` existe en Backend/

### Frontend - Verificaciones
- [ ] Pruebas locales pasan: `npm test` ✅ (15/15 tests)
- [ ] Aplicación abre: `http://localhost:8000`
- [ ] CRUD completo funciona localmente
- [ ] Archivo `vercel.json` existe en frontend-bootstrap/
- [ ] js/app.js tiene detección automática de URL

### Base de Datos
- [ ] Elegiste proveedor DB (Vercel, Supabase, Railway, etc.)
- [ ] Creaste BD en producción
- [ ] Obtuviste credenciales de conexión:
  - [ ] DB_HOST
  - [ ] DB_PORT
  - [ ] DB_NAME
  - [ ] DB_USER
  - [ ] DB_PASSWORD

---

## Despliegue

### Git Setup
- [ ] `git init` en raíz del proyecto
- [ ] `git add .`
- [ ] `git commit -m "Configuración para Vercel"`
- [ ] `git branch -M main`
- [ ] `git remote add origin https://github.com/tu-usuario/tu-repo.git`
- [ ] `git push -u origin main`

### Vercel Setup
- [ ] `npm install -g vercel` (instala CLI)
- [ ] `vercel login` (autentica cuenta)

### Despliegue Backend
- [ ] `cd Backend`
- [ ] `vercel --prod`
- [ ] Selecciona opciones en prompts
- [ ] Agrega variables de entorno:
  - [ ] DB_HOST
  - [ ] DB_PORT
  - [ ] DB_NAME
  - [ ] DB_USER
  - [ ] DB_PASSWORD
  - [ ] NODE_ENV = production
- [ ] Espera a que termine despliegue
- [ ] Copia URL del backend (ej: https://backend-xxxxx.vercel.app)

### Despliegue Frontend
- [ ] `cd ../frontend-bootstrap`
- [ ] `vercel --prod`
- [ ] Selecciona opciones en prompts
- [ ] Espera a que termine despliegue
- [ ] Copia URL del frontend (ej: https://frontend-xxxxx.vercel.app)

---

## Post-Despliegue

### Verificación Backend
- [ ] Health check: `curl https://tu-backend.vercel.app/health`
- [ ] Respuesta incluye "status": "UP"
- [ ] API productos: `curl https://tu-backend.vercel.app/api/productos`
- [ ] Retorna array de productos (puede estar vacío)

### Verificación Frontend
- [ ] Abre https://tu-frontend.vercel.app en navegador
- [ ] Página carga correctamente
- [ ] Ver tabla vacía o con productos existentes
- [ ] Intenta crear un producto:
  - [ ] Completa formulario
  - [ ] Click en "Crear"
  - [ ] Aparece en la tabla
- [ ] Intenta editar un producto:
  - [ ] Click en icono editar
  - [ ] Modal abre
  - [ ] Cambios se guardan
- [ ] Intenta eliminar un producto:
  - [ ] Click en icono eliminar
  - [ ] Confirma eliminación
  - [ ] Desaparece de tabla

### Verificación integrada
- [ ] Busca en la tabla (funciona)
- [ ] Valida campos vacíos
- [ ] Valida precio negativo
- [ ] No hay errores en consola (F12)
- [ ] Las URLs en Network apuntan a tu backend

### Pruebas Adicionales
- [ ] Abre en móvil (responsive)
- [ ] Prueba con datos de verdad
- [ ] Verifica persistencia entre refreshes
- [ ] No there are CORS errors

---

## Logs y Debugging

### Ver Logs del Backend
En Vercel Dashboard:
1. Tu proyecto → Deployments
2. Click en último deployment
3. Logs → Runtime Logs
4. Busca "Conexión a la DB exitosa"

### Ver Logs del Frontend
En navegador (F12):
1. Console tab
2. Busca errores rojos
3. Network tab para ver requests

---

## Problemas Comunes y Soluciones

### ❌ Error: "Cannot find module"
**Solución:**
```bash
cd Backend
npm install
vercel --prod
```

### ❌ Error: "Database connection failed"
**Solución:**
1. Verifica credenciales en Vercel → Settings
2. Conecta a BD manualmente para probar:
   ```bash
   psql postgresql://user:pwd@host:port/dbname
   ```
3. Asegura que BD es accesible desde internet

### ❌ Error: "CORS error" en frontend
**Solución:**
En Backend/src/app.js:
```javascript
app.use(cors({
  origin: 'https://tu-frontend.vercel.app'
}));
```
Luego redeploy backend.

### ❌ Frontend no carga la API
**Solución:**
1. Abre F12 → Console
2. Busca el error exacto
3. Verifica que URL en app.js es correcta
4. El código detecta automático, asegura que esté bien

### ❌ Página muestra "Cannot GET"
**Solución:**
Verifica que frontend está en Vercel y no localhost.

---

## Despliegues Posteriores

### Actualizar Backend
```bash
cd Backend
# Haz tus cambios
git add .
git commit -m "Tu mensaje"
git push origin main
# Automático si lo configuraste, o:
vercel --prod
```

### Actualizar Frontend
```bash
cd frontend-bootstrap
# Haz tus cambios
git add .
git commit -m "Tu mensaje"
git push origin main
# Automático si lo configuraste, o:
vercel --prod
```

---

## 📊 Estado Final

✅ **Felicitaciones si completaste:**
- [ ] Backend desplegado y funcional
- [ ] Frontend desplegado y funcional
- [ ] BD conectada correctamente
- [ ] CRUD completo funcionando en producción
- [ ] Sin errores en logs
- [ ] URLs compartibles y funcionales

---

## 🎉 ¡Lo Hiciste!

Tu aplicación está en producción:
- **Frontend**: https://tu-frontend.vercel.app
- **Backend API**: https://tu-backend.vercel.app/api/productos
- **Health Check**: https://tu-backend.vercel.app/health

Guarda estas URLs y ¡comparte tu proyecto! 🚀

---

## 📞 Recursos

- Documentación Vercel: https://vercel.com/docs
- Status de Vercel: https://www.vercelstatus.com
- Soporte Vercel: https://vercel.com/support

---

**Última actualización:** 2026-02-05  
**Estado:** ✅ Listo para producción
