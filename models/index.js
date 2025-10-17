require('dotenv').config();
import http from 'http';
import db from './models/index.js'; // Importa el archivo donde configuras Sequelize

// Sincroniza la base de datos
async function connectDB() {
  try {
    await db.sequelize.authenticate();
    console.log('✅ Conexión a la base de datos exitosa.');

    await db.sequelize.sync({ alter: true });
    console.log('📦 Modelos sincronizados correctamente.');
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error);
  }
}

// Controlador para manejar las solicitudes HTTP
function requestController(req, res) {
  console.log('Bienvenidos al curso');
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Servidor Node.js funcionando correctamente\n');
}

// Crea el servidor
const server = http.createServer(requestController);

// Define el puerto desde el archivo .env
const PORT = process.env.PORT || 3000;

// Inicia la app
server.listen(PORT, async () => {
  console.log('🚀 Aplicación corriendo en el puerto:', PORT);
  await connectDB();
});
