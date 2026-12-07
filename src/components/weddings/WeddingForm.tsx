"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { weddingCelebrations } from "@/data/weddings";
import styles from "./weddings.module.css";

export function WeddingForm({ inquiry, initialCelebration }: { inquiry: string; initialCelebration?: string }) {
  const [selected, setSelected] = useState<string[]>(initialCelebration ? [initialCelebration] : []);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (sent) successRef.current?.focus(); }, [sent]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError("");
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) || "").trim();
    if (!field("name") || !field("email") || !field("city")) {
      setError("Please add your name, email and wedding city so we can get back to you.");
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: field("name"), email: field("email"), number: field("number"), inquiry, sourcePage: window.location.pathname,
          message: [`Wedding date: ${field("date") || "Still deciding"}`, `City / venue: ${field("city")}`, `Celebrations: ${selected.join(", ") || "To discuss"}`, `Coverage: ${field("coverage")}`, `Budget: ${field("budget") || "To discuss"}`, "", field("message")].join("\n") }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "We couldn’t send your enquiry. Please try again or call us.");
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "We couldn’t send your enquiry. Please call or email us.");
    } finally { setPending(false); }
  }

  if (sent) return <div ref={successRef} className={styles.formSuccess} tabIndex={-1} role="status">
    <Check size={36} aria-hidden="true" /><h3>Your story starts here.</h3>
    <p>Your wedding enquiry has been sent. We’ll review your dates and plans, then get in touch about availability and the next steps.</p>
    <p>Your dates are reserved after the agreed booking process is complete.</p>
    <a href="tel:+919641861932" className={styles.button}>Talk to the studio <ArrowUpRight size={17} /></a>
  </div>;

  return <form className={styles.form} onSubmit={submit} aria-busy={pending}>
    <fieldset disabled={pending}>
      <legend className={styles.srOnly}>Your wedding enquiry</legend>
      <div className={styles.formGrid}>
        <label>Your name <span>*</span><input name="name" required autoComplete="name" placeholder="The names behind the love story" maxLength={150} /></label>
        <label>Email address <span>*</span><input type="email" name="email" required autoComplete="email" placeholder="Where we can say hello" maxLength={254} /></label>
        <label>Phone number <small>(optional)</small><input type="tel" name="number" autoComplete="tel" placeholder="Include your country code" maxLength={40} /></label>
        <label>Wedding date <small>(if you know it)</small><input type="date" name="date" /></label>
        <label>City & venue <span>*</span><input name="city" required placeholder="Anywhere in India" maxLength={300} /></label>
        <label>What would you like?<select name="coverage" defaultValue="Photography & films"><option>Photography & films</option><option>Photography only</option><option>Films only</option><option>Help me decide</option></select></label>
      </div>
      <fieldset className={styles.celebrationChoices}>
        <legend>Your celebrations <small>(choose all that apply)</small></legend>
        <div>{weddingCelebrations.filter(item => !item.kind).map(item => <label key={item.slug}><input type="checkbox" checked={selected.includes(item.name)} onChange={() => setSelected(current => current.includes(item.name) ? current.filter(name => name !== item.name) : [...current, item.name])} /><span>{item.name}</span></label>)}</div>
      </fieldset>
      <label>Photography & film budget <small>(optional)</small><input name="budget" placeholder="A range, or let’s work it out together" maxLength={150} /></label>
      <label>Tell us a little about your plans <small>(optional)</small><textarea name="message" rows={3} placeholder="Your people, your traditions, the moments you don’t want to miss…" maxLength={8000} /></label>
      <details className={styles.privacy}><summary>How we use your details</summary><p>We send your enquiry to the Sparklines Studio team by email so we can respond, check availability and discuss your wedding. Please avoid sharing sensitive personal information. You can contact sparklinestudio.agency@gmail.com to ask about your details or withdraw your enquiry.</p></details>
      <label className={styles.consent}><input type="checkbox" required /><span>I agree to the use of these details to respond to my wedding enquiry.</span></label>
      {error && <p className={styles.formError} role="alert">{error} You can also call <a href="tel:+919641861932">+91 96418 61932</a>.</p>}
      <button className={styles.button} type="submit" disabled={pending}>{pending ? <><Loader2 size={17} className={styles.spinner} /> Sending your story…</> : <>Let’s make something beautiful <ArrowUpRight size={18} aria-hidden="true" /></>}</button>
      <p className={styles.formNote}>An enquiry is the beginning of a conversation. It doesn’t reserve your dates.</p>
    </fieldset>
  </form>;
}
