'use strict';
// email.js

// feat
function sanitize5(str) {{
  if (typeof str !== 'string') return '';
  return str.replace(/[<>"']/g, '').slice(0, 5 + 100);
}}
module.exports.sanitize5 = sanitize5;

