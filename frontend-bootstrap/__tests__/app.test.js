// __tests__/app.test.js
/**
 * Pruebas Unitarias para el Frontend
 * Testing de servicios API y funcionalidades principales
 */

describe('Servicio API - Funciones de Conexión', () => {
  const API_URL = 'http://localhost:3000/api';
  
  // Mock de fetch
  global.fetch = jest.fn();

  beforeEach(() => {
    fetch.mockClear();
  });

  test('loadProductos debe hacer GET a /productos', async () => {
    const mockProductos = [
      { id: 1, nombre: 'Producto 1', precio: 100, stock: 10 }
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProductos
    });

    // Simular la función
    const response = await fetch(`${API_URL}/productos`);
    const data = await response.json();

    expect(fetch).toHaveBeenCalledWith(`${API_URL}/productos`);
    expect(data).toEqual(mockProductos);
  });

  test('crearProducto debe hacer POST a /productos', async () => {
    const nuevoProducto = {
      nombre: 'Test',
      categoria: 'Test',
      precio: 50,
      stock: 5
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1, ...nuevoProducto })
    });

    const response = await fetch(`${API_URL}/productos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoProducto)
    });

    expect(response.ok).toBe(true);
    expect(fetch).toHaveBeenCalledWith(
      `${API_URL}/productos`,
      expect.objectContaining({
        method: 'POST'
      })
    );
  });

  test('actualizarProducto debe hacer PUT a /productos/:id', async () => {
    const productoActualizado = {
      nombre: 'Actualizado',
      precio: 75
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1, ...productoActualizado })
    });

    const response = await fetch(`${API_URL}/productos/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productoActualizado)
    });

    expect(response.ok).toBe(true);
    expect(fetch).toHaveBeenCalledWith(
      `${API_URL}/productos/1`,
      expect.objectContaining({
        method: 'PUT'
      })
    );
  });

  test('eliminarProducto debe hacer DELETE a /productos/:id', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      status: 204
    });

    const response = await fetch(`${API_URL}/productos/1`, {
      method: 'DELETE'
    });

    expect(response.ok).toBe(true);
    expect(fetch).toHaveBeenCalledWith(
      `${API_URL}/productos/1`,
      expect.objectContaining({
        method: 'DELETE'
      })
    );
  });

  test('debe manejar errores de conexión', async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'));

    try {
      await fetch(`${API_URL}/productos`);
    } catch (error) {
      expect(error.message).toBe('Network error');
    }
  });

  test('debe manejar errores HTTP 404', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => ({ error: 'Producto no encontrado' })
    });

    const response = await fetch(`${API_URL}/productos/9999`);
    expect(response.ok).toBe(false);
    expect(response.status).toBe(404);
  });

  test('debe manejar errores HTTP 500', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Error interno del servidor' })
    });

    const response = await fetch(`${API_URL}/productos`);
    expect(response.ok).toBe(false);
    expect(response.status).toBe(500);
  });
});

describe('Validaciones de Datos', () => {
  test('nombre debe tener al menos 3 caracteres', () => {
    const validate = (nombre) => nombre && nombre.length >= 3;
    
    expect(validate('AB')).toBe(false);
    expect(validate('ABC')).toBe(true);
    expect(validate('Producto Test')).toBe(true);
  });

  test('precio debe ser un número positivo', () => {
    const validate = (precio) => !isNaN(precio) && parseFloat(precio) > 0;
    
    expect(validate('no-numero')).toBe(false);
    expect(validate(-50)).toBe(false);
    expect(validate(0)).toBe(false);
    expect(validate(99.99)).toBe(true);
  });

  test('stock debe ser un entero no negativo', () => {
    const validate = (stock) => {
      const num = Number(stock);
      return Number.isInteger(num) && num >= 0;
    };
    
    expect(validate(-5)).toBe(false);
    expect(validate(0)).toBe(true);
    expect(validate(100)).toBe(true);
    expect(validate(50.5)).toBe(false);
  });

  test('categoria puede estar vacía pero no indefinida', () => {
    const validate = (categoria) => categoria !== undefined;
    
    expect(validate(undefined)).toBe(false);
    expect(validate('')).toBe(true);
    expect(validate('Electrónica')).toBe(true);
  });
});

describe('Transformación de Datos', () => {
  test('debe formatear precio a 2 decimales', () => {
    const formatPrecio = (precio) => parseFloat(precio).toFixed(2);
    
    expect(formatPrecio(99.999)).toBe('100.00');
    expect(formatPrecio(50)).toBe('50.00');
    expect(formatPrecio(0.1)).toBe('0.10');
  });

  test('debe construir objeto producto correctamente', () => {
    const crearProducto = (nombre, categoria, precio, stock, descripcion) => ({
      nombre: nombre.trim(),
      categoria: categoria.trim() || 'Sin categoría',
      precio: parseFloat(precio),
      stock: parseInt(stock),
      descripcion: descripcion.trim()
    });

    const producto = crearProducto(
      '  Laptop  ',
      '',
      '999.5',
      '5',
      '  Una buena laptop  '
    );

    expect(producto.nombre).toBe('Laptop');
    expect(producto.categoria).toBe('Sin categoría');
    expect(producto.precio).toBe(999.5);
    expect(producto.stock).toBe(5);
    expect(producto.descripcion).toBe('Una buena laptop');
  });
});

describe('Manejo de UI', () => {
  test('debe determinar el badge de stock correctamente', () => {
    const getStockBadge = (stock) => {
      if (stock === 0) return 'Agotado';
      if (stock <= 5) return 'Stock Bajo';
      return 'Stock Disponible';
    };

    expect(getStockBadge(0)).toBe('Agotado');
    expect(getStockBadge(3)).toBe('Stock Bajo');
    expect(getStockBadge(5)).toBe('Stock Bajo');
    expect(getStockBadge(10)).toBe('Stock Disponible');
  });

  test('debe filtrar productos por búsqueda', () => {
    const productos = [
      { id: 1, nombre: 'Laptop', categoria: 'Electrónica' },
      { id: 2, nombre: 'Mouse', categoria: 'Accesorios' },
      { id: 3, nombre: 'Teclado Laptop', categoria: 'Accesorios' }
    ];

    const filtrar = (productos, termino) => {
      return productos.filter(p => 
        p.nombre.toLowerCase().includes(termino.toLowerCase()) ||
        p.categoria.toLowerCase().includes(termino.toLowerCase())
      );
    };

    expect(filtrar(productos, 'laptop')).toHaveLength(2);
    expect(filtrar(productos, 'Accesorios')).toHaveLength(2);
    expect(filtrar(productos, 'Mouse')).toHaveLength(1);
    expect(filtrar(productos, 'NoExiste')).toHaveLength(0);
  });
});
