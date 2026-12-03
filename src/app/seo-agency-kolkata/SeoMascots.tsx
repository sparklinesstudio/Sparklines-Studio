import { InteractiveMascot } from "@/components/studio/InteractiveMascot";
import { GlovedArm, MascotFace, SneakerLeg } from "@/components/studio/SearchMascotParts";

const ink = "#161813";

export function LocalPinMascot() {
  return <InteractiveMascot strength={14}>
    <svg viewBox="0 0 230 245" fill="none" role="img" aria-label="A cheerful map pin ready to help nearby customers find a business">
      <ellipse cx="115" cy="226" rx="67" ry="5" fill={ink} opacity=".1" />
      <SneakerLeg transform="translate(89 172) scale(-.55 .63)" />
      <SneakerLeg transform="translate(137 172) scale(.55 .63)" />
      <GlovedArm transform="translate(51 113) scale(-.55 .55)" pose="rest" />
      <GlovedArm transform="translate(178 106) scale(.58)" />
      <path d="M115 16C72 16 43 47 43 87c0 49 49 88 72 118 23-30 72-69 72-118 0-40-29-71-72-71Z" fill="#ff601c" stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M67 65c7-17 20-26 37-29" stroke="#ffb48d" strokeWidth="5" strokeLinecap="round" />
      <circle cx="115" cy="94" r="48" fill="#ffe9ca" stroke={ink} strokeWidth="3" />
      <MascotFace transform="translate(115 93) scale(.78)" />
    </svg>
  </InteractiveMascot>;
}

export function SearchPlanMascot() {
  return <InteractiveMascot strength={14}>
    <svg viewBox="0 0 250 235" fill="none" role="img" aria-label="A smiling search plan with checked steps">
      <ellipse cx="125" cy="221" rx="78" ry="5" fill={ink} opacity=".1" />
      <SneakerLeg transform="translate(91 164) scale(-.54 .62)" />
      <SneakerLeg transform="translate(155 164) scale(.54 .62)" />
      <GlovedArm transform="translate(47 106) scale(-.55 .55)" pose="rest" />
      <GlovedArm transform="translate(201 97) scale(.6)" />
      <rect x="48" y="22" width="153" height="154" rx="12" fill="#073bff" stroke={ink} strokeWidth="3.5" />
      <rect x="55" y="17" width="139" height="152" rx="10" fill="#e8edff" stroke={ink} strokeWidth="3" />
      <path d="M55 46h139" stroke={ink} strokeWidth="2.5" />
      <circle cx="71" cy="32" r="3" fill="#ff601c" /><circle cx="81" cy="32" r="3" fill="#ff601c" />
      <MascotFace transform="translate(124 91) scale(.73)" />
      <path d="m76 140 7 7 12-15m21 8h53" stroke="#073bff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </InteractiveMascot>;
}
