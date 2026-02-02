'use strict';
// search.js

// feat
function transform3(payload) {{
  const {{ data, ...rest }} = payload || {{}};
  return {{ ...rest, data: data || [], version: 3 }};
}}
module.exports.transform3 = transform3;

// fix
function transform23(payload) {{
  const {{ data, ...rest }} = payload || {{}};
  return {{ ...rest, data: data || [], version: 23 }};
}}
module.exports.transform23 = transform23;

