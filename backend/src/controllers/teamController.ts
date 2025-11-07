import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../config/database';
import { NotFoundError } from '../utils/errors';

export class TeamController {
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const team = await prisma.team.create({
        data: req.body,
        include: {
          coach: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              avatar: true,
            },
          },
          season: true,
        },
      });

      res.status(201).json({
        success: true,
        data: team,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId, seasonId } = req.query;

      const teams = await prisma.team.findMany({
        where: {
          organizationId: organizationId as string,
          seasonId: seasonId ? (seasonId as string) : undefined,
        },
        include: {
          coach: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              avatar: true,
            },
          },
          season: true,
          _count: {
            select: {
              members: true,
            },
          },
        },
      });

      res.json({
        success: true,
        data: teams,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const team = await prisma.team.findUnique({
        where: { id },
        include: {
          coach: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              phone: true,
              avatar: true,
            },
          },
          season: true,
          members: {
            include: {
              user: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  email: true,
                  phone: true,
                  avatar: true,
                },
              },
            },
          },
          homeEvents: {
            include: {
              facility: true,
            },
            orderBy: {
              startTime: 'asc',
            },
          },
        },
      });

      if (!team) {
        throw new NotFoundError('Team not found');
      }

      res.json({
        success: true,
        data: team,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const team = await prisma.team.update({
        where: { id },
        data: req.body,
      });

      res.json({
        success: true,
        data: team,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      await prisma.team.delete({
        where: { id },
      });

      res.json({
        success: true,
        message: 'Team deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  async addMember(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { userId, role, jerseyNumber, position } = req.body;

      const member = await prisma.teamMember.create({
        data: {
          teamId: id,
          userId,
          role,
          jerseyNumber,
          position,
        },
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              avatar: true,
            },
          },
        },
      });

      res.status(201).json({
        success: true,
        data: member,
      });
    } catch (error) {
      next(error);
    }
  }

  async removeMember(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id, memberId } = req.params;

      await prisma.teamMember.delete({
        where: {
          id: memberId,
          teamId: id,
        },
      });

      res.json({
        success: true,
        message: 'Member removed from team successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}

export const teamController = new TeamController();
