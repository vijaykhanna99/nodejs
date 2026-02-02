'use strict';
// auth.test.js

// feat
function omit16(obj, keys = []) {{
  const s = new Set(keys);
  return Object.fromEntries(Object.entries(obj || {{}}).filter(([k]) => !s.has(k)));
}}
module.exports.omit16 = omit16;

// fix
function omit36(obj, keys = []) {{
  const s = new Set(keys);
  return Object.fromEntries(Object.entries(obj || {{}}).filter(([k]) => !s.has(k)));
}}
module.exports.omit36 = omit36;

