const { Router } = require('express');
const prisma = require('../lib/prisma');

const router = Router();

// GET /api/stocks?category=popular|bist30|bist100&q=search
router.get('/', async (req, res, next) => {
  try {
    const { category, q } = req.query;

    const where = {};

    if (category) {
      where.categories = { some: { category } };
    }

    if (q) {
      where.OR = [
        { ticker: { contains: q, mode: 'insensitive' } },
        { name: { contains: q, mode: 'insensitive' } },
      ];
    }

    const stocks = await prisma.stock.findMany({
      where,
      select: {
        id: true,
        ticker: true,
        name: true,
        compliant: true,
        sector: true,
        meta: true,
        audit: true,
      },
      orderBy: { ticker: 'asc' },
    });

    res.json(stocks);
  } catch (err) {
    next(err);
  }
});

// GET /api/stocks/stats
router.get('/stats', async (req, res, next) => {
  try {
    const [totalStocks, compliantStocks] = await Promise.all([
      prisma.stock.count(),
      prisma.stock.count({ where: { compliant: true } }),
    ]);

    res.json({
      totalStocks,
      compliantStocks,
      complianceRatio: totalStocks > 0 ? Math.round((compliantStocks / totalStocks) * 100) : 0,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/stocks/:ticker
router.get('/:ticker', async (req, res, next) => {
  try {
    const stock = await prisma.stock.findUnique({
      where: { ticker: req.params.ticker.toUpperCase() },
      include: {
        ratios: true,
        categories: true,
        similarTo: {
          include: {
            similarStock: {
              select: { ticker: true, name: true },
            },
          },
        },
      },
    });

    if (!stock) {
      return res.status(404).json({ error: 'Hisse bulunamadı' });
    }

    const result = {
      ...stock,
      similar: stock.similarTo.map((s) => ({
        ticker: s.similarStock.ticker,
        name: s.similarStock.name,
      })),
    };
    delete result.similarTo;
    delete result.similarOf;

    res.json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
