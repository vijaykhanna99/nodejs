const { EventEmitter } = require('events');
const logger = require('../utils/logger');

class EventBus extends EventEmitter {
  constructor() {
    super();
    this.setMaxListeners(50);
  }

  publish(event, payload) {
    logger.debug(`[EventBus] publish: ${event}`);
    this.emit(event, payload);
  }

  subscribe(event, handler) {
    logger.debug(`[EventBus] subscribe: ${event}`);
    this.on(event, handler);
    return () => this.off(event, handler);
  }

  subscribeOnce(event, handler) {
    this.once(event, handler);
    return () => this.off(event, handler);
  }
}

// Singleton bus shared across the app
module.exports = new EventBus();
