const chalk = require('chalk');

/**
 * Prints the blockchain network startup banner.
 */
function printStartupBanner() {
  console.log(chalk.cyan('\n=================================================='));
  console.log(chalk.cyan.bold('  COMMODITY BLOCKCHAIN NETWORK INITIALIZING'));
  console.log(chalk.cyan('==================================================\n'));
}

/**
 * Prints network-ready footer banner.
 */
function printReadyBanner() {
  console.log(chalk.green('\n=================================================='));
  console.log(chalk.green.bold('  BLOCKCHAIN NETWORK READY'));
  console.log(chalk.green('==================================================\n'));
}

/**
 * Logs entity node connection to the network.
 * @param {string} entityName - Display name of the entity node
 */
function logEntityConnected(entityName) {
  console.log(chalk.blue(`[NETWORK] ${entityName} Connected`));
}

/**
 * Logs boot sequence messages.
 * @param {string} message - Boot log message
 */
function logBoot(message) {
  console.log(chalk.yellow(`[BOOT] ${message}`));
}

/**
 * Logs ledger-related messages.
 * @param {string} message - Ledger log message
 */
function logLedger(message) {
  console.log(chalk.magenta(`[LEDGER] ${message}`));
}

/**
 * Logs network configuration messages.
 * @param {string} message - Network log message
 */
function logNetwork(message) {
  console.log(chalk.blue(`[NETWORK] ${message}`));
}

/**
 * Prints transaction processing logs when a new record is stored.
 * @param {object} options - Transaction log details
 */
function logTransactionFlow(options) {
  const { entity, blockNumber, hash } = options;

  console.log(chalk.cyan('\n--------------------------------------------------'));
  console.log(chalk.cyan.bold('  NEW LEDGER TRANSACTION RECEIVED'));
  console.log(chalk.cyan('--------------------------------------------------\n'));

  console.log(chalk.white(`[ENTITY] ${entity} Node`));
  console.log(chalk.yellow('[HASHING] Generating SHA256 Hash...'));
  console.log(chalk.green('[HASHING] Hash Generated Successfully'));
  console.log(chalk.green('[VALIDATION] Previous Block Verified'));
  console.log(chalk.cyan(`[BLOCK] Block #${blockNumber} Created`));
  console.log(chalk.magenta('[LEDGER] Transaction Stored Successfully\n'));
  console.log(chalk.gray('Hash:'));
  console.log(chalk.whiteBright(`${hash.substring(0, 10)}...\n`));
  console.log(chalk.cyan('--------------------------------------------------\n'));
}

/**
 * Logs hashing step during validation.
 * @param {string} message - Hashing log message
 */
function logHashing(message) {
  console.log(chalk.yellow(`[HASHING] ${message}`));
}

/**
 * Logs validation step.
 * @param {string} message - Validation log message
 */
function logValidation(message) {
  console.log(chalk.green(`[VALIDATION] ${message}`));
}

module.exports = {
  printStartupBanner,
  printReadyBanner,
  logEntityConnected,
  logBoot,
  logLedger,
  logNetwork,
  logTransactionFlow,
  logHashing,
  logValidation,
};
