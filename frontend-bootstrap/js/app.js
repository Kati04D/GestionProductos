// URL base de la API
// Si está en producción (Vercel), usa la variable de entorno o la URL actual
// Si está en desarrollo, usa localhost:3000
const getAPIUrl = () => {
  if (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    // En producción (Vercel)
    return `${window.location.protocol}//${window.location.hostname}/api`;
  }
  // En desarrollo (localhost)
  return 'http://localhost:3000/api';
};

const API_URL = getAPIUrl();

// Variables globales
let productModal;
let deleteModal;
let currentEditId = null;
let currentDeleteId = null;

// Inicializar cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    productModal = new bootstrap.Modal(document.getElementById('productModal'));
    deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
    
    // Cargar productos al inicio
    loadProductos();
    
    // Event listener para búsqueda
    document.getElementById('searchInput').addEventListener('keyup', handleSearch);
    
    // Event listeners para validación en tiempo real
    document.getElementById('nombreInput').addEventListener('blur', validateNombre);
    document.getElementById('precioInput').addEventListener('blur', validatePrecio);
    document.getElementById('stockInput').addEventListener('blur', validateStock);
});

// Cargar todos los productos
async function loadProductos() {
    try {
        const response = await fetch(`${API_URL}/productos`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const productos = await response.json();
        renderProductos(productos);
    } catch (error) {
        console.error('Error al cargar productos:', error);
        showAlert('Error al cargar los productos', 'danger');
    }
}

// Renderizar tabla de productos
function renderProductos(productos) {
    const tbody = document.getElementById('productosTable');
    const emptyAlert = document.getElementById('emptyAlert');
    
    if (productos.length === 0) {
        tbody.innerHTML = '';
        emptyAlert.classList.remove('d-none');
        return;
    }
    
    emptyAlert.classList.add('d-none');
    
    tbody.innerHTML = productos.map(producto => `
        <tr>
            <td>${producto.id}</td>
            <td class="fw-bold">${producto.nombre}</td>
            <td><span class="badge bg-primary">${producto.categoria || 'Sin categoría'}</span></td>
            <td>${producto.descripcion || '-'}</td>
            <td>$${parseFloat(producto.precio).toFixed(2)}</td>
            <td>
                ${getStockBadge(producto.stock)}
            </td>
            <td>
                <button class="btn btn-sm btn-edit" onclick="openEditModal(${producto.id})" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-delete" onclick="openDeleteModal(${producto.id}, '${producto.nombre}')" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Obtener badge de stock
function getStockBadge(stock) {
    let badgeClass = 'badge-stock-ok';
    let text = `Stock: ${stock}`;
    
    if (stock === 0) {
        badgeClass = 'badge-stock-agotado';
        text = 'Agotado';
    } else if (stock <= 5) {
        badgeClass = 'badge-stock-bajo';
        text = `Stock Bajo: ${stock}`;
    }
    
    return `<span class="badge ${badgeClass}">${text}</span>`;
}

// Abrir modal para crear producto
function openCreateModal(event) {
    event.preventDefault();
    currentEditId = null;
    document.getElementById('modalTitle').textContent = 'Crear Nuevo Producto';
    document.getElementById('productForm').reset();
    productModal.show();
}

// Abrir modal para editar producto
async function openEditModal(id) {
    try {
        const response = await fetch(`${API_URL}/productos/${id}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const producto = await response.json();
        currentEditId = id;
        
        document.getElementById('modalTitle').textContent = 'Editar Producto';
        document.getElementById('nombreInput').value = producto.nombre;
        document.getElementById('categoriaInput').value = producto.categoria || '';
        document.getElementById('descripcionInput').value = producto.descripcion || '';
        document.getElementById('precioInput').value = producto.precio;
        document.getElementById('stockInput').value = producto.stock;
        
        productModal.show();
    } catch (error) {
        console.error('Error al cargar el producto:', error);
        showAlert('Error al cargar el producto', 'danger');
    }
}

// Abrir modal para confirmar eliminación
function openDeleteModal(id, nombre) {
    currentDeleteId = id;
    document.getElementById('deleteProductName').textContent = `Producto: ${nombre}`;
    deleteModal.show();
}

// Guardar producto (crear o editar)
async function saveProducto() {
    // Validar campos
    if (!validateForm()) return;
    
    const producto = {
        nombre: document.getElementById('nombreInput').value.trim(),
        categoria: document.getElementById('categoriaInput').value.trim() || 'Sin categoría',
        descripcion: document.getElementById('descripcionInput').value.trim(),
        precio: parseFloat(document.getElementById('precioInput').value),
        stock: parseInt(document.getElementById('stockInput').value)
    };
    
    try {
        let response;
        let method;
        let url;
        
        if (currentEditId) {
            // Editar
            method = 'PUT';
            url = `${API_URL}/productos/${currentEditId}`;
        } else {
            // Crear
            method = 'POST';
            url = `${API_URL}/productos`;
        }
        
        response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(producto)
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Error al guardar el producto');
        }
        
        await response.json();
        
        productModal.hide();
        showAlert(currentEditId ? 'Producto actualizado correctamente' : 'Producto creado correctamente', 'success');
        loadProductos();
        currentEditId = null;
    } catch (error) {
        console.error('Error al guardar producto:', error);
        showAlert(error.message || 'Error al guardar el producto', 'danger');
    }
}

// Confirmar y ejecutar eliminación
async function confirmDelete() {
    try {
        const response = await fetch(`${API_URL}/productos/${currentDeleteId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        deleteModal.hide();
        showAlert('Producto eliminado correctamente', 'success');
        loadProductos();
        currentDeleteId = null;
    } catch (error) {
        console.error('Error al eliminar producto:', error);
        showAlert('Error al eliminar el producto', 'danger');
    }
}

// Búsqueda de productos
function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const rows = document.querySelectorAll('#productosTable tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// Validar formulario
function validateForm() {
    const nombre = document.getElementById('nombreInput').value.trim();
    const precio = document.getElementById('precioInput').value;
    const stock = document.getElementById('stockInput').value;
    
    if (!nombre) {
        showAlert('El nombre del producto es requerido', 'warning');
        return false;
    }
    
    if (!precio || parseFloat(precio) < 0) {
        showAlert('Ingresa un precio válido', 'warning');
        return false;
    }
    
    if (stock === '' || stock < 0) {
        showAlert('Ingresa un stock válido', 'warning');
        return false;
    }
    
    return true;
}

// Validadores individuales
function validateNombre() {
    const value = document.getElementById('nombreInput').value.trim();
    if (value.length < 3) {
        showFieldError('nombreInput', 'El nombre debe tener al menos 3 caracteres');
    } else {
        clearFieldError('nombreInput');
    }
}

function validatePrecio() {
    const value = document.getElementById('precioInput').value;
    if (value === '' || parseFloat(value) < 0) {
        showFieldError('precioInput', 'El precio debe ser mayor que 0');
    } else {
        clearFieldError('precioInput');
    }
}

function validateStock() {
    const value = document.getElementById('stockInput').value;
    const num = Number(value);
    if (value === '' || !Number.isInteger(num) || num < 0) {
        showFieldError('stockInput', 'El stock debe ser un entero no negativo');
    } else {
        clearFieldError('stockInput');
    }
}

// Mostrar error en campo
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.classList.add('is-invalid');
    let feedback = field.nextElementSibling;
    
    if (!feedback || !feedback.classList.contains('invalid-feedback')) {
        feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        field.parentNode.insertBefore(feedback, field.nextSibling);
    }
    
    feedback.textContent = message;
}

// Limpiar error de campo
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    field.classList.remove('is-invalid');
    const feedback = field.nextElementSibling;
    if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.remove();
    }
}

// Mostrar alerta
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Insertar la alerta al inicio del contenedor
    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);
    
    // Remover automáticamente después de 4 segundos
    setTimeout(() => {
        alertDiv.remove();
    }, 4000);
}

// Funciones auxiliares para navegación
document.addEventListener('click', function(e) {
    if (e.target.hasAttribute('data-tab')) {
        e.preventDefault();
        const tab = e.target.getAttribute('data-tab');
        
        // Actualizar clase activa en navbar
        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.classList.remove('active');
        });
        e.target.classList.add('active');
        
        // Mostrar/ocultar tabs
        if (tab === 'productos') {
            loadProductos();
        }
    }
});
