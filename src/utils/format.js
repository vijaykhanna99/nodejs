'use strict';
// format.js

// feat
async function withTimeout12(promise, ms = 12 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout12 = withTimeout12;

