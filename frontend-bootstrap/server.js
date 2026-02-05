const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.static(__dirname));

// Servir el archivo index.html como raíz
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Manejo de rutas para Single Page Application
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`\n🚀 Frontend ejecutándose en http://localhost:${PORT}`);
    console.log(`\n📝 Asegúrate de que el backend esté corriendo en http://localhost:3000`);
    console.log(`\n💡 Accede a http://localhost:${PORT} en tu navegador\n`);
});
