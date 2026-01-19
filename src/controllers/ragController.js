
  const express = require('express');
  const multer = require('multer');
  const { queryRAG, uploadDocument, clearDocuments } = require('../controllers/ragController');

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }
  });

  const router = express.Router();

  router.post('/query', queryRAG);
  router.post('/documents', upload.single('file'), uploadDocument);
  router.delete('/documents', clearDocuments);

  module.exports = router;
  