const CryptoJS = require('crypto-js');

// Custom network salt for SHA256 hashing (simulated enterprise network)
const NETWORK_SALT = 'NIKHIL_BLOCKCHAIN_NETWORK';

/**
 * Generates SHA256 hash of payload with network salt.
 * @param {string} payload - JSON string or raw payload to hash
 * @returns {string} Hex-encoded SHA256 hash
 */
function generateHash(payload) {
  const saltedInput = `${payload}${NETWORK_SALT}`;
  return CryptoJS.SHA256(saltedInput).toString(CryptoJS.enc.Hex);
}

/**
 * Recomputes hash for chain validation.
 * @param {string} payload - Original payload string
 * @returns {string} Expected hash
 */
function verifyHash(payload) {
  return generateHash(payload);
}

module.exports = {
  generateHash,
  verifyHash,
  NETWORK_SALT,
};
