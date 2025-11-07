import { Router } from 'express';
import { body, param } from 'express-validator';
import { teamController } from '../controllers/teamController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  validate([
    body('organizationId').isUUID(),
    body('name').trim().notEmpty().withMessage('Name is required'),
  ]),
  teamController.create
);

router.get('/', teamController.getAll);

router.get(
  '/:id',
  validate([param('id').isUUID()]),
  teamController.getOne
);

router.put(
  '/:id',
  validate([param('id').isUUID()]),
  teamController.update
);

router.delete(
  '/:id',
  validate([param('id').isUUID()]),
  teamController.delete
);

router.post(
  '/:id/members',
  validate([
    param('id').isUUID(),
    body('userId').isUUID(),
    body('role').isIn(['PLAYER', 'ASSISTANT_COACH', 'MANAGER']),
  ]),
  teamController.addMember
);

router.delete(
  '/:id/members/:memberId',
  validate([param('id').isUUID(), param('memberId').isUUID()]),
  teamController.removeMember
);

export default router;
