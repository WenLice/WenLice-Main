import { Router, Request, Response } from "express";
import nodemailer from "nodemailer";

const router = Router();

interface ContactBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validateContact(body: ContactBody): { ok: true } | { ok: false; message: string } {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2) return { ok: false, message: "Name must be at least 2 characters" };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return { ok: false, message: "Please enter a valid email" };
  if (message.length < 10) return { ok: false, message: "Message must be at least 10 characters" };

  return { ok: true };
}

const contactEmail = process.env.CONTACT_EMAIL;
const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const canSendEmail = contactEmail && smtpHost && smtpPort && smtpUser && smtpPass;

function getTransporter() {
  if (!canSendEmail) return null;
  return nodemailer.createTransport({
    host: smtpHost,
    port: Number(smtpPort),
    secure: Number(smtpPort) === 465,
    auth: { user: smtpUser, pass: smtpPass },
  });
}

router.post("/", async (req: Request, res: Response) => {
  const body = req.body as ContactBody;
  const validation = validateContact(body);
  if (!validation.ok) {
    res.status(400).json({ error: validation.message });
    return;
  }

  const payload = {
    name: body.name!.trim(),
    email: body.email!.trim(),
    subject: (body.subject && body.subject.trim()) || "(No subject)",
    message: body.message!.trim(),
    receivedAt: new Date().toISOString(),
  };

  console.log("[Contact]", payload);

  const transporter = getTransporter();
  if (transporter && contactEmail) {
    try {
      await transporter.sendMail({
        from: smtpUser,
        to: contactEmail,
        replyTo: payload.email,
        subject: `[WenLice Contact] ${payload.subject}`,
        text: `From: ${payload.name} <${payload.email}>\nSubject: ${payload.subject}\n\n${payload.message}`,
        html: `<p><strong>From:</strong> ${payload.name} &lt;${payload.email}&gt;</p><p><strong>Subject:</strong> ${payload.subject}</p><hr><p>${payload.message.replace(/\n/g, "<br>")}</p>`,
      });
    } catch (err) {
      console.error("[Contact] Email send failed:", err);
      res.status(500).json({ error: "Failed to send message. Please try again later." });
      return;
    }
  }

  res.status(201).json({ success: true, message: "Message received. We'll get back to you within 24 hours." });
});

export default router;
