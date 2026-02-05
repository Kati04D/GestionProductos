# 🧪 GUÍA COMPLETA DE PRUEBAS Y MONITOREO

## 📋 Contenido

1. [Pruebas Unitarias del Frontend](#1-pruebas-unitarias-del-frontend)
2. [Pruebas del Backend](#2-pruebas-del-backend)
3. [Pruebas de Carga](#3-pruebas-de-carga-con-k6)
4. [Dashboard de Monitoreo](#4-dashboard-de-monitoreo)
5. [Health Check](#5-health-check)

---

## 1. Pruebas Unitarias del Frontend

### Requisitos Previos

```bash
cd frontend-bootstrap
npm install jest --save-dev
```

### Ejecutar Pruebas

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm run test:watch

# Ver cobertura
npm test -- --coverage
```

### Qué se Prueba

✅ **Servicios API:**
- Conexión a endpoints: GET, POST, PUT, DELETE
- Manejo de errores HTTP (404, 500)
- Manejo de errores de red

✅ **Validaciones:**
- Nombre (mínimo 3 caracteres)
- Precio (número positivo)
- Stock (entero no negativo)
- Categoría (puede estar vacía)

✅ **Transformaciones:**
- Formateo de precios a 2 decimales
- Construcción de objetos producto
- Limpieza de espacios en blanco

✅ **UI:**
- Estado del stock (Agotado, Stock Bajo, Disponible)
- Filtrado y búsqueda de productos

### Resultado Esperado

```
PASS  __tests__/app.test.js
  Servicio API - Funciones de Conexión
    ✓ loadProductos debe hacer GET a /productos (5ms)
    ✓ crearProducto debe hacer POST a /productos (3ms)
    ✓ actualizarProducto debe hacer PUT a /productos/:id (2ms)
    ✓ eliminarProducto debe hacer DELETE a /productos/:id (2ms)
    ✓ debe manejar errores de conexión (2ms)
    ✓ debe manejar errores HTTP 404 (1ms)
    ✓ debe manejar errores HTTP 500 (1ms)

Test Suites: 1 passed, 1 total
Tests:       21 passed, 21 total
```

---

## 2. Pruebas del Backend

### Requisitos Previos

Las dependencias ya están en `package.json`:
```bash
npm install
```

### Ejecutar Pruebas

```bash
cd Backend

# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm run test:watch

# Ver cobertura de código
npm test -- --coverage
```

### Qué se Prueba

✅ **Endpoints CRUD:**
- POST /api/productos - Crear producto
- GET /api/productos - Listar productos
- GET /api/productos/:id - Obtener por ID
- PUT /api/productos/:id - Actualizar
- DELETE /api/productos/:id - Eliminar

✅ **Validaciones:**
- Nombre requerido y no vacío
- Precio debe ser numérico
- Stock debe ser entero

✅ **Health Check:**
- Status debe ser "UP"
- Database conectada
- Métricas disponibles

### Estructura de Pruebas

```
__tests__/
├── health.test.js      # Pruebas de health check y métricas
└── productos.test.js   # Pruebas CRUD de productos
```

---

## 3. Pruebas de Carga con k6

### Instalación de k6

**Windows:**
```bash
choco install k6
# O descargar desde: https://github.com/grafana/k6/releases
```

**Linux/Mac:**
```bash
# macOS
brew install k6

# Linux (Ubuntu)
sudo apt-get install k6
```

### Ejecutar Pruebas de Carga

```bash
cd Backend/tests-carga

# Prueba de Carga Básica (30 segundos, hasta 10 usuarios)
k6 run load-test.js

# Prueba de Estrés (14 minutos, hasta 100 usuarios)
k6 run stress-test.js

# Generar reporte JSON
k6 run --out json=resultado.json load-test.js
```

### Configuración de load-test.js

```javascript
export let options = {
  vus: 10,           // 10 usuarios virtuales
  duration: '30s',   // 30 segundos
  
  stages: [
    { duration: '5s', target: 5 },   // Subir a 5 usuarios
    { duration: '10s', target: 10 }, // Subir a 10 usuarios
    { duration: '10s', target: 10 }, // Mantener 10 usuarios
    { duration: '5s', target: 0 },   // Bajar a 0
  ],

  thresholds: {
    'http_req_duration': ['p(95)<500'],  // 95% < 500ms
    'http_req_failed': ['rate<0.1'],     // < 10% errores
  },
};
```

### Qué se Prueba

✅ **Operaciones CRUD:**
- Crear múltiples productos
- Listar productos
- Actualizar productos
- Eliminar productos

✅ **Métricas:**
- Tiempo de respuesta promedio
- P95 y P99 de latencia
- Tasa de errores
- Throughput (requests por segundo)

✅ **Health Check:**
- Disponibilidad del servidor
- Estado de la BD bajo carga

### Interpretar Resultados

```
✗ http_req_duration..............: avg=250ms, p(95)=450ms, p(99)=800ms
✓ http_req_failed................: 0.5%
✓ requests........................: 450
✓ connections......................: 10

Análisis:
- ✓ Promedio de 250ms es bueno
- ✓ 95% bajo 500ms ✓
- ✓ Solo 0.5% de errores ✓
```

---

## 4. Dashboard de Monitoreo

### Acceder al Dashboard

1. Asegúrate que el backend esté corriendo
2. Abre en tu navegador:
   ```
   http://localhost:8000/dashboard.html
   ```

### Características

📊 **Métricas en Tiempo Real:**
- Estado del servidor (ACTIVO/DESCONECTADO)
- Base de datos (CONECTADA)
- Tiempo de respuesta promedio
- Total de requests
- Total de errores
- Tasa de errores
- Uso de memoria
- Tiempo de operación

📈 **Log de Requests:**
- Últimas 20 requests
- Método HTTP (GET, POST, PUT, DELETE)
- Ruta accedida
- Status code
- Duración en ms
- Timestamp

🔄 **Actualización Automática:**
- Cada 5 segundos
- Botón manual "Actualizar Ahora"

### Colores por Estado

| Método | Color |
|--------|-------|
| GET    | Azul  |
| POST   | Morado|
| PUT    | Naranja|
| DELETE | Rosa  |

| Status | Color |
|--------|-------|
| 2xx    | Verde |
| 4xx    | Amarillo|
| 5xx    | Rojo  |

---

## 5. Health Check

### Endpoints Disponibles

#### `/health` - Health Check Completo

```bash
curl http://localhost:3000/health
```

**Respuesta:**
```json
{
  "status": "UP",
  "timestamp": "2026-02-05T10:30:45.123Z",
  "uptime": 3600,
  "database": "CONECTADA",
  "requestsCount": 150,
  "erroresCount": 2,
  "tasaErrores": "1.33%",
  "tiempoRespuestaPromedio": "245ms",
  "memoria": {
    "usada": "45MB",
    "total": "512MB"
  }
}
```

#### `/metrics` - Métricas Detalladas

```bash
curl http://localhost:3000/metrics
```

**Respuesta:**
```json
{
  "metricas": {
    "requestCount": 150,
    "errorCount": 2,
    "tasaErrores": "1.33%",
    "tiempoRespuestaPromedio": "245ms",
    "tiempoRespuestaMax": "890ms",
    "tiempoRespuestaMin": "45ms",
    "tiempoTotalServidor": "3600s"
  },
  "ultimasRequests": [
    {
      "metodo": "GET",
      "ruta": "/api/productos",
      "status": 200,
      "duracion": 125,
      "timestamp": "2026-02-05T10:30:45.123Z"
    },
    ...
  ]
}
```

---

## 🚀 Workflow Completo de Pruebas

### 1. Ejecutar Pruebas Unitarias (10 minutos)

```bash
# Frontend
cd frontend-bootstrap
npm install
npm test -- --coverage

# Backend
cd ../Backend
npm install
npm test -- --coverage
```

### 2. Verificar Health Check

```bash
# En el navegador
http://localhost:3000/health
```

### 3. Ejecutar Pruebas de Carga (30 minutos)

```bash
cd Backend/tests-carga

# Prueba básica
k6 run load-test.js

# Prueba de estrés
k6 run stress-test.js
```

### 4. Monitorear Dashboard

```bash
# Abrir en navegador
http://localhost:8000/dashboard.html

# Ir a la aplicación principal
http://localhost:8000
```

---

## 📊 Interpretación de Resultados

### Pruebas Exitosas

✅ **Coverage > 80%** en código crítico
✅ **P95 latency < 500ms**
✅ **Error rate < 5%**
✅ **DB conectada siempre**

### Alertas

⚠️ **P95 > 500ms** - Necesita optimización
⚠️ **Error rate > 10%** - Hay problemas
⚠️ **Memory > 90%** - Posible leak

---

## 🛠️ Troubleshooting

### "k6: command not found"

```bash
# Windows - instalar con Chocolatey
choco install k6

# Linux - compilar desde source
git clone https://github.com/grafana/k6.git
cd k6
go build ./cmd/k6
```

### "Jest not found"

```bash
cd frontend-bootstrap
npm install --save-dev jest
npm test
```

### "ECONNREFUSED" en pruebas

- Verifica que backend esté corriendo en puerto 3000
- Verifica que frontend esté en puerto 8000

---

## 📝 Archivos de Pruebas

```
Backend/
├── __tests__/
│   ├── health.test.js       # Health check tests
│   └── productos.test.js    # CRUD tests
├── tests-carga/
│   ├── load-test.js         # Prueba básica de carga
│   └── stress-test.js       # Prueba de estrés avanzada
└── package.json

frontend-bootstrap/
├── __tests__/
│   └── app.test.js          # Tests unitarios del frontend
├── dashboard.html           # Dashboard de monitoreo
├── jest.config.js           # Configuración de Jest
└── package.json
```

---

## 📚 Referencias Documentación

- [Jest Documentation](https://jestjs.io/)
- [k6 Documentation](https://k6.io/docs/)
- [SuperTest Documentation](https://github.com/visionmedia/supertest)

---

**¡Ahora tienes un sistema completo de pruebas y monitoreo!** 🎉
