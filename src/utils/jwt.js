const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const SECRET = () => process.env.JWT_SECRET || 'dev_secret';
const EXPIRES_IN = () => process.env.JWT_EXPIRES_IN || '7d';

function sign(payload) {
  return jwt.sign({ ...payload, jti: uuidv4() }, SECRET(), { expiresIn: EXPIRES_IN() });
}

function verify(token) {
  return jwt.verify(token, SECRET());
}

function decode(token) {
  return jwt.decode(token);
}

module.exports = { sign, verify, decode };
