/**
 * Security headers middleware — OWASP ASVS v5.0.0
 *
 * V3.4.1 — HSTS (Strict-Transport-Security)
 * V3.4.3 — CSP (Content-Security-Policy)
 * V3.4.4 — X-Content-Type-Options: nosniff
 * V3.4.5 — Referrer-Policy
 * V3.4.6 — frame-ancestors via CSP (replaces X-Frame-Options)
 * V3.4.8 — Cross-Origin-Opener-Policy
 */
function securityHeaders(_req, res, next) {
  // V3.4.1 — HSTS: 1 year, include subdomains
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');

  // V3.4.3 + V3.4.6 — CSP with frame-ancestors
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'"
  );

  // V3.4.4 — Prevent MIME sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // V3.4.5 — Referrer-Policy
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // V3.4.8 — Cross-Origin-Opener-Policy
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');

  // Extra: prevent clickjacking (legacy browsers that don't support CSP frame-ancestors)
  res.setHeader('X-Frame-Options', 'DENY');

  // Disable caching for API responses
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');

  next();
}

module.exports = securityHeaders;
