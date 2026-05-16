const { v4: uuidv4 } = require('uuid');
const ledger = require('./Ledger');
const { generateHash, verifyHash } = require('../services/hashService');

/**
 * Blockchain simulates enterprise distributed ledger logic:
 * hashing, linking blocks via previousHash, and chain validation.
 */
class Blockchain {
  /**
   * Creates a new transaction from entity + payload string.
   * @param {string} entity - Entity role (e.g. Processor)
   * @param {string} payload - JSON string payload from upstream system
   * @returns {Promise<object>} Saved transaction record
   */
  async addTransaction(entity, payload) {
    const previousHash = await ledger.getLastHash();
    const blockNumber = await ledger.getNextBlockNumber();
    const hash = generateHash(payload);
    const timestamp = new Date().toISOString();

    const transaction = {
      transactionId: uuidv4(),
      timestamp,
      entity,
      originalPayload: payload,
      hash,
      previousHash,
      blockNumber,
      networkValidated: true,
    };

    await ledger.appendTransaction(transaction);
    return transaction;
  }

  /**
   * Returns all ledger transactions.
   * @returns {Promise<Array>}
   */
  async getAllTransactions() {
    return ledger.loadTransactions();
  }

  /**
   * Returns count of blocks in the chain.
   * @returns {Promise<number>}
   */
  async getBlockCount() {
    const transactions = await ledger.loadTransactions();
    return transactions.length;
  }

  /**
   * Validates entire chain: hash integrity and previousHash linkage.
   * @returns {Promise<{ valid: boolean, errors?: Array<string> }>}
   */
  async validateChain() {
    const transactions = await ledger.loadTransactions();

    if (transactions.length === 0) {
      return { valid: true };
    }

    const errors = [];
    let expectedPreviousHash = '0'.repeat(64);

    for (let i = 0; i < transactions.length; i++) {
      const block = transactions[i];
      const index = i + 1;

      // Verify block number sequence
      if (block.blockNumber !== index) {
        errors.push(
          `Block #${index}: invalid blockNumber (expected ${index}, got ${block.blockNumber})`
        );
      }

      // Verify previousHash links to prior block
      if (block.previousHash !== expectedPreviousHash) {
        errors.push(
          `Block #${index}: previousHash mismatch (chain broken at block ${index})`
        );
      }

      // Verify stored hash matches recomputed SHA256 with salt
      const recomputedHash = verifyHash(block.originalPayload);
      if (block.hash !== recomputedHash) {
        errors.push(`Block #${index}: hash integrity check failed`);
      }

      expectedPreviousHash = block.hash;
    }

    return {
      valid: errors.length === 0,
      ...(errors.length > 0 && { errors }),
    };
  }

  /**
   * Loads and returns active network entities.
   * @returns {Promise<Array>}
   */
  async getNetworkEntities() {
    return ledger.loadEntities();
  }

  /**
   * Initializes entities on server boot.
   * @returns {Promise<Array>}
   */
  async initializeNetwork() {
    return ledger.initializeEntitiesOnStartup();
  }
}

module.exports = new Blockchain();
