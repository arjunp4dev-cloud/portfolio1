import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    console.log("----------------------------------------");
    console.log("📩 Incoming contact form submission...");
    const body = await request.json();
    const { name, email, subject, message } = body;
    console.log(`👤 Name: ${name} | ✉️ Email: ${email} | 🏷️ Subject: ${subject}`);

    // Validate fields
    if (!name || !email || !subject || !message) {
      console.warn("⚠️ Validation failed: Missing fields.");
      return NextResponse.json({ message: "All fields are required." }, { status: 400 });
    }

    // If no password is configured, run in simulation mode for local testing
    if (!process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'your_gmail_app_password_here') {
      console.warn("\x1b[33m%s\x1b[0m", "WARNING: EMAIL_PASS is not configured in .env.local. Running in Simulation Mode.");
      return NextResponse.json({ 
        message: "Message received! (Simulation Mode: Configure EMAIL_PASS in .env.local to send real emails)" 
      }, { status: 200 });
    }

    console.log("⚙️ Initializing Nodemailer transporter...");
    // Configure your nodemailer transport
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT || '587', 10),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER || 'arjunp4dev@gmail.com',
        pass: process.env.EMAIL_PASS,
      },
    });

    console.log("📧 Sending SMTP request to server...");
    const mailOptions = {
      from: `"${name}" <${process.env.EMAIL_USER || 'arjunp4dev@gmail.com'}>`,
      replyTo: email,
      to: process.env.EMAIL_RECEIVER || process.env.EMAIL_USER || 'arjunp4dev@gmail.com',
      subject: `Portfolio Contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; padding: 24px; color: #1e293b; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; margin-top: 0;">New Message from Portfolio</h2>
          <p style="margin: 8px 0;"><strong>Name:</strong> ${name}</p>
          <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #2563eb;">${email}</a></p>
          <p style="margin: 8px 0;"><strong>Subject:</strong> ${subject}</p>
          <div style="background-color: #f8fafc; padding: 18px; border-radius: 8px; margin-top: 20px; border: 1px solid #f1f5f9; white-space: pre-wrap; color: #334155; line-height: 1.5;">
            <strong>Message:</strong><br/>
            ${message.replace(/\n/g, '<br/>')}
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ SMTP email delivered successfully!");

    return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 });
  } catch (error) {
    console.error("❌ Critical SMTP error occurred:", error);
    return NextResponse.json({ message: "Failed to send email: " + error.message }, { status: 500 });
  }
}
