import { transporter } from '../../config/email.config';
import { env } from '../../config/env.config';

export const emailService = {
  sendRenewalReminder: async (toEmail: string, fullName: string, message: string) => {
    try {
      await transporter.sendMail({
        from: `"Sarkar Setu" <${env.emailUser}>`,
        to: toEmail,
        subject: 'Renewal Reminder — Sarkar Setu',
        html: `<p>Namaste ${fullName},</p><p>${message}</p><p>Please log in to Sarkar Setu to complete your renewal.</p>`,
      });
    } catch (err) {
      console.warn('Email send failed (non-blocking):', err);
    }
  },

  sendDeadlineAlert: async (toEmail: string, fullName: string, schemeName: string, daysLeft: number) => {
    try {
      await transporter.sendMail({
        from: `"Sarkar Setu" <${env.emailUser}>`,
        to: toEmail,
        subject: `Deadline Alert: ${schemeName}`,
        html: `<p>Namaste ${fullName},</p><p>Only ${daysLeft} days left for <strong>${schemeName}</strong> application deadline.</p>`,
      });
    } catch (err) {
      console.warn('Email send failed (non-blocking):', err);
    }
  },
};