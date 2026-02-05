// src/app.js
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models/producto');
const productoRoutes = require('./routes/productoRoutes');
const errorHandler = require('./middlewares/errorHandler');

require('dotenv').config();
const app = express();

app.use(cors());
app.use(express.json());

// ===== MIDDLEWARE DE MONITOREO =====
const metricas = {
  requestInicio: Date.now(),
  requestCount: 0,
  errorCount: 0,
  tiemposRespuesta: [],
  ultimasRequests: []
};

app.use((req, res, next) => {
  const inicio = Date.now();
  metricas.requestCount++;
  
  const originalJson = res.json;
  res.json = function(data) {
    const duracion = Date.now() - inicio;
    metricas.tiemposRespuesta.push(duracion);
    
    // Mantener últimas 100 requests
    if (metricas.tiemposRespuesta.length > 100) {
      metricas.tiemposRespuesta.shift();
    }
    
    metricas.ultimasRequests.push({
      metodo: req.method,
      ruta: req.path,
      status: res.statusCode,
      duracion: duracion,
      timestamp: new Date().toISOString()
    });
    
    if (metricas.ultimasRequests.length > 20) {
      metricas.ultimasRequests.shift();
    }
    
    if (res.statusCode >= 400) {
      metricas.errorCount++;
    }
    
    return originalJson.call(this, data);
  };
  
  next();
});

// Rutas
app.use('/api/productos', productoRoutes);

// ===== HEALTH CHECK MEJORADO =====
app.get('/health', (req, res) => {
  const tiempoRespuestaPromedio = metricas.tiemposRespuesta.length > 0
    ? Math.round(metricas.tiemposRespuesta.reduce((a, b) => a + b, 0) / metricas.tiemposRespuesta.length)
    : 0;

  res.json({
    status: "UP",
    timestamp: new Date().toISOString(),
    uptime: Math.round(process.uptime()),
    database: "CONECTADA",
    requestsCount: metricas.requestCount,
    erroresCount: metricas.errorCount,
    tasaErrores: ((metricas.errorCount / (metricas.requestCount || 1)) * 100).toFixed(2) + '%',
    tiempoRespuestaPromedio: tiempoRespuestaPromedio + 'ms',
    memoria: {
      usada: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + 'MB',
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + 'MB'
    }
  });
});

// ===== ENDPOINT DE MÉTRICAS DETALLADAS =====
app.get('/metrics', (req, res) => {
  const tiempoTotalServidor = Math.round((Date.now() - metricas.requestInicio) / 1000);
  const tiempoRespuestaPromedio = metricas.tiemposRespuesta.length > 0
    ? Math.round(metricas.tiemposRespuesta.reduce((a, b) => a + b, 0) / metricas.tiemposRespuesta.length)
    : 0;
  const tiempoRespuestaMax = Math.max(...metricas.tiemposRespuesta, 0);
  const tiempoRespuestaMin = Math.min(...metricas.tiemposRespuesta, 0);

  res.json({
    metricas: {
      requestCount: metricas.requestCount,
      errorCount: metricas.errorCount,
      tasaErrores: ((metricas.errorCount / (metricas.requestCount || 1)) * 100).toFixed(2) + '%',
      tiempoRespuestaPromedio: tiempoRespuestaPromedio + 'ms',
      tiempoRespuestaMax: tiempoRespuestaMax + 'ms',
      tiempoRespuestaMin: tiempoRespuestaMin + 'ms',
      tiempoTotalServidor: tiempoTotalServidor + 's'
    },
    ultimasRequests: metricas.ultimasRequests
  });
});

// Error handler
app.use(errorHandler);

// Conexión DB y servidor
const PORT = process.env.PORT || 3000;
sequelize.sync().then(() => {
  console.log("Conexión a la DB exitosa");
  // Solo iniciar servidor si se ejecuta directamente (no en pruebas)
  if (require.main === module) {
    app.listen(PORT, () => {
      console.log(`\n🚀 Servidor corriendo en puerto ${PORT}`);
      console.log(`📊 Health Check: http://localhost:${PORT}/health`);
      console.log(`📈 Métricas: http://localhost:${PORT}/metrics\n`);
    });
  }
});

module.exports = app;
