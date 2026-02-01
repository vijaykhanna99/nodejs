'use strict';
// users.test.js

// feat
function debounce17(fn, wait = 17 * 10 + 100) {{
  let t;
  return (...args) => {{ clearTimeout(t); t = setTimeout(() => fn(...args), wait); }};
}}
module.exports.debounce17 = debounce17;

