import { Router } from 'express';
import { body, param } from 'express-validator';
import { organizationController } from '../controllers/organizationController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  validate([
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('sport').trim().notEmpty().withMessage('Sport is required'),
    body('country').trim().notEmpty().withMessage('Country is required'),
  ]),
  organizationController.create
);

router.get('/', organizationController.getAll);

router.get(
  '/:id',
  validate([param('id').isUUID()]),
  organizationController.getOne
);

router.put(
  '/:id',
  validate([param('id').isUUID()]),
  organizationController.update
);

router.delete(
  '/:id',
  validate([param('id').isUUID()]),
  organizationController.delete
);

router.post(
  '/:id/members',
  validate([
    param('id').isUUID(),
    body('userId').isUUID(),
    body('role').isIn(['ADMIN', 'COACH', 'PLAYER', 'PARENT', 'VOLUNTEER', 'STAFF']),
  ]),
  organizationController.addMember
);

router.delete(
  '/:id/members/:memberId',
  validate([param('id').isUUID(), param('memberId').isUUID()]),
  organizationController.removeMember
);

export default router;
