/**
 * Lightweight in-memory sliding-window rate limiter middleware.
 * Uses req.ip (respecting app.set('trust proxy', 1)) without external dependencies.
 */
const createRateLimiter = ({ windowMs = 60 * 1000, max = 30, message = 'Too many requests, please try again later.' } = {}) => {
         const hits = new Map();

         // Periodically prune expired keys to avoid unbounded memory growth
         const pruneInterval = setInterval(() => {
                  const now = Date.now();
                  for (const [key, timestamps] of hits.entries()) {
                           const recent = timestamps.filter((ts) => now - ts < windowMs);
                           if (recent.length === 0) {
                                    hits.delete(key);
                           } else {
                                    hits.set(key, recent);
                           }
                  }
         }, Math.max(windowMs, 60 * 1000));
         if (pruneInterval.unref) pruneInterval.unref();

         return (req, res, next) => {
                  const key = `${req.ip || 'unknown'}:${req.baseUrl}`;
                  const now = Date.now();
                  const timestamps = (hits.get(key) || []).filter((ts) => now - ts < windowMs);

                  if (timestamps.length >= max) {
                           return res.status(429).json({ success: false, message });
                  }

                  timestamps.push(now);
                  hits.set(key, timestamps);
                  return next();
         };
};

module.exports = { createRateLimiter };
