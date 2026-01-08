import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Validate environment variables
const validateEnvVars = () => {
  const required = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS'];
  const missing = required.filter(key => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing environment variables: ${missing.join(', ')}`);
  }
};

// Create transporter with error handling
const createTransporter = () => {
  try {
    validateEnvVars();
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_PORT === '465', // true for 465, false for 587
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      },
      debug: true,
      logger: true,
      tls: {
        rejectUnauthorized: false // Only for development/testing
      }
    });
  } catch (error) {
    console.error('Transporter creation failed:', error);
    throw error;
  }
};

export async function POST(request) {
  try {
    const { name, email, partnerName, phone, subject, message, planningStage, preferredContact } = await request.json();

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json({ 
        error: 'Missing required fields: name, email, and message are required.' 
      }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ 
        error: 'Invalid email format.' 
      }, { status: 400 });
    }

    const transporter = createTransporter();

    // Verify SMTP connection
    try {
      await transporter.verify();
      console.log('SMTP connection verified successfully');
    } catch (verifyError) {
      console.error('SMTP verification failed:', verifyError);
      return NextResponse.json({ 
        error: 'Email service is currently unavailable. Please try again later.' 
      }, { status: 503 });
    }

    // Confirmation email to user
    const userMailOptions = {
      from: `"SoulLink Matrimony" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'We Received Your Message! 💕',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #fff5f5;">
          <div style="background: linear-gradient(135deg, #f97316, #ec4899); padding: 30px; border-radius: 15px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: white; margin: 0; font-size: 24px;">💕 Thank You for Contacting Us!</h1>
          </div>
          <div style="background: white; padding: 30px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
            <h2 style="color: #f97316; margin-top: 0;">Hello ${name},</h2>
            <p style="color: #6b7280; font-size: 16px; line-height: 1.6;">
              Thank you for contacting SoulLink Matrimony. We have received your inquiry and our team will respond within 24 hours.
            </p>
            <div style="background: #fef7f0; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 4px solid #f97316;">
              <h3 style="color: #f97316; margin-top: 0;">Your Submission Details:</h3>
              <ul style="color: #6b7280; line-height: 1.8;">
                <li><strong>Partner Name:</strong> ${partnerName || 'N/A'}</li>
                <li><strong>Phone Number:</strong> ${phone || 'N/A'}</li>
                <li><strong>Subject:</strong> ${subject || 'N/A'}</li>
                <li><strong>Planning Stage:</strong> ${planningStage || 'N/A'}</li>
                <li><strong>Preferred Contact:</strong> ${preferredContact || 'N/A'}</li>
                <li><strong>Message:</strong> ${message}</li>
              </ul>
            </div>
            <div style="background: #f0f9ff; padding: 20px; border-radius: 10px; margin: 20px 0;">
              <h3 style="color: #0ea5e9; margin-top: 0;">What Happens Next?</h3>
              <ul style="color: #6b7280; line-height: 1.8;">
                <li>Our matrimony experts will review your inquiry</li>
                <li>We'll contact you within 24 hours</li>
                <li>We'll discuss your preferences and requirements</li>
                <li>We'll start finding compatible matches for you</li>
              </ul>
            </div>
            <p style="color: #6b7280; text-align: center; margin-top: 30px;">
              <strong>Need immediate assistance?</strong><br>
              Call us at: <a href="tel:+15551234567" style="color: #f97316;">+1 (555) 123-4567</a><br>
              Email us at: <a href="mailto:support@soullink.com" style="color: #f97316;">support@soullink.com</a>
            </p>
          </div>
          <div style="text-align: center; margin-top: 30px; color: #9ca3af; font-size: 14px;">
            <p>Warm regards,<br><strong style="color: #f97316;">The SoulLink Team</strong></p>
            <p>Connecting Hearts, Creating Futures 💕</p>
          </div>
        </div>
      `,
      text: `
Hello ${name},

Thank you for contacting SoulLink Matrimony.
We have received your inquiry:

Partner Name: ${partnerName || 'N/A'}  
Phone Number: ${phone || 'N/A'}  
Subject: ${subject || 'N/A'}  
Message: ${message}  
Planning Stage: ${planningStage || 'N/A'}
Preferred Contact: ${preferredContact || 'N/A'}

Our team will respond within 24 hours.

Warm regards,
The SoulLink Team
      `
    };

    await transporter.sendMail(userMailOptions);

    console.log('Email sent successfully to:', email);
    return NextResponse.json({ 
      success: true,
      message: 'Confirmation email sent successfully!'
    });

  } catch (error) {
    console.error('Email send error:', error);
    let errorMessage = 'Unable to send confirmation email.';
    if (error.code === 'EAUTH') {
      errorMessage = 'Email authentication failed. Please check SMTP credentials.';
    } else if (error.code === 'ECONNECTION') {
      errorMessage = 'Could not connect to email server. Please try again later.';
    } else if (error.code === 'ETIMEDOUT') {
      errorMessage = 'Email service timeout. Please try again later.';
    }
    return NextResponse.json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }  
}
