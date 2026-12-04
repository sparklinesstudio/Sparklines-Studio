import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { findServiceInquiry } from "@/lib/serviceInquiry";

export const runtime = "nodejs";

const recipients = ["sparklinestudio.agency@gmail.com", "saifahmedteamtube@gmail.com", "mdasad798071@gmail.com"];
const clean = (value: unknown, limit: number) => typeof value === "string" ? value.trim().slice(0, limit) : "";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const selected = findServiceInquiry(body.inquiry) ?? findServiceInquiry(body.seo);
    const name = clean(body.name, 150);
    const email = clean(body.email, 254);
    const phone = clean(body.number, 40);
    const website = clean(body.website, 500);
    const service = selected?.name || clean(body.service, 200) || "General consultation";
    const message = clean(body.message, 10000);
    const submittedPath = clean(body.sourcePage, 300);
    const sourcePage = /^\/[a-zA-Z0-9/_-]*$/.test(submittedPath)
      ? new URL(submittedPath, request.url).toString()
      : "Not provided";

    if (!name || (selected ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) : !phone)) {
      return NextResponse.json({ success: false, message: selected ? "Please add your name and a valid email address." : "Name and phone number are required." }, { status: 400 });
    }
    if (selected && !message) {
      return NextResponse.json({ success: false, message: "Please add a short project brief." }, { status: 400 });
    }

    const sender = process.env.CONTACT_SMTP_USER;
    const password = process.env.CONTACT_SMTP_APP_PASSWORD;
    if (!sender || !password) {
      console.error("Contact SMTP credentials are missing.");
      return NextResponse.json({ success: false, message: "The enquiry service is unavailable. Please email us directly." }, { status: 503 });
    }

    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: sender, pass: password },
    });
    await transport.sendMail({
      from: { name: "Sparklines Studio Website", address: sender },
      to: recipients,
      replyTo: email || undefined,
      subject: `New website enquiry: ${service}`,
      text: [
        `Name: ${name}`, `Email: ${email || "Not provided"}`,
        `Phone: ${phone || "Not provided"}`, `Website: ${website || "Not provided"}`,
        `Service: ${service}`, `Source page: ${sourcePage}`,
        "", "Message:", message || "No additional message provided.",
      ].join("\n"),
    });
    return NextResponse.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact mail delivery failed:", error);
    return NextResponse.json({ success: false, message: "Your enquiry could not be sent. Please try again or email us directly." }, { status: 502 });
  }
}
