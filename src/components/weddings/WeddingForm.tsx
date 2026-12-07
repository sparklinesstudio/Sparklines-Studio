"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { weddingBudgets, weddingShootTypes } from "@/data/weddings";
import styles from "./wedding-editorial.module.css";

export function WeddingForm({ inquiry, initialCelebration, coverage = "Photography & videography" }: { inquiry: string; initialCelebration?: string; coverage?: string }) {
  const [selected, setSelected] = useState<string[]>(initialCelebration ? [initialCelebration] : []);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const choicesRef = useRef<HTMLFieldSetElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (sent) successRef.current?.focus(); }, [sent]);
  useEffect(() => { if (error) errorRef.current?.focus(); }, [error]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError("");
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) || "").trim();
    if (!selected.length) { setError("Choose at least one type of shoot."); choicesRef.current?.querySelector("input")?.focus(); return; }
    if (!/^[+\d\s().-]+$/.test(field("number")) || !/^\d{7,15}$/.test(field("number").replace(/\D/g, ""))) { setError("Please enter a valid phone number, including your country code if needed."); return; }
    setPending(true);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: field("name"), number: field("number"), inquiry, sourcePage: window.location.pathname, weddingDetails: { celebrations: selected, location: field("location"), budget: field("budget"), coverage } }) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "We couldn’t send your enquiry. Please try again or call us.");
      setSent(true);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "We couldn’t send your enquiry. Please call us."); }
    finally { setPending(false); }
  }

  if (sent) return <div ref={successRef} className={styles.formSuccess} tabIndex={-1} role="status"><Check size={32} aria-hidden="true" /><h3>Thank you for your enquiry.</h3><p>We’ll call you to discuss your shoot, check availability and explain the next steps. Your dates are confirmed only after the booking process is complete.</p><a href="tel:+919641861932" className={styles.cta}>Call the studio <ArrowUpRight size={17} aria-hidden="true" /></a></div>;

  return <form className={styles.form} onSubmit={submit} aria-busy={pending} aria-label="Wedding shoot enquiry">
    <div className={styles.formTitle}><h3>Your wedding details</h3><span>{coverage}</span></div><p>Complete the details below and we’ll call you about your shoot. All fields are required.</p>
    <fieldset disabled={pending}>
      <div className={styles.formGrid}>
        <label>Name<input name="name" required autoComplete="name" placeholder="Your full name" maxLength={150} /></label>
        <label>Phone number<input type="tel" inputMode="tel" name="number" required autoComplete="tel" placeholder="e.g. +91 98765 43210" minLength={7} maxLength={40} /></label>
        <label>Location<input name="location" required placeholder="City and venue, if known" maxLength={300} /></label>
        <label>Budget<select name="budget" required defaultValue=""><option value="" disabled>Select your budget</option>{weddingBudgets.map(budget => <option key={budget}>{budget}</option>)}</select></label>
      </div>
      <fieldset ref={choicesRef} className={styles.shootChoices} aria-describedby="shoot-help">
        <legend>Type of shoot <small id="shoot-help">{selected.length ? `${selected.length} selected` : "Choose one or more"}</small></legend>
        <div>{weddingShootTypes.map(name => <label key={name}><input type="checkbox" name="celebration" value={name} checked={selected.includes(name)} onChange={() => setSelected(current => current.includes(name) ? current.filter(item => item !== name) : [...current, name])} /><span>{name === "The wedding day" ? "Wedding day" : name}</span></label>)}</div>
      </fieldset>
      <label className={styles.consent}><input type="checkbox" required /><span>I agree that Sparklines Studio can use these details to contact me about this enquiry.</span></label>
      {error && <p ref={errorRef} className={styles.formError} tabIndex={-1} role="alert">{error} You can also call <a href="tel:+919641861932">+91 96418 61932</a>.</p>}
      <button className={styles.cta} type="submit" disabled={pending}>{pending ? <><Loader2 size={17} className={styles.spinner} aria-hidden="true" />Sending enquiry…</> : <>Request a call back<ArrowUpRight size={17} aria-hidden="true" /></>}</button>
      <p className={styles.formNote}>Your budget helps us plan the scope; the final quote is agreed with you. Your enquiry is emailed to our studio team and does not reserve your dates.</p>
    </fieldset>
  </form>;
}
