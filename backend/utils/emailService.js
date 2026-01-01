import nodemailer from 'nodemailer';

const createTransporter = async () => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: { rejectUnauthorized: false },
  });

  // Verify transporter to ensure connection is available
  try {
    await transporter.verify();
    console.log('Internet available. Ready to send emails.');
    return transporter;
  } catch (error) {
    console.error('No internet available:', error.message);
    return null; // Return null if no internet
  }
};

// Wrapper function to handle email sending
const sendEmail = async (emailOptions) => {
  // Check if email sending is enabled via environment config
  if (process.env.EMAIL_ENABLED !== 'true') {
    console.log('Email sending disabled. Skipping email.');
    return { success: false, message: 'Email sending disabled' };
  }

  const transporter = await createTransporter();
  if (!transporter) {
    return { success: false, message: 'No internet connection' }; 
  }

  try {
    await transporter.sendMail(emailOptions);
    console.log('Email sent successfully to:', emailOptions.to);
    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Failed to send email:', error.message);
    return { success: false, message: error.message };
  }
};

export default sendEmail;
