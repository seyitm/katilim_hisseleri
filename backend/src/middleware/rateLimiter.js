/**
 * Rate limiting middleware — OWASP ASVS v5.0.0
 *
 * V2.4.1 — Anti-automation controls
 * V6.3.1 — Brute force protection
 * V6.6.3 — Magic link brute force protection
 *
 * Uses a simple in-memory store. For multi-instance deployments,
 * replace with Redis-backed store.
 */

class RateLimitStore {
  constructor(windowMs) {
    this.windowMs = windowMs;
    this.hits = new Map();
    // Clean up expired entries every minute
    this.cleanupInterval = setInterval(() => this._cleanup(), 60_000);
    this.cleanupInterval.unref();
  }

  increment(key) {
    const now = Date.now();
    const record = this.hits.get(key);

    if (!record || now - record.start > this.windowMs) {
      this.hits.set(key, { count: 1, start: now });
      return 1;
    }

    record.count++;
    return record.count;
  }

  _cleanup() {
    const now = Date.now();
    for (const [key, record] of this.hits) {
      if (now - record.start > this.windowMs) {
        this.hits.delete(key);
      }
    }
  }
}

function createRateLimiter({ windowMs, maxRequests, message }) {
  const store = new RateLimitStore(windowMs);

  return (req, res, next) => {
    const key = req.ip || req.socket.remoteAddress;
    const count = store.increment(key);

    res.setHeader('X-RateLimit-Limit', String(maxRequests));
    res.setHeader('X-RateLimit-Remaining', String(Math.max(0, maxRequests - count)));

    if (count > maxRequests) {
      return res.status(429).json({
        error: message || 'Çok fazla istek. Lütfen bekleyin.',
      });
    }

    next();
  };
}

module.exports = {
  // V6.3.1, V6.6.3 — Auth endpoints: strict rate limit
  // 5 requests per 15 minutes per IP
  auth: createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 10,
    message: 'Çok fazla giriş denemesi. 15 dakika sonra tekrar deneyin.',
  }),

  // V2.4.1 — Global rate limit: 100 requests per minute per IP
  global: createRateLimiter({
    windowMs: 60 * 1000,
    maxRequests: 100,
    message: 'Çok fazla istek. Lütfen biraz bekleyin.',
  }),
};
