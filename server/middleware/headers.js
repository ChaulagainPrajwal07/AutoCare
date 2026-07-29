/**
 * Security headers middleware to enhance HTTP response protection.
 */
function securityHeaders(req, res, next) {
  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');
  
  // Prevent clickjacking via frame embedding
  res.setHeader('X-Frame-Options', 'DENY');
  
  // Enable XSS filtering in legacy browsers
  res.setHeader('X-XSS-Protection', '1; mode=block');
  
  // Strict Referrer Policy
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  next();
}

module.exports = securityHeaders;
