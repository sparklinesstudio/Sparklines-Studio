import Image from "next/image";
import Link from "next/link";
import { founders } from "@/data/founders";
import { ContactForm } from "./ContactForm";
import { findServiceInquiry } from "@/lib/serviceInquiry";
import { EnquiryMascot } from "./EnquiryMascot";
import { Sparkles } from "lucide-react";
import "./founder-brief.css";

export function FounderPortraits() {
  return (
    <div className="founder-brief-portraits">
      {founders.map(founder => (
        <figure key={founder.name}>
          <div><Image src={founder.image} alt={`${founder.name}, co-founder of Sparklines Studio`} fill sizes="104px" /></div>
          <figcaption>{founder.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function FounderBrief({ title, note, href, label }: { title: string; note: string; href: string; label: string }) {
  const serviceSlug = new URL(href, "https://sparklinesstudio.com").searchParams.get("service");
  const inquiry = findServiceInquiry(serviceSlug);
  return (
    <section className="founder-brief" id="service-enquiry">
      <div className="svc-wrap founder-brief-layout">
        <div>
          <div className="founder-brief-character"><EnquiryMascot /></div>
          <FounderPortraits />
          <h2>{title}</h2>
          <p>{note}</p>
          <Link href={href} className="svc-button">{label}</Link>
        </div>
        <div className="founder-brief-form"><div className="founder-brief-form-heading"><h3>Tell us about your project</h3><Sparkles size={23} aria-hidden="true" /></div><ContactForm inquiry={inquiry} showInquiryIntro={false} /></div>
      </div>
    </section>
  );
}
