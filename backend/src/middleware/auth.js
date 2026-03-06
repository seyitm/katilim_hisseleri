const prisma = require('../lib/prisma');
const { hashToken } = require('../lib/token');

async function requireAuth(req, res, next) {
  const sessionToken = req.cookies?.session;
  if (!sessionToken) {
    return res.status(401).json({ error: 'Oturum bulunamadı' });
  }

  const hashed = hashToken(sessionToken);
  const session = await prisma.session.findUnique({
    where: { token: hashed },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) {
    if (session) {
      await prisma.session.delete({ where: { id: session.id } });
    }
    return res.status(401).json({ error: 'Oturum süresi dolmuş' });
  }

  req.user = session.user;
  req.sessionId = session.id;
  next();
}

async function optionalAuth(req, _res, next) {
  const sessionToken = req.cookies?.session;
  if (!sessionToken) return next();

  const hashed = hashToken(sessionToken);
  const session = await prisma.session.findUnique({
    where: { token: hashed },
    include: { user: true },
  });

  if (session && session.expiresAt > new Date()) {
    req.user = session.user;
    req.sessionId = session.id;
  }
  next();
}

module.exports = { requireAuth, optionalAuth };
