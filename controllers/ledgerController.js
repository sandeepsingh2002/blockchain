const chalk = require('chalk');
const blockchain = require('../blockchain/Blockchain');
const terminalUI = require('../utils/terminalUI');

/**
 * GET / - Network status overview
 */
async function getNetworkStatus(req, res) {
  const entities = await blockchain.getNetworkEntities();

  res.json({
    status: 'Blockchain Network Active',
    network: 'Commodity Ledger Chain',
    activeNodes: entities.filter((e) => e.nodeStatus === 'ACTIVE').length,
  });
}

/**
 * POST /api/ledger/store - Hash payload and append to ledger
 */
async function storeTransaction(req, res) {
  try {
    const { entity, payload } = req.body;

    if (!entity || payload === undefined || payload === null) {
      return res.status(400).json({
        success: false,
        message: 'Request must include "entity" and "payload"',
      });
    }

    // Payload must be a string (JSON string from upstream system)
    const payloadString =
      typeof payload === 'string' ? payload : JSON.stringify(payload);

    const transaction = await blockchain.addTransaction(entity, payloadString);

    terminalUI.logTransactionFlow({
      entity,
      blockNumber: transaction.blockNumber,
      hash: transaction.hash,
    });

    return res.status(201).json({
      success: true,
      message: 'Transaction added to ledger',
      transaction,
    });
  } catch (error) {
    console.error('[LEDGER] Store transaction error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to store transaction',
      error: error.message,
    });
  }
}

/**
 * GET /api/ledger/all - Return all ledger records
 */
async function getAllTransactions(req, res) {
  const transactions = await blockchain.getAllTransactions();

  res.json({
    success: true,
    count: transactions.length,
    transactions,
  });
}

/**
 * GET /api/ledger/network - Return active network entities
 */
async function getNetworkEntities(req, res) {
  const entities = await blockchain.getNetworkEntities();

  res.json({
    success: true,
    network: 'Commodity Ledger Chain',
    entities,
  });
}

/**
 * GET /api/ledger/validate - Validate chain integrity
 */
async function validateChain(req, res) {
  const result = await blockchain.validateChain();

  if (result.valid) {
    terminalUI.logValidation('Chain integrity verified — all blocks valid');
  } else {
    terminalUI.logValidation('Chain validation failed');
    console.log(chalk.red('[VALIDATION] Errors:', result.errors));
  }

  res.json({
    valid: result.valid,
    ...(result.errors && { errors: result.errors }),
  });
}

module.exports = {
  getNetworkStatus,
  storeTransaction,
  getAllTransactions,
  getNetworkEntities,
  validateChain,
};
