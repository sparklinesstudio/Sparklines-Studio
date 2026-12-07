"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { type WeddingGalleryAsset } from "@/data/weddingMedia";
import { balancedGalleryRows } from "@/lib/weddingGalleryLayout";
import styles from "./wedding-editorial.module.css";

function subscribeWidth(update: () => void) {
  const queries = [window.matchMedia("(max-width: 760px)"), window.matchMedia("(max-width: 1100px)")];
  queries.forEach(query => query.addEventListener("change", update));
  return () => queries.forEach(query => query.removeEventListener("change", update));
}
const columnSnapshot = () => window.matchMedia("(max-width: 760px)").matches ? 2 : window.matchMedia("(max-width: 1100px)").matches ? 3 : 4;

function MasonryFilm({ asset, index }: { asset: WeddingGalleryAsset; index: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useInView(ref);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => { if (!visible) ref.current?.pause(); }, [visible]);
  useEffect(() => {
    const pause = () => { if (document.hidden) ref.current?.pause(); };
    document.addEventListener("visibilitychange", pause);
    return () => document.removeEventListener("visibilitychange", pause);
  }, []);
  return <div className={styles.masonryFilm} style={{ aspectRatio: `${asset.width} / ${asset.height}` }} data-playing={playing}>
    <video ref={ref} data-wedding-player src={asset.src} poster={asset.poster} width={asset.width} height={asset.height} controls={false} playsInline preload="none" disablePictureInPicture tabIndex={-1} muted={muted} aria-label={`Wedding film ${index + 1}`} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onVolumeChange={event => setMuted(event.currentTarget.muted)} onError={() => setError(true)} />
    {error ? <button type="button" className={styles.filmError} onClick={() => { setError(false); ref.current?.load(); }}>Film unavailable. Tap to retry.</button> : <>
      <button className={styles.filmToggle} type="button" aria-label={`${playing ? "Pause" : "Play"} wedding film ${index + 1}`} onClick={() => { if (ref.current?.paused) void ref.current.play().catch(() => setError(true)); else ref.current?.pause(); }}>{playing ? <Pause size={24} fill="currentColor" aria-hidden="true" /> : <Play size={24} fill="currentColor" aria-hidden="true" />}</button>
      <button className={styles.filmSound} type="button" onClick={() => setMuted(value => !value)} aria-label={`${muted ? "Unmute" : "Mute"} wedding film ${index + 1}`}>{muted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}</button>
    </>}
  </div>;
}

export function WeddingMasonry({ assets }: { assets: WeddingGalleryAsset[] }) {
  const columns = useSyncExternalStore(subscribeWidth, columnSnapshot, () => 4);
  const rows = balancedGalleryRows(assets, columns);
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opened = active !== null;
  const photos = assets.filter(asset => asset.type === "image");
  useEffect(() => {
    if (!opened) { dialog.current?.close(); return; }
    dialog.current?.showModal();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("studio-navigation-toggle", { detail: { open: true } }));
    return () => { document.documentElement.style.overflow = previous; window.dispatchEvent(new CustomEvent("studio-navigation-toggle", { detail: { open: false } })); };
  }, [opened]);
  const change = (direction: number) => setActive(current => current === null ? null : (current + direction + photos.length) % photos.length);
  const selected = active === null ? null : photos[active];
  return <>
    <div className={styles.masonry} onPlayCapture={event => { document.querySelectorAll<HTMLVideoElement>("video[data-wedding-player]").forEach(video => { if (video !== event.target) video.pause(); }); }}>
      {rows.map(row => <div key={row[0].src} className={styles.masonryRow}>{row.map(asset => <div key={asset.src} className={styles.masonryItem} style={{ flexGrow: asset.width / asset.height }} data-wedding-tile>{asset.type === "video" ? <MasonryFilm asset={asset} index={assets.indexOf(asset)} /> : <button type="button" className={styles.masonryPhoto} onClick={() => setActive(photos.findIndex(photo => photo.src === asset.src))} aria-label={`View ${asset.alt.toLowerCase()} in full size`}><Image src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} unoptimized loading="lazy" /><span>View photograph</span></button>}</div>)}</div>)}
    </div>
    <dialog ref={dialog} className={styles.photoDialog} aria-label="Wedding photograph" onClose={() => setActive(null)} onCancel={() => setActive(null)} onClick={event => { if (event.target === event.currentTarget) setActive(null); }} onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); change(event.key === "ArrowRight" ? 1 : -1); } }}>
      {selected && <div className={styles.dialogInner}><button type="button" className={styles.dialogClose} onClick={() => setActive(null)} aria-label="Close photograph"><X aria-hidden="true" /></button><Image src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} unoptimized /><div className={styles.dialogControls}><button type="button" onClick={() => change(-1)} aria-label="Previous photograph"><ArrowLeft aria-hidden="true" /></button><span>{active! + 1} / {photos.length}</span><button type="button" onClick={() => change(1)} aria-label="Next photograph"><ArrowRight aria-hidden="true" /></button></div></div>}
    </dialog>
  </>;
}
