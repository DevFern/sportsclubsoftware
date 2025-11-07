import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../config/database';
import { NotFoundError } from '../utils/errors';
import Stripe from 'stripe';
import { config } from '../config/env';

const stripe = config.stripe.secretKey ? new Stripe(config.stripe.secretKey, {
  apiVersion: '2024-12-18.acacia',
}) : null;

export class RegistrationController {
  async createForm(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const form = await prisma.registrationForm.create({
        data: req.body,
      });

      res.status(201).json({
        success: true,
        data: form,
      });
    } catch (error) {
      next(error);
    }
  }

  async getForms(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { organizationId } = req.query;

      const forms = await prisma.registrationForm.findMany({
        where: {
          organizationId: organizationId as string,
          active: true,
        },
        include: {
          _count: {
            select: {
              registrations: true,
            },
          },
        },
      });

      res.json({
        success: true,
        data: forms,
      });
    } catch (error) {
      next(error);
    }
  }

  async getForm(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const form = await prisma.registrationForm.findUnique({
        where: { id },
        include: {
          registrations: {
            include: {
              user: {
                select: {
                  id: true,
                  firstName: true,
                  lastName: true,
                  email: true,
                },
              },
              payment: true,
            },
          },
        },
      });

      if (!form) {
        throw new NotFoundError('Registration form not found');
      }

      res.json({
        success: true,
        data: form,
      });
    } catch (error) {
      next(error);
    }
  }

  async submitRegistration(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { formId, data, waiverSigned, seasonId } = req.body;

      const form = await prisma.registrationForm.findUnique({
        where: { id: formId },
      });

      if (!form) {
        throw new NotFoundError('Registration form not found');
      }

      const registration = await prisma.registration.create({
        data: {
          formId,
          userId: req.user!.id,
          seasonId,
          data,
          waiverSigned: waiverSigned || false,
          waiverSignedAt: waiverSigned ? new Date() : null,
          status: 'PENDING',
        },
      });

      // Create payment intent if fee exists
      if (form.fee && form.fee > 0 && stripe) {
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(form.fee * 100), // Convert to cents
          currency: 'usd',
          metadata: {
            registrationId: registration.id,
            userId: req.user!.id,
          },
        });

        await prisma.payment.create({
          data: {
            registrationId: registration.id,
            userId: req.user!.id,
            amount: form.fee,
            currency: 'USD',
            status: 'PENDING',
            stripePaymentId: paymentIntent.id,
            description: `Registration: ${form.title}`,
          },
        });

        res.status(201).json({
          success: true,
          data: {
            registration,
            clientSecret: paymentIntent.client_secret,
          },
        });
      } else {
        res.status(201).json({
          success: true,
          data: registration,
        });
      }
    } catch (error) {
      next(error);
    }
  }

  async updateRegistrationStatus(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const registration = await prisma.registration.update({
        where: { id },
        data: { status },
      });

      res.json({
        success: true,
        data: registration,
      });
    } catch (error) {
      next(error);
    }
  }

  async getMyRegistrations(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const registrations = await prisma.registration.findMany({
        where: {
          userId: req.user!.id,
        },
        include: {
          form: true,
          season: true,
          payment: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

      res.json({
        success: true,
        data: registrations,
      });
    } catch (error) {
      next(error);
    }
  }
}

export const registrationController = new RegistrationController();
