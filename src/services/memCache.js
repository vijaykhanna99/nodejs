class MemCache {
  constructor(defaultTtlMs = 5 * 60 * 1000) {
    this._store = new Map();
    this._defaultTtl = defaultTtlMs;
  }

  set(key, value, ttlMs = this._defaultTtl) {
    const expiresAt = Date.now() + ttlMs;
    this._store.set(key, { value, expiresAt });
  }

  get(key) {
    const entry = this._store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this._store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  has(key) {
    return this.get(key) !== undefined;
  }

  delete(key) {
    this._store.delete(key);
  }

  clear() {
    this._store.clear();
  }

  size() {
    this._evictExpired();
    return this._store.size;
  }

  _evictExpired() {
    const now = Date.now();
    for (const [key, entry] of this._store) {
      if (now > entry.expiresAt) this._store.delete(key);
    }
  }
}

module.exports = new MemCache(Number(process.env.CACHE_TTL_SECONDS || 300) * 1000);
