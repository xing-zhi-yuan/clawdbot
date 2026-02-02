import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import * as botController from '../controllers/bot.js';

const router = express.Router();

router.get('/status', botController.getStatus);
router.post('/send', authMiddleware, botController.sendMessage);
router.get('/messages', authMiddleware, botController.getMessages);
router.post('/auto-reply', authMiddleware, botController.addAutoReply);
router.delete('/auto-reply/:pattern', authMiddleware, botController.removeAutoReply);

export default router;
