try { require('dotenv/config'); } catch {}

const config = {
  port: parseInt(process.env.PORT, 10) || 4000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  sessionSecret: process.env.SESSION_SECRET || 'change-me-in-production',
  magicLinkUrl: process.env.MAGIC_LINK_URL || 'http://localhost:5173/auth/verify',
  cookieMaxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
  magicLinkExpiry: 15 * 60 * 1000, // 15 minutes
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    auth: {
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASS || '',
    },
    from: process.env.SMTP_FROM || 'noreply@katilimhisseleri.com',
  },
};

module.exports = config;
