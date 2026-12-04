import { GlovedArm, MascotFace, SneakerLeg } from "./SearchMascotParts";
import { InteractiveMascot } from "./InteractiveMascot";

/** Decorative letter character for the shared service enquiry section. */
export function EnquiryMascot() {
  return <InteractiveMascot strength={14}>
    <svg viewBox="0 0 230 190" role="img" aria-label="A friendly orange message character" fill="none">
      <ellipse cx="116" cy="178" rx="73" ry="6" fill="#11130f" opacity=".1" />
      <SneakerLeg transform="translate(93 137) scale(-.48 .52)" />
      <SneakerLeg transform="translate(145 137) scale(.48 .52)" />
      <GlovedArm transform="translate(54 94) scale(-.53 .53)" pose="rest" />
      <GlovedArm transform="translate(176 91) scale(.56 .56)" />
      <g stroke="#11130f" strokeWidth="2.6" strokeLinejoin="round">
        <rect x="51" y="38" width="129" height="107" rx="17" fill="#ff601c" />
        <path d="M52 60 L115 107 L179 60" fill="none" />
        <path d="M52 143 L94 107 M179 143 L136 107" fill="none" />
        <rect x="75" y="48" width="81" height="61" rx="14" fill="#fff6df" />
      </g>
      <MascotFace transform="translate(115 77) scale(.62)" />
      <path d="M36 39 l-7 -8 M194 35 l8 -8 M190 55 l11 -2" stroke="#073bff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  </InteractiveMascot>;
}
