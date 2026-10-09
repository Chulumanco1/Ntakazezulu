import nodemailer from "nodemailer";
import { site } from "../../../lib/site";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cleanField(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(req) {
  try {
    const body = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ success: false, error: "Invalid request" }, { status: 400 });
    }

    if (typeof body.company === "string" && body.company.trim()) {
      return Response.json({ success: true });
    }

    const name = cleanField(body.name, 120);
    const email = cleanField(body.email, 254);
    const message = cleanField(body.message, 5000);
    const phone = cleanField(body.phone, 40);
    const service = cleanField(body.service, 120);

    if (!name || !email || !message) {
      return Response.json({ success: false, error: "Please complete the required fields." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ success: false, error: "Please provide a valid email address." }, { status: 400 });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return Response.json(
        { success: false, error: "Email is not configured on the server" },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      replyTo: email,
      to: process.env.EMAIL_USER,
      subject: `Website enquiry from ${name.replace(/[\r\n]/g, " ").slice(0, 120)}`,
      html: `
        <h2>New message from ${escapeHtml(site.name)} website</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone || "—"}</p>
        <p><strong>Service:</strong> ${safeService || "—"}</p>
        <p><strong>Message:</strong><br/>${safeMessage}</p>
      `,
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error("Email error:", err);
    return Response.json({ success: false, error: "Could not send email" }, { status: 500 });
  }
}
