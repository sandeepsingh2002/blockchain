const express = require('express');
const cors = require('cors');
const chalk = require('chalk');

const requestLogger = require('./middleware/logger');
const ledgerRoutes = require('./routes/ledgerRoutes');
const ledgerController = require('./controllers/ledgerController');
const blockchain = require('./blockchain/Blockchain');
const ledger = require('./blockchain/Ledger');
const terminalUI = require('./utils/terminalUI');

const PORT = 8002;
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Routes
app.get('/', ledgerController.getNetworkStatus);
app.use('/api/ledger', ledgerRoutes);

/**
 * Boot sequence: initialize ledger, entities, and print enterprise-style logs.
 */
async function bootNetwork() {
  terminalUI.printStartupBanner();
  terminalUI.logBoot('Starting Ledger Node...');

  await ledger.ensureLedgerFile();

  const entities = await blockchain.initializeNetwork();
  entities.forEach((entity) => {
    terminalUI.logEntityConnected(entity.name);
  });

  const blockCount = await blockchain.getBlockCount();
  terminalUI.logLedger('Blockchain Ledger Loaded');
  terminalUI.logLedger(`Total Blocks: ${blockCount}`);
  terminalUI.logNetwork('Peer Validation Enabled');
  terminalUI.logNetwork('Smart Ledger Active');

  terminalUI.printReadyBanner();
}

// Start server after network initialization
bootNetwork()
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(
        chalk.greenBright(
          `[SERVER] Commodity Ledger Node listening on http://localhost:${PORT}`
        )
      );
      console.log(
        chalk.gray('[SERVER] POST /api/ledger/store to submit transactions\n')
      );
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(
          chalk.red(
            `\n[SERVER] Port ${PORT} is already in use. Another instance may be running.`
          )
        );
        console.error(
          chalk.yellow(
            `[SERVER] Stop it with: Get-NetTCPConnection -LocalPort ${PORT} | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }`
          )
        );
        console.error(
          chalk.gray('[SERVER] Or close the other terminal running npm start.\n')
        );
        process.exit(1);
      }
      throw err;
    });
  })
  .catch((err) => {
    console.error(chalk.red('[BOOT] Failed to initialize network:'), err);
    process.exit(1);
  });

module.exports = app;
