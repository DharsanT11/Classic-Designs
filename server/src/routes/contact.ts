import { Router, Request, Response } from 'express';
import { validationResult } from 'express-validator';
import nodemailer from 'nodemailer';
import { validateContact } from '../middleware/validate';
import { ContactFormData } from '../types/contact';

const router = Router();

/** Escape HTML so user input can't inject markup into the notification email. */
const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

router.post('/', validateContact, async (req: Request, res: Response) => {
  // Check validation results
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  const { name, phone, email, serviceType, message } = req.body as ContactFormData;

  // Log the contact submission
  console.log('\n========================================');
  console.log('📧 NEW CONTACT ENQUIRY');
  console.log('========================================');
  console.log(`Name:         ${name}`);
  console.log(`Phone:        ${phone}`);
  console.log(`Email:        ${email}`);
  console.log(`Service:      ${serviceType}`);
  console.log(`Message:      ${message}`);
  console.log(`Timestamp:    ${new Date().toISOString()}`);
  console.log('========================================\n');

  // Attempt to send email if SMTP is configured
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (smtpHost && smtpUser && smtpPass && contactEmail) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: 587,
        secure: false,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const safeName = escapeHtml(name);
      const safePhone = escapeHtml(phone);
      const safeEmail = escapeHtml(email);
      const safeService = escapeHtml(serviceType);
      const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

      await transporter.sendMail({
        from: `"Classic Design's Website" <${smtpUser}>`,
        to: contactEmail,
        replyTo: email,
        subject: `New Enquiry: ${serviceType} — from ${name}`,
        html: `
          <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #FAF9F6; border: 1px solid #E4DFD6; border-radius: 12px;">
            <h2 style="color: #1A1A1A; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; margin-bottom: 16px;">
              New Contact Enquiry
            </h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #9C958A; font-size: 14px;"><strong>Name:</strong></td><td style="padding: 8px 0; color: #1A1A1A;">${safeName}</td></tr>
              <tr><td style="padding: 8px 0; color: #9C958A; font-size: 14px;"><strong>Phone:</strong></td><td style="padding: 8px 0; color: #1A1A1A;">${safePhone}</td></tr>
              <tr><td style="padding: 8px 0; color: #9C958A; font-size: 14px;"><strong>Email:</strong></td><td style="padding: 8px 0; color: #1A1A1A;"><a href="mailto:${safeEmail}" style="color: #C5A880;">${safeEmail}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #9C958A; font-size: 14px;"><strong>Service:</strong></td><td style="padding: 8px 0; color: #1A1A1A;">${safeService}</td></tr>
            </table>
            <div style="margin-top: 16px; padding: 16px; background: #ffffff; border: 1px solid #E4DFD6; border-radius: 8px;">
              <p style="color: #9C958A; font-size: 12px; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 1px;">Message</p>
              <p style="color: #1A1A1A; line-height: 1.6; margin: 0;">${safeMessage}</p>
            </div>
            <p style="margin-top: 24px; font-size: 12px; color: #9C958A; text-align: center;">
              Classic Design's — Karur, Tamil Nadu
            </p>
          </div>
        `,
      });

      console.log('✅ Email sent successfully');
    } catch (emailError) {
      console.error('⚠️  Email sending failed (form data was still logged above):', emailError);
    }
  } else {
    console.log('ℹ️  SMTP not configured — email not sent. Form data logged above.');
  }

  return res.status(200).json({
    success: true,
    message: "We've received your enquiry and will be in touch shortly.",
  });
});

export default router;
