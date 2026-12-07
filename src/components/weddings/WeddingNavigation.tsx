"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { weddingCelebrations, weddingGallery, weddingHome, weddingHref, weddingPhotography, weddingVideography } from "@/data/weddings";
import { weddingPhoto } from "@/data/weddingMedia";
import styles from "./wedding-editorial.module.css";

export function WeddingNavigation() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const id = useId();
  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const update = () => element.parentElement?.style.setProperty("--w-header-height", `${element.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape" && open) { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  const close = () => setOpen(false);
  const photo = weddingPhoto("haldi", 3);
  return <header ref={header} className={styles.navigation} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) close(); }}>
    <Link href={weddingHome} className={styles.logo} onClick={close} aria-label="Sparklines Weddings home"><Image src="/logo.png" alt="Sparklines Studio" width={3755} height={1113} unoptimized preload /></Link>
    <nav aria-label="Wedding navigation" className={styles.navLinks}>
      <Link href={weddingPhotography} onClick={close} aria-current={pathname === weddingPhotography ? "page" : undefined}>Photography</Link>
      <Link href={weddingVideography} onClick={close} aria-current={pathname === weddingVideography ? "page" : undefined}>Films</Link>
      <Link href="/weddings/pre-wedding-photo-video-shoot-india" className={styles.quickNav} onClick={close}>Pre-wedding</Link>
      <Link href="/weddings/destination-wedding-photography-videography-india" className={styles.quickNav} onClick={close}>Destinations</Link>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}>Services <ChevronDown size={14} aria-hidden="true" /></button>
      <Link href={weddingGallery} onClick={close} aria-current={pathname === weddingGallery ? "page" : undefined}>Gallery</Link>
      <a href="#wedding-enquiry" className={styles.navEnquiry} onClick={close}>Get a quote <ArrowUpRight size={14} aria-hidden="true" /></a>
    </nav>
    <div className={styles.megaMenu} id={id} hidden={!open}>
      <div className={styles.megaPrimary}><h2>Photography & film</h2><Link href={weddingPhotography} onClick={close}>Wedding photography <ArrowUpRight size={17} aria-hidden="true" /><span>Candid coverage, portraits & family photographs</span></Link><Link href={weddingVideography} onClick={close}>Wedding videography <ArrowUpRight size={17} aria-hidden="true" /><span>Cinematic films, recordings & wedding reels</span></Link><Link href={weddingGallery} onClick={close}>See our work <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      <div className={styles.megaServices}><h2>By celebration</h2><div>{weddingCelebrations.filter(item => !item.kind).map(item => <Link key={item.slug} href={weddingHref(item)} onClick={close}>{item.name}</Link>)}</div><h2>More ways to capture it</h2><div>{weddingCelebrations.filter(item => item.kind).map(item => <Link key={item.slug} href={weddingHref(item)} onClick={close}>{item.name}</Link>)}</div></div>
      <Link href={weddingGallery} className={styles.megaPhoto} onClick={close}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized loading="lazy" /><span>Browse the wedding gallery <ArrowUpRight size={16} aria-hidden="true" /></span></Link>
    </div>
  </header>;
}
