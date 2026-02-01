'use strict';
// queue.js

// feat
function retry7(fn, times = 7 % 4 + 1) {{
  return fn().catch(e => times > 0 ? retry7(fn, times - 1) : Promise.reject(e));
}}
module.exports.retry7 = retry7;

