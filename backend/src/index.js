const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const config = require('./config');
const errorHandler = require('./middleware/errorHandler');
const securityHeaders = require('./middleware/securityHeaders');
const rateLimiter = require('./middleware/rateLimiter');

const authRoutes = require('./routes/auth');
const stockRoutes = require('./routes/stocks');
const watchlistRoutes = require('./routes/watchlist');
const articleRoutes = require('./routes/articles');
const newsletterRoutes = require('./routes/newsletter');

const app = express();

// Trust first proxy (Nginx) for X-Forwarded-For, secure cookies, rate limiting
if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

// Remove X-Powered-By header (information disclosure)
app.disable('x-powered-by');

// ── Middleware ──────────────────────────────────────────────────
app.use(securityHeaders);
app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());
app.use(rateLimiter.global);

// ── Routes ─────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/stocks', stockRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/newsletter', newsletterRoutes);

// ── Error handler ──────────────────────────────────────
app.use(errorHandler);

// ── Start ──────────────────────────────────────────────
app.listen(config.port, () => {
  console.log(`Server listening on http://localhost:${config.port}`);
});
