const express = require('express');
const router = express.Router();
const ledgerController = require('../controllers/ledgerController');

// Ledger API routes
router.post('/store', ledgerController.storeTransaction);
router.get('/all', ledgerController.getAllTransactions);
router.get('/network', ledgerController.getNetworkEntities);
router.get('/validate', ledgerController.validateChain);

module.exports = router;
