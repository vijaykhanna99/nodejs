const { store } = require('../config/db');

// Tracks revoked JTIs so tokens can be invalidated before expiry
const revokedTokens = new Set();

class Token {
  static revoke(jti) {
    revokedTokens.add(jti);
  }

  static isRevoked(jti) {
    return revokedTokens.has(jti);
  }

  static clear() {
    revokedTokens.clear();
  }
}

module.exports = Token;
