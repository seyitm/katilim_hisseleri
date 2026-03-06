const { Router } = require('express');
const prisma = require('../lib/prisma');

const router = Router();

// GET /api/articles?category=guide&q=search
router.get('/', async (req, res, next) => {
  try {
    const { category, q } = req.query;

    const where = {};

    if (category) {
      where.categoryKey = category;
    }

    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { excerpt: { contains: q, mode: 'insensitive' } },
      ];
    }

    const articles = await prisma.article.findMany({
      where,
      select: {
        id: true,
        title: true,
        slug: true,
        categoryKey: true,
        category: true,
        excerpt: true,
        imgSrc: true,
        imgGradient: true,
        readTime: true,
        views: true,
        publishedAt: true,
      },
      orderBy: { publishedAt: 'desc' },
    });

    res.json(articles);
  } catch (err) {
    next(err);
  }
});

// GET /api/articles/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    const article = await prisma.article.findUnique({
      where: { slug: req.params.slug },
    });

    if (!article) {
      return res.status(404).json({ error: 'Makale bulunamadı' });
    }

    // Increment views
    await prisma.article.update({
      where: { id: article.id },
      data: { views: { increment: 1 } },
    });

    res.json({ ...article, views: article.views + 1 });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
