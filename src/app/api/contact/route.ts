import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { findServiceInquiry } from "@/lib/serviceInquiry";
import { weddingBudgets, weddingShootTypes } from "@/data/weddings";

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
    let message = clean(body.message, 10000);
    const submittedPath = clean(body.sourcePage, 300);
    const sourcePage = /^\/[a-zA-Z0-9/_-]*$/.test(submittedPath)
      ? new URL(submittedPath, request.url).toString()
      : "Not provided";

    if (selected?.wedding) {
      if (!name || !/^[+\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
        return NextResponse.json({ success: false, message: "Please add your name and a valid phone number." }, { status: 400 });
      }
      const details = body.weddingDetails;
      const location = clean(details?.location, 300);
      const budget = clean(details?.budget, 100);
      const celebrations = details?.celebrations;
      if (!location || !weddingBudgets.some(item => item === budget) || !Array.isArray(celebrations) || !celebrations.length || celebrations.length > weddingShootTypes.length || !celebrations.every(item => weddingShootTypes.some(type => type === item))) {
        return NextResponse.json({ success: false, message: "Please choose your shoot type, location and budget." }, { status: 400 });
      }
      message = [`Location: ${location}`, `Shoot types: ${[...new Set(celebrations)].join(", ")}`, `Budget: ${budget}`, `Coverage: ${clean(details.coverage, 100) || service}`].join("\n");
    } else if (!name || (selected ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) : !phone)) {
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
    const mail = {
      from: { name: "Sparklines Studio Website", address: sender },
      replyTo: email || undefined,
      subject: `New website enquiry: ${service}`,
      text: [
        `Name: ${name}`, `Email: ${email || "Not provided"}`,
        `Phone: ${phone || "Not provided"}`, `Website: ${website || "Not provided"}`,
        `Service: ${service}`, `Source page: ${sourcePage}`,
        "", "Message:", message || "No additional message provided.",
      ].join("\n"),
    };
    const deliveries = await Promise.allSettled(recipients.map(async recipient => {
      const result = await transport.sendMail({ ...mail, to: recipient });
      if (!result.accepted.includes(recipient) || result.rejected.length) {
        throw new Error(`SMTP did not accept ${recipient}`);
      }
    }));
    const failed = deliveries.flatMap((result, index) => result.status === "rejected" ? [recipients[index]] : []);
    if (failed.length) {
      console.error("Contact mail delivery failed for:", failed.join(", "));
      return NextResponse.json({ success: false, message: "Your enquiry could not reach every studio inbox. Please call or email us directly." }, { status: 502 });
    }
    return NextResponse.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact mail delivery failed:", error);
    return NextResponse.json({ success: false, message: "Your enquiry could not be sent. Please try again or email us directly." }, { status: 502 });
  }
}
