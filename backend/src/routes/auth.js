const { Router } = require('express');
const { z } = require('zod');
const prisma = require('../lib/prisma');
const { generateToken, hashToken } = require('../lib/token');
const { sendMagicLink } = require('../services/email');
const validate = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const rateLimiter = require('../middleware/rateLimiter');
const config = require('../config');

const router = Router();

// POST /api/auth/magic-link
const magicLinkSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi girin'),
});

router.post('/magic-link', rateLimiter.auth, validate(magicLinkSchema), async (req, res, next) => {
  try {
    const { email } = req.body;

    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await prisma.user.create({ data: { email } });
    }

    // Invalidate previous unused magic links
    await prisma.magicLink.updateMany({
      where: { userId: user.id, usedAt: null },
      data: { usedAt: new Date() },
    });

    const rawToken = generateToken();
    const hashed = hashToken(rawToken);

    await prisma.magicLink.create({
      data: {
        token: hashed,
        userId: user.id,
        expiresAt: new Date(Date.now() + config.magicLinkExpiry),
      },
    });

    const link = `${config.magicLinkUrl}?token=${rawToken}`;

    // Log magic link in development for easy testing
    if (process.env.NODE_ENV !== 'production') {
      console.log(`\n[DEV] Magic link for ${email}:\n${link}\n`);
    }

    try {
      await sendMagicLink(email, link);
    } catch (emailErr) {
      if (process.env.NODE_ENV !== 'production') {
        console.log('[DEV] Email sending failed (check SMTP config). Use the link above.');
      } else {
        throw emailErr;
      }
    }

    res.json({ message: 'Giriş bağlantısı e-posta adresinize gönderildi' });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/verify?token=...
router.get('/verify', rateLimiter.auth, async (req, res, next) => {
  try {
    const { token } = req.query;
    if (!token || typeof token !== 'string' || token.length > 128) {
      return res.status(400).json({ error: 'Token geçersiz' });
    }

    const hashed = hashToken(token);
    const magicLink = await prisma.magicLink.findUnique({
      where: { token: hashed },
      include: { user: true },
    });

    if (!magicLink || magicLink.usedAt || magicLink.expiresAt < new Date()) {
      return res.status(400).json({ error: 'Bağlantı geçersiz veya süresi dolmuş' });
    }

    // Mark magic link as used
    await prisma.magicLink.update({
      where: { id: magicLink.id },
      data: { usedAt: new Date() },
    });

    // Create session
    const sessionToken = generateToken();
    const sessionHashed = hashToken(sessionToken);

    await prisma.session.create({
      data: {
        token: sessionHashed,
        userId: magicLink.userId,
        expiresAt: new Date(Date.now() + config.cookieMaxAge),
      },
    });

    res.cookie('session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: config.cookieMaxAge,
      path: '/',
    });

    res.json({
      user: {
        id: magicLink.user.id,
        email: magicLink.user.email,
        name: magicLink.user.name,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
  res.json({
    user: {
      id: req.user.id,
      email: req.user.email,
      name: req.user.name,
    },
  });
});

// POST /api/auth/logout
router.post('/logout', requireAuth, async (req, res, next) => {
  try {
    await prisma.session.delete({ where: { id: req.sessionId } });
    res.clearCookie('session', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });
    res.json({ message: 'Çıkış yapıldı' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
