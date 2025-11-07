import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../config/database';
import { NotFoundError, ForbiddenError } from '../utils/errors';

export class OrganizationController {
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const organization = await prisma.organization.create({
        data: {
          ...req.body,
          members: {
            create: {
              userId: req.user!.id,
              role: 'ADMIN',
            },
          },
        },
        include: {
          members: {
            include: {
              user: {
                select: {
                  id: true,
                  email: true,
                  firstName: true,
                  lastName: true,
                  avatar: true,
                },
              },
            },
          },
        },
      });

      res.status(201).json({
        success: true,
        data: organization,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const organizations = await prisma.organization.findMany({
        where: {
          members: {
            some: {
              userId: req.user!.id,
            },
          },
        },
        include: {
          _count: {
            select: {
              members: true,
              teams: true,
              events: true,
            },
          },
        },
      });

      res.json({
        success: true,
        data: organizations,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const organization = await prisma.organization.findUnique({
        where: { id },
        include: {
          members: {
            include: {
              user: {
                select: {
                  id: true,
                  email: true,
                  firstName: true,
                  lastName: true,
                  avatar: true,
                  role: true,
                },
              },
            },
          },
          teams: {
            include: {
              _count: {
                select: {
                  members: true,
                },
              },
            },
          },
          seasons: true,
          facilities: true,
        },
      });

      if (!organization) {
        throw new NotFoundError('Organization not found');
      }

      res.json({
        success: true,
        data: organization,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      // Check if user is admin of organization
      const member = await prisma.organizationMember.findFirst({
        where: {
          organizationId: id,
          userId: req.user!.id,
          role: 'ADMIN',
        },
      });

      if (!member) {
        throw new ForbiddenError('Only organization admins can update');
      }

      const organization = await prisma.organization.update({
        where: { id },
        data: req.body,
      });

      res.json({
        success: true,
        data: organization,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const member = await prisma.organizationMember.findFirst({
        where: {
          organizationId: id,
          userId: req.user!.id,
          role: 'ADMIN',
        },
      });

      if (!member) {
        throw new ForbiddenError('Only organization admins can delete');
      }

      await prisma.organization.delete({
        where: { id },
      });

      res.json({
        success: true,
        message: 'Organization deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  async addMember(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { userId, role } = req.body;

      const member = await prisma.organizationMember.create({
        data: {
          organizationId: id,
          userId,
          role,
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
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

      await prisma.organizationMember.delete({
        where: {
          id: memberId,
          organizationId: id,
        },
      });

      res.json({
        success: true,
        message: 'Member removed successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}

export const organizationController = new OrganizationController();
