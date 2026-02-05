const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

// Configurar Sequelize con variables de entorno
const sequelize = new Sequelize(
  process.env.DB_NAME || 'producto_db',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'POSTGRES',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false,
  }
);

const Producto = sequelize.define('Producto', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  categoria: { type: DataTypes.STRING, allowNull: true, defaultValue: 'Sin categoría' },
  precio: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  stock: { type: DataTypes.INTEGER, allowNull: false },
  descripcion: { type: DataTypes.TEXT }
});

module.exports = { Producto, sequelize };
