// tests-carga/load-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 10, // 10 usuarios virtuales
  
  stages: [
    { duration: '5s', target: 5 },   // Subir a 5 usuarios en 5s
    { duration: '10s', target: 10 }, // Subir a 10 usuarios en 10s
    { duration: '10s', target: 10 }, // Mantener 10 usuarios por 10s
    { duration: '5s', target: 0 },   // Bajar a 0 usuarios en 5s
  ],

  thresholds: {
    'http_req_duration': ['p(95)<500', 'p(99)<1000'], // 95% debe ser < 500ms
    'http_req_failed': ['rate<0.1'],                  // Menos del 10% de errores
  },
};

const BASE_URL = 'http://localhost:3000';

export default function() {
  // Test 1: Health Check
  let healthRes = http.get(`${BASE_URL}/health`);
  check(healthRes, {
    'Health Check status es 200': (r) => r.status === 200,
    'Health Check tiene status UP': (r) => r.body.includes('UP'),
  });

  sleep(1);

  // Test 2: Obtener lista de productos
  let listRes = http.get(`${BASE_URL}/api/productos`);
  check(listRes, {
    'GET /api/productos status es 200': (r) => r.status === 200,
    'GET /api/productos retorna array': (r) => r.body.includes('['),
  });

  sleep(1);

  // Test 3: Crear producto
  let createPayload = JSON.stringify({
    nombre: `Producto Prueba ${Math.random()}`,
    categoria: 'Test',
    precio: Math.random() * 1000,
    stock: Math.floor(Math.random() * 100),
    descripcion: 'Producto creado en test de carga'
  });

  let createRes = http.post(`${BASE_URL}/api/productos`, createPayload, {
    headers: { 'Content-Type': 'application/json' },
  });

  check(createRes, {
    'POST /api/productos status es 201': (r) => r.status === 201,
    'POST /api/productos retorna producto': (r) => r.body.includes('nombre'),
  });

  sleep(1);

  // Test 4: Métricas
  let metricsRes = http.get(`${BASE_URL}/metrics`);
  check(metricsRes, {
    'GET /metrics status es 200': (r) => r.status === 200,
    'GET /metrics retorna metricas': (r) => r.body.includes('requestCount'),
  });

  sleep(1);
}

export function handleSummary(data) {
  return {
    'stdout': textSummary(data, { indent: ' ', enableColors: true }),
    'test_result.json': JSON.stringify(data),
  };
}

function textSummary(data, options) {
  let summary = '\n📊 RESUMEN DE PRUEBAS DE CARGA\n';
  summary += '================================\n';
  
  if (data.metrics) {
    // Puedes procesar las métricas aquí si lo necesitas
  }
  
  return summary;
}
