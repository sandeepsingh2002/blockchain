const path = require('path');
const fs = require('fs-extra');

// Paths to local JSON persistence files
const LEDGER_FILE = path.join(__dirname, 'blockchain.json');
const ENTITIES_FILE = path.join(__dirname, 'entities.json');

/**
 * Ledger handles reading/writing blockchain transactions and network entities.
 */
class Ledger {
  /**
   * Ensures blockchain.json exists; creates empty array if missing.
   */
  async ensureLedgerFile() {
    await fs.ensureFile(LEDGER_FILE);
    const exists = await fs.pathExists(LEDGER_FILE);
    if (!exists) {
      await fs.writeJson(LEDGER_FILE, []);
      return;
    }

    const content = await fs.readFile(LEDGER_FILE, 'utf8');
    if (!content || content.trim() === '') {
      await fs.writeJson(LEDGER_FILE, []);
    }
  }

  /**
   * Loads all transactions from local ledger storage.
   * @returns {Promise<Array>} Array of transaction records
   */
  async loadTransactions() {
    await this.ensureLedgerFile();
    const data = await fs.readJson(LEDGER_FILE);
    return Array.isArray(data) ? data : [];
  }

  /**
   * Persists full transaction list to blockchain.json.
   * @param {Array} transactions - Ledger records to save
   */
  async saveTransactions(transactions) {
    await fs.writeJson(LEDGER_FILE, transactions, { spaces: 2 });
  }

  /**
   * Appends a single transaction to the ledger file.
   * @param {object} transaction - New transaction record
   * @returns {Promise<object>} Saved transaction
   */
  async appendTransaction(transaction) {
    const transactions = await this.loadTransactions();
    transactions.push(transaction);
    await this.saveTransactions(transactions);
    return transaction;
  }

  /**
   * Returns hash of the last block, or genesis placeholder for first block.
   * @returns {Promise<string>} Previous block hash
   */
  async getLastHash() {
    const transactions = await this.loadTransactions();
    if (transactions.length === 0) {
      return '0'.repeat(64); // Genesis previous hash
    }
    return transactions[transactions.length - 1].hash;
  }

  /**
   * Returns next block number (1-based).
   * @returns {Promise<number>}
   */
  async getNextBlockNumber() {
    const transactions = await this.loadTransactions();
    return transactions.length + 1;
  }

  /**
   * Loads network entities from entities.json.
   * @returns {Promise<Array>}
   */
  async loadEntities() {
    await fs.ensureFile(ENTITIES_FILE);
    const data = await fs.readJson(ENTITIES_FILE);
    return Array.isArray(data) ? data : [];
  }

  /**
   * Saves entities and updates lastActive timestamps on startup.
   * @param {Array} entities - Network entity nodes
   */
  async saveEntities(entities) {
    await fs.writeJson(ENTITIES_FILE, entities, { spaces: 2 });
  }

  /**
   * Marks all entities as ACTIVE with current lastActive timestamp.
   */
  async initializeEntitiesOnStartup() {
    const entities = await this.loadEntities();
    const now = new Date().toISOString();

    const updated = entities.map((entity) => ({
      ...entity,
      nodeStatus: 'ACTIVE',
      lastActive: now,
    }));

    await this.saveEntities(updated);
    return updated;
  }
}

module.exports = new Ledger();
