"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { useInView } from "framer-motion";
import { useStudioMotion } from "@/components/studio/StudioMotion";
import { weddingAlbums, weddingMedia, type WeddingMediaAsset, type WeddingMediaGroup } from "@/data/weddingMedia";
import { weddingHome } from "@/data/weddings";
import { WeddingSticker } from "./WeddingParallax";
import styles from "./wedding-experience.module.css";

function useMediaRail(ref: RefObject<HTMLDivElement | null>) {
  const { enabled } = useStudioMotion();
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    const update = () => setEdges({ start: rail.scrollLeft < 5, end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 5 });
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    rail.addEventListener("scroll", update, { passive: true });
    return () => { observer.disconnect(); rail.removeEventListener("scroll", update); };
  }, [ref]);
  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    let gesture: { id: number; x: number; y: number; left: number; dragging: boolean } | null = null;
    let suppressClickUntil = 0;
    const snap = () => {
      const cards = [...rail.children] as HTMLElement[];
      const origin = cards[0]?.offsetLeft ?? 0;
      const nearest = cards.reduce((closest, card) => Math.abs(card.offsetLeft - origin - rail.scrollLeft) < Math.abs(closest - rail.scrollLeft) ? card.offsetLeft - origin : closest, 0);
      rail.scrollTo({ left: nearest, behavior: enabled ? "smooth" : "instant" });
    };
    const move = (event: PointerEvent) => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (!gesture.dragging) {
        if (Math.abs(dx) < 7 || Math.abs(dx) <= Math.abs(dy)) return;
        gesture.dragging = true;
        rail.dataset.dragging = "true";
        try { rail.setPointerCapture(event.pointerId); } catch { /* Pointer cancellation is handled below. */ }
      }
      event.preventDefault();
      rail.scrollLeft = gesture.left - dx;
    };
    const finish = (event?: PointerEvent) => {
      if (!gesture || (event && event.pointerId !== gesture.id)) return;
      const previous = gesture;
      gesture = null;
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", finish);
      document.removeEventListener("pointercancel", finish);
      if (rail.hasPointerCapture(previous.id)) rail.releasePointerCapture(previous.id);
      delete rail.dataset.dragging;
      if (previous.dragging) {
        suppressClickUntil = performance.now() + 500;
        if (event?.type !== "pointercancel") snap();
      }
    };
    const start = (event: PointerEvent) => {
      // Touch keeps the browser's native swipe, inertia and vertical page scroll.
      if (event.button !== 0 || (event.pointerType !== "mouse" && event.pointerType !== "pen")) return;
      finish();
      suppressClickUntil = 0;
      rail.scrollTo({ left: rail.scrollLeft, behavior: "instant" });
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rail.scrollLeft, dragging: false };
      document.addEventListener("pointermove", move, { passive: false });
      document.addEventListener("pointerup", finish);
      document.addEventListener("pointercancel", finish);
    };
    const blockDraggedClick = (event: MouseEvent) => {
      if (event.detail > 0 && performance.now() < suppressClickUntil) { event.preventDefault(); event.stopPropagation(); }
    };
    const blockNativeDrag = (event: DragEvent) => event.preventDefault();
    rail.addEventListener("pointerdown", start);
    rail.addEventListener("click", blockDraggedClick, true);
    rail.addEventListener("dragstart", blockNativeDrag);
    return () => {
      finish();
      rail.removeEventListener("pointerdown", start);
      rail.removeEventListener("click", blockDraggedClick, true);
      rail.removeEventListener("dragstart", blockNativeDrag);
    };
  }, [ref, enabled]);
  const step = (direction: number) => {
    const rail = ref.current;
    if (!rail) return;
    const card = rail.firstElementChild as HTMLElement | null;
    const next = card?.nextElementSibling as HTMLElement | null;
    const stride = card && next ? next.offsetLeft - card.offsetLeft : card?.offsetWidth ?? rail.clientWidth * .8;
    rail.scrollBy({ left: direction * stride, behavior: enabled ? "smooth" : "instant" });
  };
  const keyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); step(event.key === "ArrowRight" ? 1 : -1); }
  };
  return { edges, step, keyDown };
}

function RailControls({ label, edges, step, id }: { label: string; edges: { start: boolean; end: boolean }; step: (direction: number) => void; id: string }) {
  return <div className={styles.railControls}><span>{label}</span><button type="button" onClick={() => step(-1)} disabled={edges.start} aria-label="Previous items" aria-controls={id}><ArrowLeft size={19} /></button><button type="button" onClick={() => step(1)} disabled={edges.end} aria-label="Next items" aria-controls={id}><ArrowRight size={19} /></button></div>;
}

function FilmCard({ asset, index, sourceUrl }: { asset: WeddingMediaAsset; index: number; sourceUrl: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const near = useInView(card, { margin: "250px" });
  const { enabled } = useStudioMotion();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => { if (!near || !enabled) video.current?.pause(); }, [near, enabled]);
  const seconds = Math.round(asset.duration ?? 0);
  const togglePlayback = () => {
    const player = video.current;
    if (!player) return;
    if (player.paused) void player.play().catch(() => setError(true));
    else player.pause();
  };
  return <article className={styles.filmCard} aria-label={`Wedding film ${index + 1}`}>
    <div className={styles.videoFrame} ref={card} data-playing={playing}>
      <video ref={video} src={asset.src} poster={near ? asset.poster : undefined} muted={muted} controls={false} playsInline disablePictureInPicture preload="none" tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onVolumeChange={event => setMuted(event.currentTarget.muted)} onError={() => setError(true)} aria-label={`Wedding film ${index + 1}`} />
      {!error && <><button className={`${styles.playFilm} ${playing ? styles.playingFilm : ""}`} type="button" onClick={togglePlayback} aria-label={`${playing ? "Pause" : "Play"} wedding film ${index + 1}`}>{playing ? <Pause size={22} fill="currentColor" aria-hidden="true" /> : <Play size={22} fill="currentColor" aria-hidden="true" />}<span>{playing ? "Pause the moment" : "Play the feeling"}</span>{playing && <small className={styles.playbackHint}><Pause size={12} aria-hidden="true" /> Tap to pause</small>}</button><button className={styles.soundControl} type="button" onClick={() => setMuted(value => !value)} aria-label={`${muted ? "Unmute" : "Mute"} wedding film ${index + 1}`}>{muted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}</button></>}
      {error && <div className={styles.videoError}><p>This film couldn’t load.</p><a href={sourceUrl} target="_blank" rel="noopener noreferrer">Watch the original <ArrowUpRight size={15} /></a></div>}
      <span className={styles.filmBadge}>FILM {String(index + 1).padStart(2, "0")}</span>
    </div><div className={styles.filmCaption}><h3>{["A little magic.", "Made for each other.", "All eyes on love.", "The feeling of forever."][index % 4]}</h3><span>{asset.width / asset.height > .7 ? "4:5" : "9:16"} {seconds ? `· ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` : ""}</span></div>
  </article>;
}

export function WeddingFilmCarousel({ compact = false, group }: { compact?: boolean; group?: WeddingMediaGroup }) {
  const railRef = useRef<HTMLDivElement>(null);
  const { edges, step, keyDown } = useMediaRail(railRef);
  const id = useId();
  const films = weddingMedia.filter(post => !group || post.group === group).flatMap(post => post.assets.filter(asset => asset.type === "video").map(asset => ({ ...asset, sourceUrl: post.sourceUrl })));
  return <section id="wedding-films" className={`${styles.films} ${compact ? styles.compactMedia : ""}`} aria-labelledby={`${id}-heading`}>
    <div className={styles.mediaHeading}><div><span className={styles.kicker}>SOUND ON. HEART OPEN.</span><h2 id={`${id}-heading`}>Some feelings<br /><em>deserve a film.</em></h2></div><div><p>The glances. The goosebumps. The joy in motion. A little window into the stories we tell.</p><Link href="/weddings/cinematic-wedding-films-india" className={styles.inlineLink}>Explore our wedding films <ArrowUpRight size={16} /></Link></div></div>
    <div className={styles.filmStage}><WeddingSticker variant="bow" className={styles.filmSticker} /><div ref={railRef} id={id} className={styles.filmRail} tabIndex={0} role="region" aria-label="Wedding film carousel. Drag, swipe or use left and right arrow keys to browse." aria-roledescription="carousel" onKeyDown={keyDown} onPlayCapture={event => { const current = event.target; event.currentTarget.querySelectorAll("video").forEach(video => { if (video !== current) video.pause(); }); }}>{films.map((asset, index) => <FilmCard key={asset.src} asset={asset} index={index} sourceUrl={asset.sourceUrl} />)}</div></div>
    <RailControls label={`${films.length} ${films.length === 1 ? "little love story" : "little love stories"} · drag or swipe to explore`} edges={edges} step={step} id={id} />
  </section>;
}

export function WeddingPhotoGallery({ group }: { group?: WeddingMediaGroup }) {
  const available = weddingAlbums.filter(post => !group || post.group === group);
  const [selectedCode, setSelectedCode] = useState(available[0]?.code ?? "");
  const album = available.find(post => post.code === selectedCode) ?? available[0];
  if (!album) return null;
  return <section id="wedding-photographs" className={styles.photographs} aria-labelledby="photographs-heading"><div className={styles.mediaHeading}><div><span className={styles.kicker}>A LOVE LETTER, IN PHOTOGRAPHS</span><h2 id="photographs-heading">The moments<br /><em>you’ll hold close.</em></h2></div><div><p>Explore the complete collections. Every glance, every little detail, every version of your beautiful day.</p><Link href="/weddings/candid-wedding-photography-india" className={styles.inlineLink}>Discover candid wedding photography <ArrowUpRight size={16} /></Link></div></div>
    <div className={styles.albumTabs} role="group" aria-label="Choose a photo collection">{available.map((post, index) => <button key={post.code} type="button" aria-pressed={post.code === album.code} onClick={() => setSelectedCode(post.code)}>{post.group === "haldi" ? "Haldi diaries" : "Couple stories"} <span>{String(available.filter((other, i) => i <= index && other.group === post.group).length).padStart(2, "0")}</span></button>)}</div>
    <PhotoAlbum key={album.code} photos={album.assets.filter(asset => asset.type === "image")} sourceUrl={album.sourceUrl} haldi={album.group === "haldi"} />
  </section>;
}

function PhotoAlbum({ photos, sourceUrl, haldi }: { photos: WeddingMediaAsset[]; sourceUrl: string; haldi: boolean }) {
  const railRef = useRef<HTMLDivElement>(null);
  const { edges, step, keyDown } = useMediaRail(railRef);
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const lightboxOpen = active !== null;
  useEffect(() => {
    if (!lightboxOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("studio-navigation-toggle", { detail: { open: true } }));
    return () => {
      document.documentElement.style.overflow = previous;
      window.dispatchEvent(new CustomEvent("studio-navigation-toggle", { detail: { open: false } }));
    };
  }, [lightboxOpen]);
  useEffect(() => {
    if (active === null) dialog.current?.close();
    else if (!dialog.current?.open) dialog.current?.showModal();
  }, [active]);
  const change = (direction: number) => setActive(current => current === null ? null : (current + direction + photos.length) % photos.length);
  return <><div ref={railRef} id={id} className={`${styles.photoRail} ${haldi ? styles.haldiRail : ""}`} tabIndex={0} role="region" aria-label="Wedding photo carousel. Use left and right arrow keys to browse." aria-roledescription="carousel" onKeyDown={keyDown}>{photos.map((photo, index) => <button key={photo.src} type="button" className={styles.photoCard} onClick={() => setActive(index)} aria-label={`Open photograph ${index + 1} of ${photos.length}`}><span className={styles.photoMat}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized loading="lazy" /><span className={styles.photoExpand}><Expand size={16} aria-hidden="true" /></span></span><span className={styles.photoCaption}><em>{["A moment, held.", "Just like a daydream.", "All the little feelings.", "So very you."][index % 4]}</em><span>{String(index + 1).padStart(2, "0")}</span></span></button>)}</div><RailControls label={`${photos.length} photographs · tap to see the full frame`} edges={edges} step={step} id={id} />
    <dialog ref={dialog} className={styles.lightbox} aria-label="Full-resolution wedding photograph" onClose={() => setActive(null)} onCancel={() => setActive(null)} onClick={event => { if (event.target === event.currentTarget) setActive(null); }} onKeyDown={event => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); change(event.key === "ArrowRight" ? 1 : -1); } }}>
      {active !== null && <div className={styles.lightboxContent}><button type="button" className={styles.closeLightbox} onClick={() => setActive(null)} aria-label="Close photograph"><X size={23} /></button><Image src={photos[active].src} alt={photos[active].alt} width={photos[active].width} height={photos[active].height} unoptimized /><div className={styles.lightboxBar}><button type="button" onClick={() => change(-1)} aria-label="Previous photograph"><ArrowLeft size={20} /></button><span>{active + 1} / {photos.length}</span><button type="button" onClick={() => change(1)} aria-label="Next photograph"><ArrowRight size={20} /></button><a href={sourceUrl} target="_blank" rel="noopener noreferrer">Original post <ArrowUpRight size={14} /></a></div></div>}
    </dialog>
  </>;
}

export function WeddingMediaLinks() {
  return <nav className={styles.mediaLinks} aria-label="Wedding photography and film services"><Link href="/weddings/candid-wedding-photography-india">Candid photographs <ArrowUpRight size={16} /></Link><Link href="/weddings/cinematic-wedding-films-india">Cinematic films <ArrowUpRight size={16} /></Link><Link href="/weddings/bridal-portrait-photography-india">Bridal portraits <ArrowUpRight size={16} /></Link><Link href={`${weddingHome}#celebrations`}>Every celebration <ArrowUpRight size={16} /></Link></nav>;
}
