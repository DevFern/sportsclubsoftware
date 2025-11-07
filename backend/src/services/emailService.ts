import nodemailer from 'nodemailer';
import { config } from '../config/env';

class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: config.smtp.user && config.smtp.pass ? {
        user: config.smtp.user,
        pass: config.smtp.pass,
      } : undefined,
    });
  }

  async sendEmail(to: string, subject: string, html: string) {
    try {
      if (!config.smtp.host || !config.smtp.user) {
        console.log('Email configuration not set. Email would be sent to:', to);
        console.log('Subject:', subject);
        return;
      }

      await this.transporter.sendMail({
        from: `${config.smtp.fromName} <${config.smtp.from}>`,
        to,
        subject,
        html,
      });

      console.log(`Email sent to ${to}`);
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }

  async sendVerificationEmail(email: string, token: string) {
    const verificationUrl = `${config.cors.origin}/verify-email?token=${token}`;

    const html = `
      <h1>Verify Your Email</h1>
      <p>Thank you for registering with SportsClub!</p>
      <p>Please click the link below to verify your email address:</p>
      <a href="${verificationUrl}">${verificationUrl}</a>
      <p>This link will expire in 24 hours.</p>
      <p>If you didn't create an account, please ignore this email.</p>
    `;

    await this.sendEmail(email, 'Verify Your Email - SportsClub', html);
  }

  async sendPasswordResetEmail(email: string, token: string) {
    const resetUrl = `${config.cors.origin}/reset-password?token=${token}`;

    const html = `
      <h1>Reset Your Password</h1>
      <p>You requested to reset your password.</p>
      <p>Please click the link below to reset your password:</p>
      <a href="${resetUrl}">${resetUrl}</a>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request this, please ignore this email.</p>
    `;

    await this.sendEmail(email, 'Reset Your Password - SportsClub', html);
  }

  async sendEventReminder(email: string, eventName: string, eventDate: string) {
    const html = `
      <h1>Event Reminder</h1>
      <p>This is a reminder about the upcoming event:</p>
      <h2>${eventName}</h2>
      <p>Date & Time: ${eventDate}</p>
      <p>Don't forget to RSVP and mark your attendance!</p>
    `;

    await this.sendEmail(email, `Event Reminder: ${eventName}`, html);
  }

  async sendPaymentConfirmation(email: string, amount: number, description: string) {
    const html = `
      <h1>Payment Confirmation</h1>
      <p>Thank you for your payment!</p>
      <p><strong>Amount:</strong> $${amount.toFixed(2)}</p>
      <p><strong>Description:</strong> ${description}</p>
      <p>Your payment has been successfully processed.</p>
    `;

    await this.sendEmail(email, 'Payment Confirmation - SportsClub', html);
  }

  async sendTeamInvitation(email: string, teamName: string, organizationName: string) {
    const html = `
      <h1>Team Invitation</h1>
      <p>You've been invited to join a team!</p>
      <p><strong>Team:</strong> ${teamName}</p>
      <p><strong>Organization:</strong> ${organizationName}</p>
      <p>Log in to your account to accept this invitation.</p>
    `;

    await this.sendEmail(email, `Team Invitation: ${teamName}`, html);
  }
}

export const emailService = new EmailService();
