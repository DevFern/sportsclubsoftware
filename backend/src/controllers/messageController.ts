import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../config/database';
import { NotFoundError } from '../utils/errors';

export class MessageController {
  async sendMessage(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { recipientIds, subject, body, priority } = req.body;

      const message = await prisma.message.create({
        data: {
          senderId: req.user!.id,
          subject,
          body,
          priority: priority || 'NORMAL',
          recipients: {
            create: recipientIds.map((userId: string) => ({
              userId,
            })),
          },
        },
        include: {
          sender: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              avatar: true,
            },
          },
          recipients: {
            include: {
              user: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  email: true,
                },
              },
            },
          },
        },
      });

      // TODO: Send email notifications
      // TODO: Send push notifications via Socket.IO

      res.status(201).json({
        success: true,
        data: message,
      });
    } catch (error) {
      next(error);
    }
  }

  async getInbox(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { page = 1, limit = 20, unreadOnly } = req.query;

      const skip = (Number(page) - 1) * Number(limit);

      const where = {
        userId: req.user!.id,
        ...(unreadOnly === 'true' && { read: false }),
      };

      const [messages, total] = await Promise.all([
        prisma.messageRecipient.findMany({
          where,
          include: {
            message: {
              include: {
                sender: {
                  select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    avatar: true,
                  },
                },
              },
            },
          },
          orderBy: {
            message: {
              createdAt: 'desc',
            },
          },
          skip,
          take: Number(limit),
        }),
        prisma.messageRecipient.count({ where }),
      ]);

      res.json({
        success: true,
        data: {
          messages,
          pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit)),
          },
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getSentMessages(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { page = 1, limit = 20 } = req.query;

      const skip = (Number(page) - 1) * Number(limit);

      const [messages, total] = await Promise.all([
        prisma.message.findMany({
          where: {
            senderId: req.user!.id,
          },
          include: {
            recipients: {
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
          orderBy: {
            createdAt: 'desc',
          },
          skip,
          take: Number(limit),
        }),
        prisma.message.count({
          where: {
            senderId: req.user!.id,
          },
        }),
      ]);

      res.json({
        success: true,
        data: {
          messages,
          pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit)),
          },
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getMessage(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const messageRecipient = await prisma.messageRecipient.findFirst({
        where: {
          messageId: id,
          userId: req.user!.id,
        },
        include: {
          message: {
            include: {
              sender: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  email: true,
                  avatar: true,
                },
              },
              attachments: true,
            },
          },
        },
      });

      if (!messageRecipient) {
        throw new NotFoundError('Message not found');
      }

      // Mark as read
      if (!messageRecipient.read) {
        await prisma.messageRecipient.update({
          where: { id: messageRecipient.id },
          data: {
            read: true,
            readAt: new Date(),
          },
        });
      }

      res.json({
        success: true,
        data: messageRecipient.message,
      });
    } catch (error) {
      next(error);
    }
  }

  async markAsRead(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      await prisma.messageRecipient.updateMany({
        where: {
          messageId: id,
          userId: req.user!.id,
        },
        data: {
          read: true,
          readAt: new Date(),
        },
      });

      res.json({
        success: true,
        message: 'Message marked as read',
      });
    } catch (error) {
      next(error);
    }
  }

  async getUnreadCount(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const count = await prisma.messageRecipient.count({
        where: {
          userId: req.user!.id,
          read: false,
        },
      });

      res.json({
        success: true,
        data: { count },
      });
    } catch (error) {
      next(error);
    }
  }
}

export const messageController = new MessageController();
