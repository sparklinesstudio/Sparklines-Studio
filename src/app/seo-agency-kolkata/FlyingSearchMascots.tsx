import { MascotFace } from "@/components/studio/SearchMascotParts";
import { InteractiveMascot } from "@/components/studio/InteractiveMascot";

const flyers = [
  { name: "pin", color: "#ff8651", body: "M60 9a24 24 0 0 1 24 24c0 16-17 33-24 39-7-6-24-23-24-39A24 24 0 0 1 60 9Z" },
  { name: "bubble", color: "#aebfff", body: "M46 14h30q13 0 13 14v15q0 13-14 13H58L43 68l1-13q-14-1-14-14V29q0-15 16-15Z" },
  { name: "star", color: "#ffd47e", body: "m60 6 10 14 16-1 1 16 11 10-14 9-4 15-17-5-15 7-8-15-16-5 9-15-2-16 17-1Z" },
];

export function FlyingSearchMascots() {
  return <div className="seo-sky" aria-hidden="true">
    {flyers.map(({ name, color, body }) => <div key={name} className={`seo-flyer seo-flyer-${name}`}>
      <InteractiveMascot strength={9}>
        <svg viewBox="0 0 120 80" fill="none" strokeLinejoin="round">
          {[false, true].map(mirror => <g key={String(mirror)} transform={mirror ? "translate(120 0) scale(-1 1)" : undefined}>
            <path d="M43 39Q28 37 10 17Q6 32 20 41Q13 38 10 37Q14 51 34 52L46 47Z" fill="#fff9df" stroke="#171911" strokeWidth="2.5" />
          </g>)}
          <path d={body} fill={color} stroke="#171911" strokeWidth="2.5" />
          <MascotFace transform="translate(60 34) scale(.45)" />
        </svg>
      </InteractiveMascot>
    </div>)}
  </div>;
}
