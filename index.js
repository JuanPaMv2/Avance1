const app = require('./app');
require('dotenv').config();

const mongoose = require('mongoose');

const PORT = 3000;

const MONGODB_URL =
  process.env.MONGODB_URL || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/codigo-starter';
async function startServer() {

  try {
    await mongoose.connect(MONGODB_URL);
    console.log('Conectado a MongoDB');

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en puerto ${PORT}`);
    });

  } catch (error) {
    console.error('Error al conectar a MongoDB:', error.message);
    process.exit(1);
  }
}
startServer();
