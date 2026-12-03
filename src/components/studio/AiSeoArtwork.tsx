import { InteractiveMascot } from "./InteractiveMascot";
import { GlovedArm, MascotFace, SneakerLeg } from "./SearchMascotParts";

const ink = "#161813";
const blue = "#073bff";
const orange = "#ff601c";
const cream = "#fff6df";

export function AiSeoMascot() {
  return (
    <InteractiveMascot>
      <svg viewBox="0 0 540 440" fill="none" role="img" aria-label="A waving orange search console with a glass screen, tuning dial and cream sneakers">
        <ellipse cx="270" cy="378" rx="141" ry="10" fill="#112fa4" />
        <g data-ai-console="">
          <g transform="rotate(-8 265 218)">
            <SneakerLeg transform="translate(199 305) scale(-1 1)" />
            <SneakerLeg transform="translate(315 305) rotate(-6)" />
            <GlovedArm transform="translate(163 223) scale(-1.16 1.16)" />
            <GlovedArm transform="translate(356 205) rotate(-12) scale(1.04)" pose="rest" />
            <g stroke={ink} strokeWidth="3.5" strokeLinejoin="round">
              <path d="M226 120 L209 70 M239 117 L266 61" stroke={cream} strokeWidth="8" strokeLinecap="round" />
              <path d="M226 120 L209 70 M239 117 L266 61" strokeWidth="3" />
              <circle cx="209" cy="68" r="7" fill="#ffc8ab" /><circle cx="267" cy="60" r="7" fill="#ffc8ab" />
              <path d="M150 135 Q150 113 172 107 L198 100 Q208 98 224 98 H344 Q368 98 372 122 L383 267 Q385 291 363 303 L335 316 L309 299 Z" fill="#db4b18" />
              <rect x="148" y="110" width="205" height="208" rx="32" fill={orange} />
              <path d="M162 146 Q162 125 183 125 H316" stroke="#ffad75" strokeWidth="4" strokeLinecap="round" />
              <path d="M177 145 Q252 136 318 146 Q333 148 335 164 Q340 202 332 234 Q330 246 317 248 Q246 255 179 247 Q166 245 164 231 Q159 191 165 160 Q167 148 177 145Z" fill="#35372e" />
              <path d="M184 152 Q254 145 313 153 Q325 155 327 168 Q330 202 324 228 Q322 238 312 240 Q247 246 184 240 Q175 238 173 228 Q168 195 173 165 Q175 156 184 152Z" fill="#ffe5a6" strokeWidth="2" />
            </g>
            <MascotFace transform="translate(250 191) scale(1.16)" />
            <path d="M182 174 Q183 162 196 161 L208 160" stroke="#fff6df" strokeWidth="4" strokeLinecap="round" />
            <g stroke={ink} strokeLinecap="round">
              {[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${177 + i * 8} 277 l2 14`} strokeWidth="3.5" />)}
              <circle cx="307" cy="279" r="20" fill={cream} strokeWidth="3" />
              <g data-ai-dial=""><circle cx="307" cy="279" r="13" fill={blue} strokeWidth="2" /><path d="M307 279 L314 272" stroke="white" strokeWidth="3" /></g>
              <circle cx="266" cy="281" r="4.5" fill="#ffda7a" strokeWidth="2" />
              {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M361 ${154 + i * 10} l9 -4`} strokeWidth="3" />)}
            </g>
          </g>
        </g>
      </svg>
    </InteractiveMascot>
  );
}

export function SearchOrbit() {
  return (
    <InteractiveMascot>
      <svg viewBox="0 0 440 350" fill="none" role="img" aria-label="A magnifying glass waves as it follows a search signal">
        <g transform="rotate(-20 218 165)" stroke={ink}>
          <ellipse data-ai-sweep="" cx="218" cy="165" rx="188" ry="83" strokeDasharray="3 8" strokeWidth="1.6" />
          <circle cx="406" cy="165" r="8" fill={cream} strokeWidth="2" />
        </g>
        <ellipse cx="220" cy="305" rx="106" ry="8" fill={ink} opacity=".1" />
        <g data-ai-lens="">
          <SneakerLeg transform="translate(161 235) scale(-.86 .95)" />
          <SneakerLeg transform="translate(223 236) scale(.84 .95)" />
          <GlovedArm transform="translate(119 170) scale(-.78 .78)" pose="rest" />
          <GlovedArm transform="translate(268 147) scale(.88)" />
          <path d="M249 217 L321 288" stroke={ink} strokeWidth="37" strokeLinecap="round" />
          <path d="M249 217 L321 288" stroke={blue} strokeWidth="30" strokeLinecap="round" />
          <path d="M284 249 l-10 10 M291 256 l-10 10" stroke={cream} strokeWidth="3" />
          <circle cx="194" cy="161" r="90" fill={cream} stroke={ink} strokeWidth="3.5" />
          <circle cx="194" cy="161" r="74" fill="#dce6ff" stroke={ink} strokeWidth="3" />
          <path d="M137 147 A60 60 0 0 1 173 109" stroke="white" strokeWidth="6" strokeLinecap="round" />
          <MascotFace transform="translate(194 159)" />
        </g>
        <g data-ai-spark="" transform="translate(81 64)">
          <path d="M0 -19 Q3 -3 18 0 Q3 3 0 19 Q-3 3 -18 0 Q-3 -3 0 -19Z" fill={cream} stroke={ink} strokeWidth="2" />
        </g>
      </svg>
    </InteractiveMascot>
  );
}

export function VisibilityArtwork() {
  return (
    <InteractiveMascot>
      <svg viewBox="0 0 520 410" fill="none" role="img" aria-label="A smiling browser window presents a rising orange chart and a checked result">
        <ellipse cx="259" cy="358" rx="155" ry="9" fill={ink} opacity=".08" />
        <g transform="rotate(-5 255 204)">
          <SneakerLeg transform="translate(188 281) scale(-.88 .98)" />
          <SneakerLeg transform="translate(293 283)" />
          <GlovedArm transform="translate(138 188) scale(-.85 .85)" pose="rest" />
          <GlovedArm transform="translate(389 175) scale(.83)" />
          <rect x="136" y="75" width="260" height="219" rx="15" fill="#9aafff" stroke={ink} strokeWidth="3" />
          <rect x="128" y="68" width="260" height="219" rx="15" fill={cream} stroke={ink} strokeWidth="3" />
          <path d="M129 102 H387" stroke={ink} strokeWidth="2.5" />
          {[148, 160, 172].map(cx => <circle key={cx} cx={cx} cy="86" r="3" fill={ink} />)}
          <rect x="148" y="120" width="107" height="100" rx="8" fill="#c4d0ff" />
          <MascotFace transform="translate(201 163) scale(.9)" />
          <path d="M271 138 H366 M271 162 H366 M271 186 H366 M271 210 H366" stroke="#ddd9cc" />
          <g data-ai-chart="">
            <path d="M269 193 L296 166 L313 178 L350 141 L341 141 L341 132 L366 132 L366 157 L357 157 L357 147 L314 191 L297 179 L276 200 Z" fill={orange} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
          </g>
          <path d="M149 241 H267 M149 255 H234" stroke={ink} strokeWidth="4" strokeLinecap="round" />
        </g>
        <g data-ai-result="">
          <g transform="translate(318 257) rotate(5)" stroke={ink} strokeWidth="2.5">
            <rect x="3" y="4" width="106" height="54" rx="10" fill={ink} />
            <rect width="106" height="54" rx="10" fill={blue} />
            <circle cx="25" cy="27" r="13" fill={cream} />
            <path d="M18 27 l5 5 9 -11" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M49 23 h40 M49 32 h26" stroke={cream} strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </InteractiveMascot>
  );
}
