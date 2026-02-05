# 🧪 GUÍA PARA EJECUTAR TODAS LAS PRUEBAS

Este documento provides step-by-step instructions para ejecutar todas las pruebas del proyecto.

---

## 📋 Requisitos Previos

✅ Node.js instalado (v16 o superior)  
✅ PostgreSQL corriendo  
✅ k6 instalado globalmente (`npm install -g k6`)  
✅ Archivo `.env.test` configurado en Backend (si aplica)  

---

## 🚀 PRUEBAS UNITARIAS BACKEND

### 1. Configuración Inicial

```powershell
cd "c:\Users\Gallegos\6 Ciclo\Examen\Backend"
npm install
```

### 2. Ejecutar Todas las Pruebas

```powershell
npm test
```

**Resultado Esperado:**
```
PASS  __tests__/health.test.js (3/3 tests)
PASS  __tests__/productos.test.js (8/8 tests)
Test Suites: 2 passed, 2 total
Tests: 11 passed, 11 total
```

### 3. Ver Cobertura de Código

```powershell
npm test -- --coverage
```

### 4. Modo Watch (Ejecutar tests automáticamente)

```powershell
npm test -- --watch
```

---

## 🎨 PRUEBAS UNITARIAS FRONTEND

### 1. Configuración Inicial

```powershell
cd "c:\Users\Gallegos\6 Ciclo\Examen\frontend-bootstrap"
npm install
npm install --save-dev jest-environment-jsdom
```

### 2. Ejecutar Todas las Pruebas

```powershell
npm test
```

**Resultado Esperado:**
```
PASS  __tests__/app.test.js
  Servicio API - Funciones de Conexión (7/7)
  Validaciones de Datos (4/4)
  Transformación de Datos (2/2)
  Manejo de UI (2/2)

Test Suites: 1 passed, 1 total
Tests: 15 passed, 15 total
```

### 3. Ver Cobertura (con reporte HTML)

```powershell
npm test -- --coverage
```

### 4. Modo Watch

```powershell
npm test -- --watch
```

---

## 📊 PRUEBAS DE CARGA K6

### 1. Iniciar Servidor Backend

```powershell
cd "c:\Users\Gallegos\6 Ciclo\Examen\Backend"
npm run dev
```

**Esperado:** Servidor corriendo en http://localhost:3000

### 2. En otra terminal: Ejecutar Prueba de Carga (Normal)

```powershell
cd "c:\Users\Gallegos\6 Ciclo\Examen\Backend"
k6 run tests-carga/load-test.js
```

**Duración:** ~32 segundos  
**Usuarios:** 5-10 concurrentes  
**Iteraciones Esperadas:** ~60-70

### 3. Ejecutar Prueba de Stress (Opcional)

```powershell
cd "c:\Users\Gallegos\6 Ciclo\Examen\Backend"
k6 run tests-carga/stress-test.js
```

**Duración:** ~14 minutos  
**Usuarios:** Hasta 100 concurrentes  
**Nota:** Requiere más recursos

### 4. Ver Resultados en Tiempo Real

```powershell
k6 run tests-carga/load-test.js --out csv=results.csv
```

---

## 🔄 EJECUTAR TODO EN SECUENCIA

### Script Completo (PowerShell)

```powershell
# 1. Pruebas Backend
Write-Host "=== EJECUTANDO PRUEBAS BACKEND ===" -ForegroundColor Cyan
cd "C:\Users\Gallegos\6 Ciclo\Examen\Backend"
npm test

# Pausa
Read-Host "Presiona Enter para continuar..."

# 2. Pruebas Frontend  
Write-Host "`n=== EJECUTANDO PRUEBAS FRONTEND ===" -ForegroundColor Cyan
cd "C:\Users\Gallegos\6 Ciclo\Examen\frontend-bootstrap"
npm test

# Pausa
Read-Host "Presiona Enter para iniciar servidor para pruebas de carga..."

# 3. Iniciar servidor
Write-Host "`n=== INICIANDO SERVIDOR ===" -ForegroundColor Cyan
cd "C:\Users\Gallegos\6 Ciclo\Examen\Backend"
npm run dev &
$serverPID = $?

# Esperar a que servidor inicie
Start-Sleep -Seconds 3

# 4. Prueba de Carga
Write-Host "`n=== EJECUTANDO PRUEBA DE CARGA ===" -ForegroundColor Cyan
k6 run tests-carga/load-test.js

# Limpiar
Write-Host "`n=== COMPLETADO ===" -ForegroundColor Green
```

---

## 🏥 VERIFICAR SALUD DEL SISTEMA

### Verificar Health Check Manual

```powershell
# Con curl
curl http://localhost:3000/health

# Con PowerShell
Invoke-WebRequest -Uri "http://localhost:3000/health" -Method GET
```

**Respuesta Esperada:**
```json
{
  "status": "UP",
  "timestamp": "2025-02-05T21:00:00Z",
  "memoria": {
    "total": "15.94 GB",
    "utilizada": "2.34 GB",
    "libre": "13.60 GB",
    "porcentaje": "14.7%"
  }
}
```

### Ver Métricas

```powershell
curl http://localhost:3000/metrics
```

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### Problema: "EADDRINUSE" (Puerto 3000 en uso)

```powershell
# Matar procesos Node
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# O usar el puerto alternativo
set PORT=3001 && npm run dev
```

### Problema: "Jest not found"

```powershell
cd Backend
npm install

cd ../frontend-bootstrap
npm install
npm install --save-dev jest-environment-jsdom
```

### Problema: "k6 command not found"

```powershell
# Instalar k6 globalmente
npm install -g k6

# O usar con npx si está en node_modules
npx k6 run tests-carga/load-test.js
```

### Problema: Base de datos no conecta

```powershell
# Verificar conexión PostgreSQL
# Asegurarse de que PostgreSQL está corriendo

# Ver logs del servidor
npm run dev
```

---

## 📈 INTERPRETAR RESULTADOS K6

### Métricas Clave

- **http_req_duration**: Tiempo de respuesta de peticiones
- **http_req_failed**: Porcentaje de peticiones que fallaron
- **vus**: Virtual Users (usuarios virtuales activos)
- **iterations**: Número de ciclos completados

### Thresholds Configurados

```
P95 < 500ms  ✅ (95% de peticiones < 500ms)
P99 < 1000ms ✅ (99% de peticiones < 1000ms)
Errores < 10% ✅ (Menos del 10% de fallos)
```

---

## 📱 ACCEDER A LA APLICACIÓN

### Frontend

```
URL: http://localhost:8000
```

### Dashboard de Monitoreo

```
URL: http://localhost:8000/dashboard.html
```

---

## ✅ CHECKLIST PRE-PRODUCCIÓN

- [ ] Todas las pruebas backend pasan (11/11)
- [ ] Todas las pruebas frontend pasan (15/15)
- [ ] Prueba de carga completada exitosamente
- [ ] No hay errores en consola del servidor
- [ ] Métricas de salud están en verde
- [ ] Dashboard muestra datos en tiempo real
- [ ] Validaciones de datos funcionan correctamente
- [ ] Manejo de errores es robusto

---

## 📞 CONTACTO Y SOPORTE

Para problemas con las pruebas, revisar:
1. `RESUMEN_PRUEBAS_COMPLETO.md` - Resultados de ejecución
2. Logs del servidor (`npm run dev`)
3. Consola del navegador (Frontend)

---

**Última Actualización:** 5 de Febrero de 2025  
**Estado:** ✅ Todas las Pruebas Pasando
