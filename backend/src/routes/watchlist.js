const { Router } = require('express');
const { z } = require('zod');
const prisma = require('../lib/prisma');
const { requireAuth } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = Router();

// All watchlist routes require auth
router.use(requireAuth);

// GET /api/watchlist
router.get('/', async (req, res, next) => {
  try {
    const items = await prisma.watchlist.findMany({
      where: { userId: req.user.id },
      include: {
        stock: {
          select: {
            ticker: true,
            name: true,
            compliant: true,
            sector: true,
            meta: true,
            audit: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(items.map((item) => ({ id: item.id, ...item.stock, addedAt: item.createdAt })));
  } catch (err) {
    next(err);
  }
});

// POST /api/watchlist
const addSchema = z.object({
  ticker: z.string().min(1).max(10).transform((v) => v.toUpperCase()),
});

router.post('/', validate(addSchema), async (req, res, next) => {
  try {
    const { ticker } = req.body;

    const stock = await prisma.stock.findUnique({ where: { ticker } });
    if (!stock) {
      return res.status(404).json({ error: 'Hisse bulunamadı' });
    }

    const existing = await prisma.watchlist.findUnique({
      where: { userId_stockId: { userId: req.user.id, stockId: stock.id } },
    });
    if (existing) {
      return res.status(409).json({ error: 'Hisse zaten takip listesinde' });
    }

    await prisma.watchlist.create({
      data: { userId: req.user.id, stockId: stock.id },
    });

    res.status(201).json({ message: 'Takip listesine eklendi' });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/watchlist/:ticker
router.delete('/:ticker', async (req, res, next) => {
  try {
    const ticker = req.params.ticker.toUpperCase();
    const stock = await prisma.stock.findUnique({ where: { ticker } });
    if (!stock) {
      return res.status(404).json({ error: 'Hisse bulunamadı' });
    }

    const item = await prisma.watchlist.findUnique({
      where: { userId_stockId: { userId: req.user.id, stockId: stock.id } },
    });
    if (!item) {
      return res.status(404).json({ error: 'Hisse takip listesinde değil' });
    }

    await prisma.watchlist.delete({ where: { id: item.id } });
    res.json({ message: 'Takip listesinden kaldırıldı' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
