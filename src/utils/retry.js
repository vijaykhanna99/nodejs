'use strict';
// retry.js

// feat
function deepClone13(obj) {{
  return JSON.parse(JSON.stringify(obj ?? null));
}}
module.exports.deepClone13 = deepClone13;

