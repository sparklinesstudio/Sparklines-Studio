import type { WeddingMotif } from "@/data/weddings";

export function WeddingFlower({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45} 50 50)`}><path d="M50 45C25 32 34 8 50 3c16 5 25 29 0 42Z" fill="currentColor" /><path d="M50 13v23" stroke="var(--w-paper, #faf4e8)" strokeWidth=".8" /></g>)}
    <circle cx="50" cy="50" r="12" fill="var(--w-paper, #faf4e8)" /><circle cx="50" cy="50" r="7" stroke="currentColor" strokeWidth="2" /><circle cx="50" cy="50" r="2" fill="currentColor" />
  </svg>;
}

export function WeddingArtwork({ motif }: { motif: WeddingMotif }) {
  return <svg viewBox="0 0 200 180" data-wedding-motif={motif} fill="none" aria-hidden="true" focusable="false" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M34 145V79a66 66 0 0 1 132 0v66M45 153h110" opacity=".2" />
    <g opacity=".45"><path d="M32 144c-10-10-14-23-9-34 12 6 16 17 9 34Zm136 0c10-10 14-23 9-34-12 6-16 17-9 34Z" /><path d="m26 122 8 24m140-24-8 24" /></g>
    {motif === "sun" && <>
      <g data-wedding-part="rays">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 30v7" transform={`rotate(${i * 30} 100 63)`} />)}</g>
      <circle cx="100" cy="63" r="20" /><circle cx="100" cy="63" r="14" strokeDasharray="1 4" />
      <g data-wedding-part="haldi"><path d="M61 117c14-1 23-12 39-17 16 5 25 16 39 17" /><ellipse cx="100" cy="119" rx="41" ry="7" /><path d="M60 120c5 16 19 25 40 25s35-9 40-25M84 146h32" /><path d="m89 113 3-2m17 4 3 1m-14-9 3 1" /></g>
      <g data-wedding-part="confetti"><path d="m58 88-4-5m86 4 5-4M74 97l-3-5m55 7 3-6" /><circle cx="48" cy="105" r="1.5" fill="currentColor" /><circle cx="150" cy="103" r="1.5" fill="currentColor" /></g>
    </>}
    {motif === "henna" && <>
      <g data-wedding-part="hand"><path d="M84 145v-11c0-10-5-16-13-25L59 94c-5-7 2-14 8-8l14 14-5-47c-1-10 10-11 11-1l4 31-1-45c0-10 11-11 11-1l2 44 3-39c1-10 12-9 11 1l-2 40 5-26c2-9 12-7 10 3l-4 46c-1 13-9 19-9 29v10" /><path d="M85 135h31m-31 6h31M80 68l9-1m2-9h10m7 5 8 1m7 12 7 1m-59 27 6-6" />
      <g data-wedding-part="henna-flower">{Array.from({ length: 8 }, (_, i) => <path key={i} d="M102 101c-6-3-5-8 0-11 5 3 6 8 0 11Z" transform={`rotate(${i * 45} 102 106)`} />)}<circle cx="102" cy="106" r="5" /></g></g>
    </>}
    {motif === "music" && <>
      <g data-wedding-part="notes"><path d="M78 118V59l52-14v59M78 71l52-14" strokeWidth="2.5" /><ellipse cx="67" cy="121" rx="11" ry="7" transform="rotate(-20 67 121)" fill="currentColor" /><ellipse cx="119" cy="107" rx="11" ry="7" transform="rotate(-20 119 107)" fill="currentColor" /></g>
      <g data-wedding-part="music-spark"><path d="m45 65 2 7 7 2-7 2-2 7-2-7-7-2 7-2Zm102 31 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" /><path d="m94 143 3-5 3 5-3 5Z" /></g>
    </>}
    {motif === "rings" && <>
      <g data-wedding-part="ring-left"><circle cx="79" cy="107" r="28" /><path d="M57 98a23 23 0 0 1 29-13M78 77 64 61l7-10h16l7 10-14 16ZM64 61h30M71 51l8 26 8-26" /></g>
      <g data-wedding-part="ring-right"><circle cx="120" cy="107" r="28" /><path d="M142 115a23 23 0 0 1-29 13" /></g>
      <g data-wedding-part="ring-spark"><path d="m125 40 2 8 8 2-8 2-2 8-2-8-8-2 8-2ZM45 47v8m-4-4h8" /></g>
    </>}
    {motif === "flower" && <>
      <path d="M100 143V95" /><g data-wedding-part="leaves"><path d="M100 132c-23 0-34-12-36-25 20-1 34 9 36 25Zm0-11c22-1 32-13 33-26-20 1-32 11-33 26Z" /><path d="m77 116 19 13m25-25-18 15" /></g>
      <g data-wedding-part="bloom">{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="100" cy="50" rx="8" ry="16" transform={`rotate(${i * 45} 100 73)`} />)}<circle cx="100" cy="73" r="12" /><circle cx="100" cy="73" r="5" /></g>
    </>}
    {motif === "lotus" && <>
      <g data-wedding-part="lotus-left"><path d="M99 129C65 130 44 111 42 82c28 4 48 20 57 47Z" /><path d="M99 129C74 143 49 135 34 115c27-9 49-5 65 14Z" /></g>
      <g data-wedding-part="lotus-right"><path d="M101 129c34 1 55-18 57-47-28 4-48 20-57 47Z" /><path d="M101 129c25 14 50 6 65-14-27-9-49-5-65 14Z" /></g>
      <path d="M100 128C72 108 73 78 100 48c27 30 28 60 0 80Z" /><path d="M100 126V72M66 147h68M78 153h44" opacity=".6" />
    </>}
    {motif === "palace" && <>
      <path d="M51 145V78h26m46 0h26v67M77 145V66h46v79M77 66c0-15 23-18 23-31 0 13 23 16 23 31ZM47 78c0-10 17-14 17-24 0 10 17 14 17 24m38 0c0-10 17-14 17-24 0 10 17 14 17 24M100 26v9M45 145h110" />
      <path d="M60 91h8v14h-8Zm72 0h8v14h-8ZM88 79h7v12h-7Zm17 0h7v12h-7ZM51 119h26m46 0h26M89 144v-30q11-18 22 0v30" />
      <path data-wedding-part="door-left" d="M90 143v-28q4-7 10-8v36Z" /><path data-wedding-part="door-right" d="M100 143v-36q6 1 10 8v28Z" />
      <g data-wedding-part="palace-spark"><path d="m43 44 2 6 6 2-6 2-2 6-2-6-6-2 6-2Zm112-3 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" /></g>
    </>}
    {motif === "spark" && <>
      <g data-wedding-part="star"><path d="m100 45 8 27 25-13-13 25 27 8-27 8 13 25-25-13-8 27-8-27-25 13 13-25-27-8 27-8-13-25 25 13Z" /><circle cx="100" cy="92" r="10" /></g>
      <g data-wedding-part="little-stars"><path d="m50 109 3 10 10 3-10 3-3 10-3-10-10-3 10-3Zm98-65 3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" /><path d="m129 144 2-7m-63-94 3 6" /></g>
    </>}
  </svg>;
}
