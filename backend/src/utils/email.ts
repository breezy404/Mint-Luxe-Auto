import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('SMTP Connection Error:', error);
  } else {
    console.log('SMTP Server is ready to take our messages');
  }
});

export const sendBookingEmail = async (booking: any) => {
  const mailOptions = {
    from: `"Mint Luxe Auto" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
    subject: `New Booking Request: ${booking.car.brand} ${booking.car.model}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e0e0e0; border-radius: 12px; background-color: #ffffff;">
        <h2 style="color: #274752; margin-top: 0;">New Booking Request</h2>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
        <p><strong>Customer Name:</strong> ${booking.name}</p>
        <p><strong>Phone:</strong> ${booking.phone}</p>
        <p><strong>Vehicle:</strong> ${booking.car.brand} ${booking.car.model} (${booking.car.year})</p>
        <p><strong>Price:</strong> $${booking.car.price.toLocaleString()}</p>
        <p><strong>Message:</strong></p>
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; color: #475569; border-left: 4px solid #274752;">
          ${booking.message || 'No message provided.'}
        </div>
        <p style="margin-top: 30px; font-size: 12px; color: #94a3b8; text-align: center;">
          This is an automated notification from the Mint Luxe Auto Platform.
        </p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Booking email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending booking email:', error);
    return { success: false, error };
  }
};

export const sendContactEmail = async (contactData: any) => {
  const mailOptions = {
    from: `"Mint Luxe Auto" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
    subject: `New Contact Message: ${contactData.subject || 'Inquiry'}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e0e0e0; border-radius: 12px; background-color: #ffffff;">
        <h2 style="color: #274752; margin-top: 0;">New Contact Inquiry</h2>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
        <p><strong>From:</strong> ${contactData.name} (${contactData.email})</p>
        <p><strong>Subject:</strong> ${contactData.subject || 'No subject'}</p>
        <p><strong>Message:</strong></p>
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; color: #475569; border-left: 4px solid #274752;">
          ${contactData.message}
        </div>
        <p style="margin-top: 30px; font-size: 12px; color: #94a3b8; text-align: center;">
          This inquiry was sent via the Mint Luxe Auto contact form.
        </p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Contact email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending contact email:', error);
    return { success: false, error };
  }
};

export default transporter;
