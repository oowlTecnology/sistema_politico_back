const express = require('express');
require('dotenv').config();
require('reflect-metadata');
const cors = require('cors');
const { AppDataSource } = require('./config/data-source');

const app = express();
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

// Importar rutas aquí después
const consultaPadronRoutes = require('./routes/consultaPadronRoutes');
app.use('/api/consulta-padron', consultaPadronRoutes);
const dashboardRoutes = require('./routes/dashboardRoutes');
app.use('/api/dashboard', dashboardRoutes);
const dirigenteRoutes = require('./routes/dirigenteRoutes');
app.use('/api/dirigentes', dirigenteRoutes);
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);
const filtrosRoutes = require('./routes/filtrosRoutes');
app.use('/api/filtros', filtrosRoutes);

// Conexión a la base de datos
AppDataSource.initialize()
  .then(() => {
    console.log('Conectado a la base de datos');
  })
  .catch((error) => console.error('Error de conexión:', error));

app.get('/', (req, res) => {
  res.send('API funcionando');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
}); 