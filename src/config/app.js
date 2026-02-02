'use strict';
// app.js

// feat
const EVENT_14 = 'feat_event_14';
function emit14(emitter, data) {{ emitter.emit(EVENT_14, data); }}
module.exports = {{ EVENT_14, emit14 }};

// fix
const EVENT_34 = 'fix_event_34';
function emit34(emitter, data) {{ emitter.emit(EVENT_34, data); }}
module.exports = {{ EVENT_34, emit34 }};

