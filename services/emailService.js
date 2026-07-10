const nodemailer = require('nodemailer');

/**
 * Creates a reusable transporter using Gmail SMTP (or any SMTP service)
 */
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true for port 465, false for other ports like 587
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

/**
 * Generic send email function
 * @param {Object} options - { to, subject, html }
 */
const sendEmail = async ({ to, subject, html }) => {
  try {
    const transporter = createTransporter();

    const info = await transporter.sendMail({
      from: `"HomeMate" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });

    console.log(`Email sent: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error(`Email sending failed: ${error.message}`);
    throw new Error('Email could not be sent');
  }
};

/**
 * Sends password reset email with a reset link
 * @param {String} to - recipient email
 * @param {String} resetToken - raw reset token (unhashed)
 */
const sendResetPasswordEmail = async (to, resetToken) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
      <h2>HomeMate — Password Reset Request</h2>
      <p>You requested a password reset. Click the button below to reset your password. This link is valid for 10 minutes.</p>
      <a href="${resetUrl}" style="display:inline-block; padding:10px 20px; background:#4F46E5; color:#fff; text-decoration:none; border-radius:5px;">
        Reset Password
      </a>
      <p>If you didn't request this, please ignore this email.</p>
    </div>
  `;

  return sendEmail({
    to,
    subject: 'HomeMate — Reset Your Password',
    html,
  });
};

/**
 * Sends email verification link
 * @param {String} to - recipient email
 * @param {String} verificationToken - raw verification token
 */
const sendVerificationEmail = async (to, verificationToken) => {
  const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
      <h2>Welcome to HomeMate!</h2>
      <p>Please verify your email address by clicking the button below.</p>
      <a href="${verifyUrl}" style="display:inline-block; padding:10px 20px; background:#10B981; color:#fff; text-decoration:none; border-radius:5px;">
        Verify Email
      </a>
    </div>
  `;

  return sendEmail({
    to,
    subject: 'HomeMate — Verify Your Email',
    html,
  });
};

module.exports = {
  sendEmail,
  sendResetPasswordEmail,
  sendVerificationEmail,
};