function encode(str) {
  return Buffer.from(str, 'utf8').toString('base64');
}

function decode(b64) {
  return Buffer.from(b64, 'base64').toString('utf8');
}

function encodeUrl(str) {
  return encode(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeUrl(b64url) {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padding = padded.length % 4 ? '='.repeat(4 - (padded.length % 4)) : '';
  return decode(padded + padding);
}

function encodeObject(obj) {
  return encode(JSON.stringify(obj));
}

function decodeObject(b64) {
  return JSON.parse(decode(b64));
}

module.exports = { encode, decode, encodeUrl, decodeUrl, encodeObject, decodeObject };
