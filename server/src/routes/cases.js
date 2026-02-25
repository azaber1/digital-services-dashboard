import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { getCases, getCaseById, updateCaseStatus } from '../data/repository.js';

export const casesRouter = express.Router();

casesRouter.use(authenticate);

casesRouter.get('/', async (req, res, next) => {
  try {
    const all = await getCases();
    res.json(all);
  } catch (err) {
    next(err);
  }
});

casesRouter.get('/:id', async (req, res, next) => {
  try {
    const item = await getCaseById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: { message: 'Case not found' } });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

casesRouter.patch('/:id/status', authorize(['SUPERVISOR']), async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ error: { message: 'Status is required' } });
    }
    const updated = await updateCaseStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ error: { message: 'Case not found' } });
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

