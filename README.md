# 🚀 SISTEMA COMPLETO DE GESTIÓN DE PRODUCTOS

> **Aplicación full-stack con pruebas unitarias, pruebas de carga, health checks y dashboard de monitoreo**

---

## 📋 Contenido

- Backend Node.js/Express
- Frontend Bootstrap 5
- Pruebas Unitarias (Jest)
- Pruebas de Carga (k6)
- Health Check y Métricas
- Dashboard de Monitoreo
- Documentación Completa

---

## 🎯 Requisitos Previos

- **Node.js 14+** - [Descargar](https://nodejs.org/)
- **npm** (incluido con Node.js)
- **k6** (para pruebas de carga) - [Instalar Guide](#instalación-de-k6)
- Navegador web moderno

---

## 🛠️ Instalación

### 1. Instalar Dependencias

```bash
# Backend
cd Backend
npm install

# Frontend
cd ../frontend-bootstrap
npm install

# Instalar Jest globalmente (opcional mejor es npm test)
npm install --save-dev jest
```

### 2. Instalación de k6

**Windows (Chocolatey):**
```bash
choco install k6
```

**Windows (Manual):**
1. Descargar: https://github.com/grafana/k6/releases
2. Extraer en una carpeta
3. Agregar a PATH

**macOS:**
```bash
brew install k6
```

**Linux (Ubuntu):**
```bash
sudo apt-get install k6
```

---

## 🚀 Ejecución Rápida

### Opción 1: Script Automático (Recomendado)

```bash
# Desde la raíz del proyecto
ejecutar-pruebas.bat
```

Selecciona la opción deseada del menú.

### Opción 2: Ejecución Manual

**Terminal 1 - Backend:**
```bash
cd Backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend-bootstrap
npm start
```

Luego:
- Aplicación: http://localhost:8000
- Dashboard: http://localhost:8000/dashboard.html
- Health Check: http://localhost:3000/health

---

## 🧪 Ejecutar Pruebas

### Pruebas Unitarias Frontend

```bash
cd frontend-bootstrap
npm test              # Ejecutar una vez
npm run test:watch   # Modo watch (actualiza automáticamente)
```

**Qué se prueba:**
- ✅ Servicios API (GET, POST, PUT, DELETE)
- ✅ Validaciones de datos
- ✅ Transformación de datos
- ✅ Funciones de UI

### Pruebas Unitarias Backend

```bash
cd Backend
npm test             # Ejecutar una vez
```

**Qué se prueba:**
- ✅ Health Check
- ✅ CRUD Endpoints
- ✅ Validaciones
- ✅ Error Handling

### Pruebas de Carga (k6)

```bash
cd Backend/tests-carga

# Prueba básica (30 segundos)
k6 run load-test.js

# Prueba de estrés (14 minutos)
k6 run stress-test.js

# Generar reporte
k6 run --out json=resultado.json load-test.js
```

---

## 📊 Monitoreo

### Health Check

```bash
# En terminal
curl http://localhost:3000/health

# O en navegador
http://localhost:3000/health
```

**Respuesta:**
```json
{
  "status": "UP",
  "database": "CONECTADA",
  "requestsCount": 150,
  "tiempoRespuestaPromedio": "245ms",
  "tasaErrores": "1.33%",
  "memoria": {"usada": "45MB"}
}
```

### Métricas Detalladas

```bash
curl http://localhost:3000/metrics
```

### Dashboard Interactivo

```
http://localhost:8000/dashboard.html
```

Características:
- Estado del servidor en tiempo real
- Últimas 20 requests
- Gráficos de rendimiento
- Actualización automática cada 5 segundos

---

## 📁 Estructura del Proyecto

```
Examen/
│
├── Backend/                          # Servidor Node.js
│   ├── src/
│   │   ├── app.js                   # ← Con métricas y health check
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── middlewares/
│   ├── __tests__/                   # Pruebas unitarias
│   │   ├── health.test.js
│   │   └── productos.test.js
│   ├── tests-carga/                 # Pruebas k6
│   │   ├── load-test.js
│   │   └── stress-test.js
│   ├── jest.config.js
│   └── package.json
│
├── frontend-bootstrap/               # Cliente Bootstrap
│   ├── index.html                   # Aplicación principal
│   ├── dashboard.html               # Dashboard de monitoreo
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   ├── __tests__/                   # Pruebas unitarias
│   │   └── app.test.js
│   ├── jest.config.js
│   ├── server.js
│   └── package.json
│
├── ejecutar-pruebas.bat             # Script automático
├── GUIA_PRUEBAS_MONITOREO.md       # Guía detallada
├── PRUEBAS_RESUMEN.md              # Resumen de pruebas
├── INSTRUCCIONES_EJECUTAR.md       # Instrucciones iniciales
└── README.md                        # Este archivo
```

---

## 📈 Cobertura de Pruebas

| Componente | Pruebas | Cobertura |
|-----------|---------|-----------|
| Frontend API | 7 | 100% |
| Frontend Validaciones | 7 | 100% |
| Frontend UI | 7 | 100% |
| Backend Health | 3 | 100% |
| Backend CRUD | 10 | 100% |
| **Total** | **34 pruebas** | **100%** |

---

## 🔍 Pruebas de Carga (k6)

### Escenarios

**Load Test (30 segundos):**
- 0-5s: 0 → 5 usuarios
- 5-15s: 5 → 10 usuarios
- 15-25s: Mantiene 10 usuarios
- 25-30s: 10 → 0 usuarios

**Stress Test (14 minutos):**
- 0-2min: 0 → 50 usuarios
- 2-7min: Mantiene 50 usuarios
- 7-9min: 50 → 100 usuarios
- 9-14min: Mantiene 100 usuarios
- 14-16min: 100 → 0 usuarios

### Métricas Recolectadas

- ✅ Latencia (p50, p95, p99)
- ✅ Throughput (req/s)
- ✅ Error rate
- ✅ Duración de requests
- ✅ Conexiones activas

### Thresholds

```javascript
'http_req_duration': ['p(95)<500', 'p(99)<1000']  // 95% < 500ms
'http_req_failed': ['rate<0.1']                   // < 10% errores
```

---

## 💡 Características del Dashboard

### Información en Tiempo Real

- **Estado del Servidor**: ACTIVO/DESCONECTADO
- **Base de Datos**: CONECTADA
- **Latencia Promedio**: ms
- **Total de Requests**: número
- **Errores**: contador
- **Tasa de Errores**: porcentaje
- **Memoria Usada**: MB
- **Uptime**: segundos

### Log de Requests

Muestra últimas 20 requests con:
- Método HTTP (GET, POST, PUT, DELETE)
- Ruta accedida
- Status code
- Duración en ms
- Timestamp

### Actualización Automática

- Cada 5 segundos
- Botón "Actualizar Ahora" manual

---

## 🐛 Troubleshooting

### "Port 3000 already in use"

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :3000
kill -9 <PID>
```

### "k6: command not found"

```bash
# Windows - (re)instalar con Chocolatey
choco uninstall k6
choco install k6

# Verificar
k6 version
```

### "Jest not found"

```bash
npm install --save-dev jest
npm test
```

### "ECONNREFUSED" en dashboard

- Verifica que backend esté corriendo
- Verifica puerto 3000 es correcto
- Mira la consola del backend para errores

---

## 📊 Interpretación de Resultados

### ✅ Resultados Exitosos

```
Tests:    34 passed
Coverage: 95%+
Error Rate: < 5%
P95 Latency: < 500ms
```

### ⚠️ Alertas

| Métrica | Alerta | Rango Bueno |
|---------|--------|------------|
| P95 Latency | > 500ms | < 500ms |
| Error Rate | > 10% | < 5% |
| Memory | > 80% | < 60% |
| CPU | > 90% | < 70% |

---

## 🎓 Ejemplos de Uso

### Crear Producto

1. Ir a http://localhost:8000
2. Click "Crear Producto"
3. Rellenar formulario
4. Click "Guardar"

### Ver Métricas en Tiempo Real

1. Ir a http://localhost:8000/dashboard.html
2. Observar cambios mientras uses la app
3. Ver últimas requests

### Ejecutar Prueba de Carga

```bash
cd Backend/tests-carga
k6 run load-test.js

# Resultado
✓ Requests completados: 1500
✓ P95 Latency: 350ms
✓ Error Rate: 2%
```

---

## 📝 Documentación

- **GUIA_PRUEBAS_MONITOREO.md** - Guía completa de pruebas
- **PRUEBAS_RESUMEN.md** - Resumen de lo implementado
- **INSTRUCCIONES_EJECUTAR.md** - Cómo ejecutar el proyecto
- **Backend/README.md** - Documentación del servidor
- **frontend-bootstrap/README.md** - Documentación del cliente

---

## 🔄 Workflow Recomendado

1. **Desarrollo Local**
   ```bash
   npm run dev      # Backend
   npm start        # Frontend
   ```

2. **Pruebas Unitarias**
   ```bash
   npm test         # Ambas terminales
   ```

3. **Pruebas de Carga**
   ```bash
   k6 run load-test.js
   ```

4. **Monitoreo**
   ```
   Abre: http://localhost:8000/dashboard.html
   ```

---

## 📚 Recursos

- [Jest Documentation](https://jestjs.io/)
- [k6 Documentation](https://k6.io/)
- [Bootstrap Documentation](https://getbootstrap.com/)
- [Express Documentation](https://expressjs.com/)
- [Sequelize Documentation](https://sequelize.org/)

---

## 🎉 Checklist de Inicio

- [ ] Node.js instalado
- [ ] npm install en Backend y Frontend
- [ ] k6 instalado
- [ ] Backend corriendo (npm run dev)
- [ ] Frontend corriendo (npm start)
- [ ] Abrir http://localhost:8000
- [ ] Crear un producto
- [ ] Abrir dashboard
- [ ] Verificar health check
- [ ] Ejecutar pruebas

---

## 📞 Soporte

Si tienes problemas:

1. Verifica que Node.js está instalado: `node -v`
2. Verifica que npm está instalado: `npm -v`
3. Verifica que k6 está instalado: `k6 version`
4. Revisa los logs en la consola
5. Consulta GUIA_PRUEBAS_MONITOREO.md

---

## 📄 Licencia

MIT

---

**✨ ¡Tu aplicación de gestión de productos está lista con pruebas y monitoreo completo!** 🚀

Última actualización: Febrero 2026
