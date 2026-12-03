import { InteractiveMascot } from "./InteractiveMascot";
import { GlovedArm, MascotFace, SneakerLeg } from "./SearchMascotParts";

const ink = "#161813";
const paper = "#fff6df";

export function BuyerQuestionMascot() {
  return (
    <InteractiveMascot>
      <svg viewBox="0 0 610 425" fill="none" role="img" aria-label="A blue answer bubble and an orange question bubble wave to each other">
        <ellipse cx="252" cy="359" rx="146" ry="9" fill={ink} opacity=".08" />
        <g data-ai-character="main">
          <g transform="rotate(-7 220 228)">
            <SneakerLeg transform="translate(174 289) scale(-.9 .94)" />
            <SneakerLeg transform="translate(259 288) scale(.88 .94)" />
            <GlovedArm transform="translate(139 216) scale(-.84 .84)" pose="rest" />
            <GlovedArm transform="translate(305 210) scale(.81)" />
            <path d="M171 129 H279 Q316 129 316 166 V251 Q316 289 281 293 H203 L164 316 L169 292 Q135 289 135 255 V165 Q135 129 171 129Z" fill="#073bff" stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M148 173 Q149 143 174 142 H205" stroke="#9eb4ff" strokeWidth="4" strokeLinecap="round" />
            <rect x="159" y="162" width="131" height="106" rx="30" fill="#c5d1ff" stroke={ink} strokeWidth="2.5" />
            <MascotFace transform="translate(224 211) scale(1.12)" />
          </g>
        </g>
        <g data-ai-character="buddy">
          <g transform="translate(426 111) rotate(9)">
            <path d="M-55 -5 Q-55 -44 -15 -45 H26 Q63 -44 63 -10 V10 Q63 40 32 43 H-12 L-41 60 L-38 40 Q-55 34 -55 13Z" fill="#ff782f" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
            <MascotFace transform="translate(-6 -3) scale(.76)" />
            <path d="M30 -19 C30 -30 49 -29 48 -18 C48 -12 39 -12 39 -5" stroke={ink} strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="39" cy="3" r="2.8" fill={ink} />
          </g>
        </g>
        <g data-ai-character="note">
          <g transform="translate(320 282) rotate(5)">
            <rect x="4" y="5" width="185" height="56" rx="28" fill={ink} />
            <rect width="185" height="56" rx="28" fill={paper} stroke={ink} strokeWidth="2.8" />
            <circle cx="31" cy="25" r="9.5" stroke="#073bff" strokeWidth="3.6" />
            <path d="M38 32 l8 8 M62 23 h96 M62 34 h63" stroke="#073bff" strokeWidth="3.6" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </InteractiveMascot>
  );
}

const characters = [
  { name: "search lens", color: "#ff9a68", body: "M46 67a45 45 0 1 1 83 24l11 11q5 6 -1 11q-5 4 -10 -1l-12 -12A45 45 0 0 1 46 67Z" },
  { name: "terminal", color: "#a8b9ff", body: "M58 27h68q9 0 9 9v61q0 10 -10 10H57q-10 0 -10 -10V38q0 -11 11 -11Z" },
  { name: "conversation bubble", color: "#b9d9ca", body: "M67 25h48q23 0 23 23v32q0 23 -23 23H82l-23 14 3 -15Q44 98 44 79V49q0 -24 23 -24Z" },
  { name: "globe", color: "#ffb48d", body: "M46 67a45 45 0 1 1 90 0a45 45 0 1 1 -90 0Z" },
  { name: "source sheet", color: "#cbd8ff", body: "M55 21h58l18 18v63q0 6 -7 6H56q-7 0 -7 -7V28q0 -7 6 -7Z" },
  { name: "report", color: "#f3cd76", body: "M57 28h68q9 0 9 9v60q0 10 -10 10H58q-10 0 -10 -10V38q0 -10 9 -10Z" },
];

export function MiniSearchMascot({ variant = 0 }: { variant?: number }) {
  const { name, color, body } = characters[variant % characters.length];
  return (
    <InteractiveMascot strength={14}>
      <svg viewBox="0 0 182 152" fill="none" role="img" aria-label={`A smiling ${name} character`}>
        <ellipse cx="92" cy="137" rx="47" ry="4.5" fill={ink} opacity=".09" />
        <g transform={variant % 2 ? "rotate(4 91 82)" : "rotate(-4 91 82)"}>
          <SneakerLeg transform="translate(72 99) scale(-.47 .53)" />
          <SneakerLeg transform="translate(110 99) scale(.47 .53)" />
          <GlovedArm transform="translate(53 67) scale(-.43 .43)" pose={variant % 2 ? "wave" : "rest"} />
          <GlovedArm transform="translate(127 65) scale(.48)" pose={variant % 2 ? "rest" : "wave"} />
          <path d={body} fill={color} stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
          <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {variant === 0 && <circle cx="91" cy="67" r="36" fill="#ffe3b6" />}
            {variant === 1 && <path d="M48 41h86 M55 35h2m5 0h2" />}
            {variant === 3 && <path d="M54 40q37 14 74 0 M54 93q37 -14 74 0 M82 26q-46 41 0 82 M101 26q46 41 0 82" opacity=".32" />}
            {variant === 4 && <path d="M112 22v18h18 M60 95h36" />}
            {variant === 5 && <path d="M58 42v-4m6 4v-7m6 7V32" />}
          </g>
          <MascotFace transform="translate(91 65) scale(.74)" />
        </g>
      </svg>
    </InteractiveMascot>
  );
}
