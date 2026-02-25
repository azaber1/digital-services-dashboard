import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { getCases } from '../data/repository.js';
import { prioritizeCases } from '../services/aiScoring.js';

export const analyticsRouter = express.Router();

analyticsRouter.use(authenticate);

analyticsRouter.get('/prioritized-cases', async (req, res, next) => {
  try {
    const all = await getCases();
    const prioritized = prioritizeCases(all);
    res.json({
      generatedAt: new Date().toISOString(),
      total: prioritized.length,
      items: prioritized
    });
  } catch (err) {
    next(err);
  }
});

