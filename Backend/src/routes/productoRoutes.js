// src/routes/productoRoutes.js
const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');

// CRUD
router.post('/', productoController.crearProducto);
router.get('/', productoController.listarProductos);

// Funcionalidades adicionales (antes de /:id)
router.get('/stock-total', productoController.obtenerStockTotal);
router.get('/categoria/:categoria', productoController.filtrarPorCategoria);

// Obtener, actualizar y eliminar por ID
router.get('/:id', productoController.obtenerProductoPorId);
router.put('/:id', productoController.actualizarProducto);
router.delete('/:id', productoController.eliminarProducto);

module.exports = router;
