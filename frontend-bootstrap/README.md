# Frontend - Gestión de Productos con Bootstrap

Un frontend moderno y responsivo para gestionar productos, construido con HTML5, CSS3, JavaScript y Bootstrap 5.

## 📋 Características

- ✅ **Listar Productos**: Visualiza todos los productos en una tabla elegante
- ✅ **Crear Producto**: Añade nuevos productos con formularios validados
- ✅ **Editar Producto**: Modifica la información de productos existentes
- ✅ **Eliminar Producto**: Elimina productos con confirmación
- ✅ **Búsqueda**: Busca productos en tiempo real
- ✅ **Responsive**: Diseño adaptable a todos los dispositivos
- ✅ **Validación**: Validación de datos en cliente
- ✅ **Notificaciones**: Alertas visuales para acciones del usuario

## 🚀 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos personalizados y animaciones
- **JavaScript (ES6+)**: Lógica de la aplicación
- **Bootstrap 5**: Framework CSS para diseño responsivo
- **Font Awesome 6**: Iconos modernos
- **Fetch API**: Comunicación con el backend

## 📁 Estructura del Proyecto

```
frontend-bootstrap/
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos personalizados
├── js/
│   └── app.js          # Lógica de la aplicación
└── README.md           # Este archivo
```

## ⚙️ Configuración

### Requisitos Previos

- Backend ejecutándose en `http://localhost:3000`
- Un navegador web moderno (Chrome, Firefox, Safari, Edge)

### Instalación

1. Asegúrate que tu backend esté corriendo:
   ```bash
   cd Backend
   npm start
   ```

2. Abre el archivo `index.html` en tu navegador:
   - Opción 1: Doble click en el archivo
   - Opción 2: Click derecho → Abrir con → Navegador
   - Opción 3: Usa un servidor local (recomendado):
     ```bash
     # Si tienes Python instalado
     python -m http.server 8000
     
     # O con Node.js
     npx http-server
     ```
   Luego accede a `http://localhost:8000`

## 🎯 Funcionalidades Detalladas

### Ver Productos

- Accede a la pestaña "Ver Productos" desde la navegación
- Se muestra una tabla con todos los productos
- Includes: ID, Nombre, Descripción, Precio, Stock y Acciones

### Crear Producto

1. Haz click en "Crear Producto" en la barra de navegación
2. Completa los campos del formulario:
   - **Nombre**: Mínimo 3 caracteres
   - **Descripción**: Opcional
   - **Precio**: Mayor a 0
   - **Stock**: Mayor o igual a 0
3. Haz click en "Guardar"

### Editar Producto

1. Busca el producto en la tabla
2. Haz click en el botón "Editar" (icono de lápiz)
3. Modifica los datos necesarios
4. Haz click en "Guardar"

### Eliminar Producto

1. Busca el producto en la tabla
2. Haz click en el botón "Eliminar" (icono de papelera)
3. Confirma la acción en el modal
4. El producto será eliminado

### Buscar Productos

- Utiliza el campo de búsqueda para filtrar productos
- La búsqueda es en tiempo real
- Busca por nombre, descripción, precio o stock

## 🎨 Personalización

### Cambiar Colores

Edita las variables de color en `css/style.css`:

```css
:root {
    --primary-color: #0d6efd;
    --success-color: #198754;
    --danger-color: #dc3545;
    --warning-color: #ffc107;
    --info-color: #0dcaf0;
}
```

### Cambiar la URL de la API

En `js/app.js`, modifica:

```javascript
const API_URL = 'http://localhost:3000/api';
```

## 📊 Validaciones

El frontend valida:

- ✓ Nombre del producto (mínimo 3 caracteres)
- ✓ Precio (debe ser positivo)
- ✓ Stock (debe ser mayor o igual a 0)
- ✓ Campos requeridos no vacíos

## 🔍 Estado del Stock

- 🟢 **Verde**: Stock disponible
- 🟡 **Amarillo**: Stock bajo (≤ 5 unidades)
- 🔴 **Rojo**: Producto agotado

## 🐛 Troubleshooting

### Error: "No se puede conectar al backend"

- Verifica que el backend esté corriendo en `http://localhost:3000`
- Comprueba que no haya errores CORS en la consola del navegador

### La tabla está vacía

- Haz click en el botón "Actualizar"
- Verifica que haya productos en la base de datos del backend

### Los estilos no se cargan correctamente

- Limpia el caché del navegador (Ctrl+Shift+Delete)
- Recarga la página (Ctrl+R o Cmd+R)

## 📱 Compatibilidad

- ✅ Chrome/Chromium (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Edge (v90+)
- ✅ Móviles y tablets

## 📝 Endpoints de la API Utilizados

El frontend utiliza los siguientes endpoints:

- `GET /api/productos` - Obtener todos los productos
- `GET /api/productos/:id` - Obtener un producto por ID
- `POST /api/productos` - Crear un nuevo producto
- `PUT /api/productos/:id` - Actualizar un producto
- `DELETE /api/productos/:id` - Eliminar un producto

## 🎓 Notas Técnicas

- La aplicación usa `Fetch API` para las llamadas HTTP
- Implementa validación en cliente para mejorar la UX
- Las alertas se auto-dismissibles después de 4 segundos
- El modal se resetea después de cada acción exitosa
- La búsqueda es case-insensitive

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ usando Bootstrap 5**
