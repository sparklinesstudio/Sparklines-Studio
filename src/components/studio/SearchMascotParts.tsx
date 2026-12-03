const ink = "#161813";
const paper = "#fff6df";

/** The origin is the shoulder. The sleeve, cuff and glove share its pivot. */
export function GlovedArm({ transform, pose = "wave" }: { transform: string; pose?: "wave" | "rest" }) {
  const waving = pose === "wave";
  return (
    <g transform={transform} stroke={ink} strokeLinecap="round" strokeLinejoin="round">
      <g data-ai-arm={pose}>
        <path d={waving ? "M0 0 C25 8 45 -6 49 -31" : "M0 0 C20 -2 37 11 37 31"} fill="none" strokeWidth="11" />
        <g transform={waving ? "translate(49 -31) rotate(12)" : "translate(37 31) rotate(164)"}>
          <path d="M-9 -3 C-16 -7 -22 -15 -19 -19 Q-16 -23 -8 -15 L-13 -31 Q-14 -38 -9 -38 Q-6 -38 -4 -32 L0 -23 L-1 -39 Q-1 -45 4 -45 Q8 -45 9 -38 L11 -23 L14 -34 Q16 -40 20 -38 Q24 -36 22 -29 L19 -12 Q17 -2 8 3 L-4 5 Z" fill={paper} strokeWidth="2.6" />
          <path d="M-8 -15 Q0 -16 3 -8" fill="none" strokeWidth="2" />
          <rect x="-8" y="-3" width="22" height="9" rx="4" fill="#ffd395" strokeWidth="2.5" />
        </g>
      </g>
    </g>
  );
}

/** The origin is the hip, placed just inside the character silhouette. */
export function SneakerLeg({ transform }: { transform: string }) {
  return (
    <g transform={transform} stroke={ink} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 0 Q-1 21 9 43" strokeWidth="12" fill="none" />
      <path d="M1 37 Q9 32 17 37 L20 44 Q43 42 47 56 Q49 62 41 63 H2 Q-7 63 -5 54 Z" fill={paper} strokeWidth="3" />
      <path d="M-4 56 Q20 59 46 55 M21 44 L25 49 M27 44 L31 48" fill="none" strokeWidth="2.5" />
    </g>
  );
}

/** Eye whites, pupils and the blink each have a separate transform layer. */
export function MascotFace({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <g data-ai-blink="">
        <ellipse cx="-25" cy="-3" rx="17" ry="23" fill="#fffdfa" stroke={ink} strokeWidth="2.4" />
        <ellipse cx="25" cy="-3" rx="17" ry="23" fill="#fffdfa" stroke={ink} strokeWidth="2.4" />
        <g data-ai-pupils="" data-pupil-range="5">
          {[-25, 25].map(cx => <g key={cx}>
            <ellipse cx={cx} cy="-2" rx="8.5" ry="13" fill={ink} />
            <circle cx={cx - 2.5} cy="-7" r="3" fill="white" />
          </g>)}
        </g>
      </g>
      <path d="M-12 28 Q0 40 15 26" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}
