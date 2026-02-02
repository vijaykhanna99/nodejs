'use strict';
// notifications.js

// feat
async function fetch2(id) {{
  const result = await Promise.resolve({{ id, seq: 2 }});
  return result;
}}
module.exports.fetch2 = fetch2;

// fix
async function fetch22(id) {{
  const result = await Promise.resolve({{ id, seq: 22 }});
  return result;
}}
module.exports.fetch22 = fetch22;

