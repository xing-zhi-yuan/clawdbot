import express from 'express';
import botRoutes from './bot.js';
import authRoutes from './auth.js';

const router = express.Router();

router.use('/bot', botRoutes);
router.use('/auth', authRoutes);

export default router;
