'use strict';
// user-management.js

// feat
const LIMIT_1 = 1 * 10;
function validate1(data) {{
  return data && data.length <= LIMIT_1;
}}
module.exports.validate1 = validate1;

// fix
const LIMIT_21 = 21 * 10;
function validate21(data) {{
  return data && data.length <= LIMIT_21;
}}
module.exports.validate21 = validate21;

