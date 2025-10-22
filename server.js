const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

console.log(' Servidor de API Simple iniciado');
console.log(' Conectando a MySQL...');
 
connectDB()
  .then(async (connection) => {
    console.log(' Conexión a MySQL establecida correctamente');
    await connection.end();
  })
  .catch((error) => {
    console.error(' Error conectando a MySQL:', error.message);
    console.log(' Verifica las credenciales en el archivo .env');
  });
 
const usuarioRoutes = require('./routes/usuarios');
const gastoRoutes = require('./routes/gastos');

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/gastos', gastoRoutes);

// Endpoint personalizado con apellido (para Docker)
app.get('/api/hernandez', (req, res) => {
  res.json({
    nombreCompleto: 'Wilber Hernandez Vazquez',
    nombre: 'Wilber',
    apellidos: 'Hernandez Vazquez', 
    proyecto: 'API de Gestión de Gastos - Microservicios Docker',
    mensaje: 'Endpoint personalizado creado por Wilber Hernandez Vazquez',
    arquitectura: 'Microservicios con Docker Compose',
    timestamp: new Date().toISOString(),
    servidor: 'Backend Container (hernandez-backend)',
    puerto: process.env.PORT || 5000
  });
});

app.get('/', (req, res) => {
  res.json({
    mensaje: '🚀 API de Gestión de Gastos - Wilber Hernandez Vazquez',
    version: '2.0.0',
    status: '✅ Funcionando correctamente',
    almacenamiento: '🐬 MySQL Database Container',
    baseDatos: process.env.MYSQL_DATABASE || 'wilber_db',
    arquitectura: '🐳 Microservicios Docker',
    desarrollador: 'Wilber Hernandez Vazquez',
    endpoints: {
      usuarios: '/api/usuarios',
      gastos: '/api/gastos',
      personal: '/api/hernandez'
    },
    documentacion: {
      login: 'POST /api/usuarios/login',
      registro: 'POST /api/usuarios/registro',
      gastos: 'GET /api/gastos/usuario/{id}',
      categorias: 'GET /api/gastos/categorias',
      resumen: 'GET /api/gastos/usuario/{id}/resumen'
    },
    nota: '📊 Datos persistentes en MySQL Container',
    contenedor: 'hernandez-backend'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
  console.log(`🐳 Contenedor: hernandez-backend`);
  console.log(`👤 Desarrollador: Wilber Hernandez Vazquez`);
});

module.exports = app;
