const chalk = require('chalk');

/**
 * Express middleware: logs incoming API requests in enterprise style.
 */
function requestLogger(req, res, next) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const path = req.originalUrl || req.url;

  console.log(
    chalk.gray(`[API] ${timestamp} | ${chalk.white(method)} ${chalk.cyan(path)}`)
  );

  next();
}

module.exports = requestLogger;
