import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../config/database';
import { NotFoundError } from '../utils/errors';

export class EventController {
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const event = await prisma.event.create({
        data: req.body,
        include: {
          homeTeam: true,
          awayTeam: true,
          facility: true,
        },
      });

      // TODO: Send notifications to team members

      res.status(201).json({
        success: true,
        data: event,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId, teamId, type, startDate, endDate } = req.query;

      const events = await prisma.event.findMany({
        where: {
          organizationId: organizationId as string,
          ...(teamId && {
            OR: [
              { homeTeamId: teamId as string },
              { awayTeamId: teamId as string },
            ],
          }),
          ...(type && { type: type as any }),
          ...(startDate && endDate && {
            startTime: {
              gte: new Date(startDate as string),
              lte: new Date(endDate as string),
            },
          }),
        },
        include: {
          homeTeam: {
            select: {
              id: true,
              name: true,
              logo: true,
            },
          },
          awayTeam: {
            select: {
              id: true,
              name: true,
              logo: true,
            },
          },
          facility: true,
          gameResult: true,
          _count: {
            select: {
              rsvps: true,
              attendance: true,
            },
          },
        },
        orderBy: {
          startTime: 'asc',
        },
      });

      res.json({
        success: true,
        data: events,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const event = await prisma.event.findUnique({
        where: { id },
        include: {
          homeTeam: true,
          awayTeam: true,
          facility: true,
          gameResult: true,
          rsvps: true,
          attendance: {
            include: {
              user: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  avatar: true,
                },
              },
            },
          },
          volunteers: {
            include: {
              user: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                },
              },
            },
          },
        },
      });

      if (!event) {
        throw new NotFoundError('Event not found');
      }

      res.json({
        success: true,
        data: event,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const event = await prisma.event.update({
        where: { id },
        data: req.body,
      });

      res.json({
        success: true,
        data: event,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      await prisma.event.delete({
        where: { id },
      });

      res.json({
        success: true,
        message: 'Event deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  async createRSVP(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status, note } = req.body;

      const rsvp = await prisma.rSVP.upsert({
        where: {
          eventId_userId: {
            eventId: id,
            userId: req.user!.id,
          },
        },
        update: { status, note },
        create: {
          eventId: id,
          userId: req.user!.id,
          status,
          note,
        },
      });

      res.json({
        success: true,
        data: rsvp,
      });
    } catch (error) {
      next(error);
    }
  }

  async recordAttendance(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { userId, teamId, status, note } = req.body;

      const attendance = await prisma.attendance.upsert({
        where: {
          eventId_userId: {
            eventId: id,
            userId: userId || req.user!.id,
          },
        },
        update: {
          status,
          note,
          checkInAt: status === 'PRESENT' ? new Date() : undefined,
        },
        create: {
          eventId: id,
          userId: userId || req.user!.id,
          teamId,
          status,
          note,
          checkInAt: status === 'PRESENT' ? new Date() : undefined,
        },
      });

      res.json({
        success: true,
        data: attendance,
      });
    } catch (error) {
      next(error);
    }
  }

  async recordGameResult(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { homeScore, awayScore, overtime, forfeit, notes, stats } = req.body;

      const result = await prisma.gameResult.upsert({
        where: { eventId: id },
        update: { homeScore, awayScore, overtime, forfeit, notes, stats },
        create: {
          eventId: id,
          homeScore,
          awayScore,
          overtime: overtime || false,
          forfeit: forfeit || false,
          notes,
          stats,
        },
      });

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export const eventController = new EventController();
