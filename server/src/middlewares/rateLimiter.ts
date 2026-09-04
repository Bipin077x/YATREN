import rateLimit from 'express-rate-limit';

/**
 * Global rate limiter to protect against generic DDoS and scraping.
 * Limits to 500 requests per IP every 15 minutes.
 */
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  limit: 500, 
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests from this IP, please try again after 15 minutes'
    }
  },
  standardHeaders: 'draft-7', 
  legacyHeaders: false, 
});

/**
 * Strict rate limiter for Authentication endpoints to prevent Brute Force.
 * Limits to 10 requests per IP every 15 minutes.
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  limit: 10, 
  message: {
    success: false,
    error: {
      code: 'AUTH_RATE_LIMIT_EXCEEDED',
      message: 'Too many authentication attempts, please try again later'
    }
  },
  standardHeaders: 'draft-7', 
  legacyHeaders: false, 
});

/**
 * AI/Expensive endpoint rate limiter to prevent cost exhaustion attacks.
 * Limits to 5 requests per IP every 15 minutes.
 */
export const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  limit: 5, 
  message: {
    success: false,
    error: {
      code: 'AI_RATE_LIMIT_EXCEEDED',
      message: 'AI usage limit reached. Please try again later.'
    }
  },
  standardHeaders: 'draft-7', 
  legacyHeaders: false, 
});
