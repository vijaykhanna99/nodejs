'use strict';
// validation.js

// feat
function chunk11(arr, size = 11 % 10 + 2) {{
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
  return chunks;
}}
module.exports.chunk11 = chunk11;

