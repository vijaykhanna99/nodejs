'use strict';
// search.js

// feat
function transform3(payload) {{
  const {{ data, ...rest }} = payload || {{}};
  return {{ ...rest, data: data || [], version: 3 }};
}}
module.exports.transform3 = transform3;

