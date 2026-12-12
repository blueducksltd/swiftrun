import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import clientPromise from "@/lib/mongodb";
import { parseSiteScope } from "@/lib/site";

export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const topic = String(body?.topic ?? "General Enquiry").trim();
    const source = String(body?.source ?? "Contact Form").trim();
    const site = parseSiteScope(body?.site ?? "main");

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    // 1. Persist to MongoDB so support messages always appear in the Admin Dashboard
    const client = await clientPromise;
    await client.db("swiftrun").collection("support_messages").insertOne({
      name,
      phone,
      email,
      topic,
      message,
      source,
      site,
      status: "New",
      createdAt: new Date(),
    });

    // 2. Forward to support@swiftrunapp.com via SMTP
    const port = Number(process.env.SMTP_PORT || 587);
    const receiverEmail =
      process.env.RECEIVER_EMAIL || "support@swiftrunapp.com";

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: receiverEmail,
      subject: `[${site === "uk" ? "SwiftRun UK" : "SwiftRun"}] ${topic} from ${name}`,
      html: `
        <h3>New ${site === "uk" ? "SwiftRun UK" : "SwiftRun"} Support / Contact Submission</h3>
        <p><strong>Source:</strong> ${escapeHtml(source)}</p>
        <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
      replyTo: email,
    });

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email support@swiftrunapp.com." },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ status: "ok" });
}
