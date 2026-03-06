const { Router } = require('express');
const { z } = require('zod');
const prisma = require('../lib/prisma');
const validate = require('../middleware/validate');

const router = Router();

// POST /api/newsletter/subscribe
const subscribeSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi girin'),
});

router.post('/subscribe', validate(subscribeSchema), async (req, res, next) => {
  try {
    const { email } = req.body;

    const existing = await prisma.newsletterSubscription.findUnique({ where: { email } });

    if (existing) {
      if (existing.status === 'active') {
        return res.json({ message: 'Zaten abone olunmuş' });
      }
      // Re-subscribe
      await prisma.newsletterSubscription.update({
        where: { id: existing.id },
        data: { status: 'active', unsubscribedAt: null, subscribedAt: new Date() },
      });
      return res.json({ message: 'Tekrar abone olundu' });
    }

    await prisma.newsletterSubscription.create({ data: { email } });
    res.status(201).json({ message: 'Bülten aboneliğiniz başarıyla oluşturuldu' });
  } catch (err) {
    next(err);
  }
});

// POST /api/newsletter/unsubscribe
router.post('/unsubscribe', validate(subscribeSchema), async (req, res, next) => {
  try {
    const { email } = req.body;

    const existing = await prisma.newsletterSubscription.findUnique({ where: { email } });
    if (!existing || existing.status === 'unsubscribed') {
      return res.status(404).json({ error: 'Aktif abonelik bulunamadı' });
    }

    await prisma.newsletterSubscription.update({
      where: { id: existing.id },
      data: { status: 'unsubscribed', unsubscribedAt: new Date() },
    });

    res.json({ message: 'Abonelik iptal edildi' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
