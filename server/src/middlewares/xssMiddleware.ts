import { Request, Response, NextFunction } from 'express';
import xss from 'xss';

/**
 * Recursively sanitizes an object by running xss() on all string values.
 * This effectively neuters HTML tags, preventing Stored XSS.
 */
function sanitizeObject(obj: any): any {
  if (obj === null || obj === undefined) {
    return obj;
  }

  if (typeof obj === 'string') {
    return xss(obj);
  }

  if (Array.isArray(obj)) {
    return obj.map(item => sanitizeObject(item));
  }

  if (typeof obj === 'object') {
    const sanitized: any = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        sanitized[key] = sanitizeObject(obj[key]);
      }
    }
    return sanitized;
  }

  return obj;
}

export const xssMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (req.body) req.body = sanitizeObject(req.body);
  
  try {
    if (req.query) req.query = sanitizeObject(req.query);
  } catch(e) {} // Supertest/Node sometimes exposes this as read-only before routing
  
  try {
    if (req.params) req.params = sanitizeObject(req.params);
  } catch(e) {}
  
  next();
};
