// src/controllers/productoController.js
const { Producto } = require('../models/producto');

exports.crearProducto = async (req, res, next) => {
  try {
    const producto = await Producto.create(req.body);
    res.status(201).json(producto);
  } catch (err) { next(err); }
};

exports.listarProductos = async (req, res, next) => {
  try {
    const productos = await Producto.findAll();
    res.json(productos);
  } catch (err) { next(err); }
};

exports.obtenerProductoPorId = async (req, res, next) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(producto);
  } catch (err) { next(err); }
};

exports.actualizarProducto = async (req, res, next) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    await producto.update(req.body);
    res.json(producto);
  } catch (err) { next(err); }
};

exports.eliminarProducto = async (req, res, next) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    await producto.destroy();
    res.status(204).send();
  } catch (err) { next(err); }
};

// Endpoint adicional
exports.obtenerStockTotal = async (req, res, next) => {
  try {
    const total = await Producto.sum('stock');
    res.json({ stockTotal: total });
  } catch (err) { next(err); }
};

exports.filtrarPorCategoria = async (req, res, next) => {
  try {
    const productos = await Producto.findAll({ where: { categoria: req.params.categoria } });
    res.json(productos);
  } catch (err) { next(err); }
};
