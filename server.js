require('dotenv').config();
const express = require('express');
const cors = require('cors');
const initMongo = require('./config/initMongo');

const authRoutes = require('./routes/authRoutes');
const foodRoutes = require('./routes/foodRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const START_PORT = Number(process.env.PORT || 5001);
process.env.JWT_SECRET = process.env.JWT_SECRET || 'dev_only_secret_change_me';

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/test', (_req, res) => {
  res.json({ message: 'Backend is working' });
});

app.use('/api/auth', authRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/orders', orderRoutes);

app.use((err, _req, res, _next) => {
  return res.status(500).json({ message: err.message || 'Unexpected server error' });
});

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      const nextPort = port + 1;
      console.warn(`Port ${port} is in use. Retrying on ${nextPort}...`);
      startServer(nextPort);
      return;
    }
    throw error;
  });
}

initMongo()
  .then(() => {
    startServer(START_PORT);
  })
  .catch((error) => {
    console.error('Failed to initialize DB', error);
    process.exit(1);
  });
