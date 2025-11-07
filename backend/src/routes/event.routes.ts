import { Router } from 'express';
import { body, param } from 'express-validator';
import { eventController } from '../controllers/eventController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  validate([
    body('organizationId').isUUID(),
    body('title').trim().notEmpty(),
    body('type').isIn(['GAME', 'PRACTICE', 'TOURNAMENT', 'MEETING', 'FUNDRAISER', 'SOCIAL', 'OTHER']),
    body('startTime').isISO8601(),
    body('endTime').isISO8601(),
  ]),
  eventController.create
);

router.get('/', eventController.getAll);

router.get(
  '/:id',
  validate([param('id').isUUID()]),
  eventController.getOne
);

router.put(
  '/:id',
  validate([param('id').isUUID()]),
  eventController.update
);

router.delete(
  '/:id',
  validate([param('id').isUUID()]),
  eventController.delete
);

router.post(
  '/:id/rsvp',
  validate([
    param('id').isUUID(),
    body('status').isIn(['ATTENDING', 'NOT_ATTENDING', 'MAYBE', 'NO_RESPONSE']),
  ]),
  eventController.createRSVP
);

router.post(
  '/:id/attendance',
  validate([
    param('id').isUUID(),
    body('status').isIn(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']),
  ]),
  eventController.recordAttendance
);

router.post(
  '/:id/result',
  validate([
    param('id').isUUID(),
    body('homeScore').isInt({ min: 0 }),
    body('awayScore').isInt({ min: 0 }),
  ]),
  eventController.recordGameResult
);

export default router;
