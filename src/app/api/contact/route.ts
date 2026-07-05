import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const { name, email, subject, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email and message are required" }, { status: 400 });
  }

  // Configure your SMTP transport via env vars
  // Works with Gmail, Outlook, or any SMTP provider
  const transporter = nodemailer.createTransport({
    host:   process.env.SMTP_HOST ?? "smtp.gmail.com",
    port:   Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from:    `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to:      process.env.CONTACT_TO ?? "imksav@gmail.com",
      replyTo: email,
      subject: subject ? `[Portfolio] ${subject}` : `[Portfolio] New message from ${name}`,
      html: `
        <div style="font-family: monospace; max-width: 600px; background: #060d1c; color: #e2e8f0; padding: 32px; border-radius: 8px; border: 1px solid rgba(0,212,255,0.2);">
          <p style="color: #00d4ff; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px;">New contact form submission</p>
          <h2 style="color: #e2e8f0; font-size: 20px; margin-bottom: 24px; font-family: serif;">${subject || "Message from portfolio"}</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="color: #7890a8; padding: 6px 0; font-size: 13px; width: 80px;">From</td>
                <td style="color: #e2e8f0; padding: 6px 0; font-size: 13px;">${name}</td></tr>
            <tr><td style="color: #7890a8; padding: 6px 0; font-size: 13px;">Email</td>
                <td style="padding: 6px 0;"><a href="mailto:${email}" style="color: #00d4ff; font-size: 13px;">${email}</a></td></tr>
          </table>
          <div style="background: #0c1628; border: 1px solid rgba(0,212,255,0.12); border-radius: 6px; padding: 16px; font-size: 14px; color: #b0bec5; line-height: 1.7; white-space: pre-wrap;">${message}</div>
          <p style="color: #3d5470; font-size: 11px; margin-top: 24px;">Reply directly to this email to respond to ${name}.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
