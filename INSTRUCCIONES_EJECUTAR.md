# 🚀 Instrucciones para Ejecutar el Proyecto Completo

## 📦 Requisitos Previos

Asegúrate de tener instalado:
- **Node.js** (v14 o superior)
- **npm** (generalmente viene con Node.js)

## 🔧 Configuración Inicial

### 1️⃣ Instalar Dependencias del Backend

```bash
cd Backend
npm install
```

### 2️⃣ Instalar Dependencias del Frontend

```bash
cd ../frontend-bootstrap
npm install
```

## ▶️ Ejecutar el Proyecto

### Terminal 1: Backend

```bash
cd Backend
npm start
```

Deberías ver:
```
Conexión a la DB exitosa
Servidor corriendo en puerto 3000
```

### Terminal 2: Frontend

Abre una nueva terminal (sin cerrar la anterior) y ejecuta:

```bash
cd frontend-bootstrap
npm start
```

Deberías ver:
```
🚀 Frontend ejecutándose en http://localhost:8000
📝 Asegúrate de que el backend esté corriendo en http://localhost:3000
💡 Accede a http://localhost:8000 en tu navegador
```

## 🌐 Acceder a la Aplicación

Abre tu navegador web y accede a:

```
http://localhost:8000
```

¡Ya tienes el frontend funcionando! 🎉

## 📋 Estructura de Carpetas

```
Examen/
├── Backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   ├── package.json
│   └── node_modules/
│
└── frontend-bootstrap/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── app.js
    ├── server.js
    ├── package.json
    ├── node_modules/
    └── README.md
```

## 🎯 Funcionalidades Disponibles

### En el Frontend (Bootstrap UI)

| Función | Descripción |
|---------|-------------|
| 📋 Ver Productos | Visualiza todos los productos en una tabla |
| ➕ Crear Producto | Añade nuevos productos |
| ✏️ Editar Producto | Modifica productos existentes |
| 🗑️ Eliminar Producto | Elimina productos con confirmación |
| 🔍 Buscar | Busca productos en tiempo real |

### Endpoints de API (Backend)

```
GET    /api/productos                 # Listar todos los productos
GET    /api/productos/:id             # Obtener un producto por ID
POST   /api/productos                 # Crear nuevo producto
PUT    /api/productos/:id             # Actualizar producto
DELETE /api/productos/:id             # Eliminar producto
```

## 🐛 Solución de Problemas

### El frontend no puede conectar con el backend

```
Error: Fetch error al conectar
```

**Solución:**
- Verifica que el backend esté corriendo en terminal
- Comprueba que usas `http://localhost:3000` (no `https`)
- Abre la consola del navegador (F12) para ver errores CORS

### Puerto 3000 o 8000 ya está en uso

```bash
# Backend (cambiar puerto)
PORT=3001 npm start

# Luego actualiza en Frontend la URL:
# En frontend-bootstrap/js/app.js, cambia:
# const API_URL = 'http://localhost:3001/api';
```

### Los módulos npm no están instalados

```bash
# Elimina node_modules e instala nuevamente
cd Backend
rm -r node_modules package-lock.json
npm install

# Repite para frontend-bootstrap
```

## 📊 Base de Datos

El proyecto usa **Sequelize** con una base de datos SQL.

Para resetear la base de datos:
- Elimina el archivo `database.sqlite` (si existe)
- Reinicia el backend
- Sequelize recreará la BD automáticamente

## ✨ Características del Frontend

- ✅ **Responsive Design**: Funciona en desktop, tablet y móvil
- ✅ **Validación de Datos**: Valida antes de enviar al backend
- ✅ **Búsqueda en Tiempo Real**: Filtra productos mientras escribes
- ✅ **Modales Bootstrap**: Interfaz moderna y limpia
- ✅ **Alertas Automáticas**: Notificaciones de éxito/error
- ✅ **Badges de Estado**: Indicadores visuales de stock
- ✅ **CRUD Completo**: Todas las operaciones de datos

## 🎨 Personalización

### Cambiar Color del Tema

Edita `frontend-bootstrap/css/style.css`:

```css
:root {
    --primary-color: #0d6efd;      /* Azul */
    --success-color: #198754;      /* Verde */
    --danger-color: #dc3545;       /* Rojo */
    --warning-color: #ffc107;      /* Amarillo */
    --info-color: #0dcaf0;         /* Cyan */
}
```

### Cambiar Puertos

**Backend**: Variable de entorno `PORT`
```bash
set PORT=4000 && npm start
```

**Frontend**: Edita manualmente en `server.js`

## 📚 Documentación Adicional

- [README Backend](./Backend/README.md) - Documentación del servidor
- [README Frontend](./frontend-bootstrap/README.md) - Documentación del cliente
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.0/) - Documentación oficial

## ✅ Checklist de Inicio

- [ ] Node.js instalado y funcionando
- [ ] Dependencias del backend instaladas (`npm install` en Backend)
- [ ] Dependencias del frontend instaladas (`npm install` en frontend-bootstrap)
- [ ] Backend ejecutándose en puerto 3000
- [ ] Frontend ejecutándose en puerto 8000
- [ ] Navegador abierto en http://localhost:8000
- [ ] Ahora a crear y gestionar productos! 🎉

---

**Si tienes problemas, verifica:**
1. Que ambas terminales estén activas (no cierres ninguna)
2. Que veas los mensajes de "Servidor corriendo..."
3. Que no haya errores en la consola (F12)
4. Que los puertos no estén en uso por otra aplicación
