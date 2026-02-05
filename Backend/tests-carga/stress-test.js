// tests-carga/stress-test.js
/**
 * Prueba de Estrés Avanzada con k6
 * Simula múltiples usuarios y operaciones complejas
 */

import http from 'k6/http';
import { check, sleep, group } from 'k6';

export let options = {
  stages: [
    { duration: '2m', target: 50 },   // Subir a 50 usuarios en 2 minutos
    { duration: '5m', target: 50 },   // Mantener 50 usuarios por 5 minutos
    { duration: '2m', target: 100 },  // Subir a 100 usuarios en 2 minutos
    { duration: '5m', target: 100 },  // Mantener 100 usuarios por 5 minutos
    { duration: '2m', target: 0 },    // Bajar gradualmente a 0
  ],
  thresholds: {
    'http_req_duration': ['p(95)<500', 'p(99)<1000'],
    'http_req_failed': ['rate<0.05'],
    'group_duration{staticAsset:yes}': ['p(99)<300'],
  },
};

const BASE_URL = 'http://localhost:3000';

export default function() {
  group('Operaciones CRUD', function() {
    // Create
    let createRes = http.post(
      `${BASE_URL}/api/productos`,
      JSON.stringify({
        nombre: `Producto ${Math.random() * 10000}`,
        categoria: 'Stress Test',
        precio: Math.random() * 1000,
        stock: Math.floor(Math.random() * 1000),
        descripcion: 'Producto generado en prueba de estrés'
      }),
      { headers: { 'Content-Type': 'application/json' } }
    );

    check(createRes, {
      'Create status 201': (r) => r.status === 201,
      'Create retorna ID': (r) => JSON.parse(r.body).id !== undefined,
    });

    let productoId = JSON.parse(createRes.body).id;
    sleep(0.5);

    // Read
    let readRes = http.get(`${BASE_URL}/api/productos/${productoId}`);
    check(readRes, {
      'Read status 200': (r) => r.status === 200,
      'Read retorna producto': (r) => JSON.parse(r.body).id !== undefined,
    });
    sleep(0.5);

    // Update
    let updateRes = http.put(
      `${BASE_URL}/api/productos/${productoId}`,
      JSON.stringify({
        nombre: 'Producto Actualizado',
        categoria: 'Actualizado',
        precio: 999,
        stock: 50,
        descripcion: 'Actualizado en prueba'
      }),
      { headers: { 'Content-Type': 'application/json' } }
    );

    check(updateRes, {
      'Update status 200': (r) => r.status === 200,
    });
    sleep(0.5);

    // Delete
    let deleteRes = http.del(`${BASE_URL}/api/productos/${productoId}`);
    check(deleteRes, {
      'Delete status 204': (r) => r.status === 204,
    });
  });

  group('Consultas y Búsquedas', function() {
    // List all
    let listRes = http.get(`${BASE_URL}/api/productos`);
    check(listRes, {
      'List status 200': (r) => r.status === 200,
      'List retorna array': (r) => JSON.parse(r.body).length >= 0,
    });
    sleep(1);
  });

  group('Health y Monitoreo', function() {
    // Health check
    let healthRes = http.get(`${BASE_URL}/health`);
    check(healthRes, {
      'Health status 200': (r) => r.status === 200,
      'Health status UP': (r) => JSON.parse(r.body).status === 'UP',
    });
    sleep(0.5);

    // Metrics
    let metricsRes = http.get(`${BASE_URL}/metrics`);
    check(metricsRes, {
      'Metrics status 200': (r) => r.status === 200,
      'Metrics tiene requestCount': (r) => JSON.parse(r.body).metricas.requestCount > 0,
    });
  });

  sleep(1);
}

export function handleSummary(data) {
  console.log('📊 Test Summary');
  console.log('===============');
  return {};
}
