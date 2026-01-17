const express = require('express');
const DocumentController = require('../controllers/DocumentCtrl');
const router = express.Router();

router.post('/upload', DocumentController.uploadMiddleware, DocumentController.uploadDocument);
router.get('/secure-file', DocumentController.getDocument);
router.post('/generate-pdf', DocumentController.generatePdf);

module.exports = router;