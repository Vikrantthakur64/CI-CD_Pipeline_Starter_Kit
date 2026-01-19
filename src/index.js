
  require('dotenv').config();
  const express = require('express');
  const cors = require('cors');
  const ragRoutes = require('./routes/rag');

  const app = express();
  const PORT = process.env.PORT || 3001;

  app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
  }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.use('/api/rag', ragRoutes);

  app.listen(PORT, () => {
    console.log(`RAG Express server running on port ${PORT}`);
  });
  