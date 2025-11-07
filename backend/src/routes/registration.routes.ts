import { Router } from 'express';
import { body, param } from 'express-validator';
import { registrationController } from '../controllers/registrationController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.post(
  '/forms',
  validate([
    body('organizationId').isUUID(),
    body('title').trim().notEmpty(),
    body('openDate').isISO8601(),
    body('closeDate').isISO8601(),
  ]),
  registrationController.createForm
);

router.get('/forms', registrationController.getForms);

router.get(
  '/forms/:id',
  validate([param('id').isUUID()]),
  registrationController.getForm
);

router.post(
  '/',
  validate([
    body('formId').isUUID(),
    body('data').isObject(),
  ]),
  registrationController.submitRegistration
);

router.get('/my-registrations', registrationController.getMyRegistrations);

router.patch(
  '/:id/status',
  validate([
    param('id').isUUID(),
    body('status').isIn(['PENDING', 'APPROVED', 'REJECTED', 'WAITLISTED']),
  ]),
  registrationController.updateRegistrationStatus
);

export default router;
