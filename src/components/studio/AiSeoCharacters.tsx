import { InteractiveMascot } from "./InteractiveMascot";

/** Sparklines' search characters. SVG keeps their linework crisp at every size. */
export function BuyerQuestionMascot() {
  return <InteractiveMascot><svg viewBox="0 0 640 490" fill="none" role="img" aria-label="A curious blue search mascot and an orange question buddy investigate a business together">
    <ellipse cx="320" cy="451" rx="228" ry="12" fill="#11130f" opacity=".07" />
    <path d="M72 99h494M103 61v367" stroke="#073bff" strokeDasharray="3 8" opacity=".18" />
    <g data-ai-character="main">
      <path d="m227 349-15 64-31 8m118-69 21 65 28 3" stroke="#11130f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M160 245c-54 7-53 44-24 66m230-91c35-12 46-42 29-62" stroke="#11130f" strokeWidth="8" strokeLinecap="round" />
      <path d="m384 159 10-11 11 9m-276 150 12 6 2-14" stroke="#11130f" strokeWidth="7" strokeLinecap="round" />
      <rect x="164" y="124" width="207" height="220" rx="52" transform="rotate(-7 164 124)" fill="#073bff" stroke="#11130f" strokeWidth="3" />
      <path d="m201 130 5-35m-17 6 16-9 16 4" stroke="#11130f" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="232" cy="214" rx="25" ry="34" transform="rotate(-7 232 214)" fill="#f3f3ef" /><ellipse cx="306" cy="204" rx="25" ry="34" transform="rotate(-7 306 204)" fill="#f3f3ef" />
      <g data-ai-eyes=""><g data-ai-pupils data-pupil-range="8"><ellipse cx="234" cy="216" rx="10" ry="16" fill="#11130f" /><ellipse cx="308" cy="206" rx="10" ry="16" fill="#11130f" /></g></g>
      <path d="M247 272q26 22 45-8" stroke="#f3f3ef" strokeWidth="5" strokeLinecap="round" />
      <circle cx="214" cy="265" r="9" fill="#ff601c" /><circle cx="324" cy="250" r="9" fill="#ff601c" />
    </g>
    <g data-ai-character="buddy">
      <path d="m466 207-7 36-19 2m52-37 17 29 16-2" stroke="#11130f" strokeWidth="6" strokeLinecap="round" />
      <path d="M429 161q-28 7-24 28m114-38q31-22 30-46" stroke="#11130f" strokeWidth="6" strokeLinecap="round" />
      <path d="M440 79c29-20 75-6 83 27 8 31-8 51-28 63l-1 34-48 6-1-45c0-13 6-20 18-26 8-4 17-7 15-17-1-8-9-12-17-9-5 2-8 6-10 11l-38-18c5-11 13-20 27-26Z" fill="#ff601c" stroke="#11130f" strokeWidth="3" />
      <g data-ai-pupils data-pupil-range="3"><circle cx="449" cy="99" r="4" fill="#11130f" /><circle cx="471" cy="93" r="4" fill="#11130f" /></g>
      <path d="m536 101 13-7 10 8" stroke="#11130f" strokeWidth="5" strokeLinecap="round" />
    </g>
    <g data-ai-character="note">
      <rect x="278" y="315" width="295" height="92" rx="4" transform="rotate(5 278 315)" fill="#f3f3ef" stroke="#11130f" strokeWidth="2" />
      <circle cx="312" cy="354" r="13" stroke="#073bff" strokeWidth="3" /><path d="m322 365 10 12m13-24 188 16m-190 1 120 11" stroke="#073bff" strokeWidth="4" strokeLinecap="round" />
    </g>
    <path data-ai-spark="" d="m94 266 8 20 22-7-12 19 19 13-23 1-1 23-12-19-20 11 8-22-21-9 24-3Z" fill="#ff601c" stroke="#11130f" strokeWidth="2" />
    <path d="m361 63 13-16m-18 0 23 15m166 232 12-17m-19 2 24 12" stroke="#073bff" strokeWidth="3" strokeLinecap="round" />
  </svg></InteractiveMascot>;
}

export function MiniSearchMascot({ variant = 0 }: { variant?: number }) {
  const colors = ["#ff601c", "#a8b9ff", "#b9d9ca", "#ffb48d", "#cbd8ff", "#f3cd76"];
  const shapes = [
    "M52 37q4-17 23-15h29q22 0 23 22l5 44q2 18-19 20H65q-19-2-17-21Z",
    "m88 14 17 19 24-2 1 25 15 18-19 17-5 24-25-5-24 12-13-22-23-8 9-24-4-25 25-4Z",
    "M48 66c0-29 18-47 43-47s45 16 45 43c0 22-14 48-43 48-28 0-45-21-45-44Z",
  ];
  return <InteractiveMascot strength={14}><svg viewBox="0 0 180 150" fill="none" role="img" aria-label="A cheerful Sparklines search character">
    <ellipse cx="91" cy="139" rx="48" ry="5" fill="#11130f" opacity=".08" />
    <path d="m73 102-9 28-14 1m59-28 10 27 15 1" stroke="#11130f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path data-ai-arm="" d={variant % 2 ? "M50 71Q23 61 29 40m-7 1 7-8 8 7M131 68q20-3 24 14" : "M50 71q-26 3-25 21M130 62q23-14 21-35m-7 3 7-10 8 7"} stroke="#11130f" strokeWidth="4" strokeLinecap="round" />
    <path d={shapes[variant % shapes.length]} fill={colors[variant % colors.length]} stroke="#11130f" strokeWidth="2" />
    <g data-ai-eyes=""><ellipse cx="75" cy="61" rx="9" ry="13" fill="#f3f3ef" /><ellipse cx="105" cy="60" rx="9" ry="13" fill="#f3f3ef" /><g data-ai-pupils data-pupil-range="3"><ellipse cx="76" cy="62" rx="4" ry="7" fill="#11130f" /><ellipse cx="106" cy="61" rx="4" ry="7" fill="#11130f" /></g></g>
    <path d="M78 85q13 12 25-2" stroke="#11130f" strokeWidth="3" strokeLinecap="round" />
    <path d="m17 18 5 9m-9-1 13-5m127 90 6-9m-11 3 14 5" stroke="#073bff" strokeWidth="2" strokeLinecap="round" />
  </svg></InteractiveMascot>;
}
