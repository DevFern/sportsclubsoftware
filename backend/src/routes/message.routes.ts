import { Router } from 'express';
import { body, param } from 'express-validator';
import { messageController } from '../controllers/messageController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  validate([
    body('recipientIds').isArray({ min: 1 }),
    body('recipientIds.*').isUUID(),
    body('body').trim().notEmpty(),
  ]),
  messageController.sendMessage
);

router.get('/inbox', messageController.getInbox);

router.get('/sent', messageController.getSentMessages);

router.get('/unread-count', messageController.getUnreadCount);

router.get(
  '/:id',
  validate([param('id').isUUID()]),
  messageController.getMessage
);

router.patch(
  '/:id/read',
  validate([param('id').isUUID()]),
  messageController.markAsRead
);

export default router;
