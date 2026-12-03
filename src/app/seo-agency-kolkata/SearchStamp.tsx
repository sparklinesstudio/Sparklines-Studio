/** Small screen-printed illustrations for the four existing hero tiles. */
export function SearchStamp({ variant }: { variant: number }) {
  const ink = "#171911";
  return (
    <svg className="seo-search-stamp" aria-hidden="true" viewBox="0 0 84 54" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {variant === 0 && <g transform="rotate(-6 40 27)">
        <rect x="10" y="7" width="59" height="38" rx="5" fill="#ffe9b9" />
        <path d="M11 17h57 M17 12h1m5 0h1 M30 25l-8 5 8 5m17-10 8 5-8 5m-8-13-4 15" />
      </g>}
      {variant === 1 && <g>
        <path d="m8 35 19-6 20 7 21-7 8 15-24 6-21-6-19 6Z" fill="#c0d9cb" />
        <path d="m28 32 4 11m16-6 4 11" />
        <path d="M43 41S26 27 26 18a17 17 0 1 1 34 0c0 10-17 23-17 23Z" fill="#ff9158" /><circle cx="43" cy="18" r="6" fill="#fff4db" />
      </g>}
      {variant === 2 && <g transform="rotate(-7 41 27)">
        <rect x="17" y="5" width="42" height="43" rx="3" fill="#fff1cc" />
        <path d="M25 15h23m-23 8h17m-17 8h14" />
        <path d="m41 40 3-10L66 8l7 7-22 22Z" fill="#ff9258" /><path d="m44 30 7 7m11-25 7 7" />
      </g>}
      {variant === 3 && <g>
        <path d="M18 10h40q9 0 9 10v14q0 9-10 9H36l-13 8 1-8h-6q-9 0-9-9V19q0-9 9-9Z" fill="#cfdbff" />
        <path d="m37 16 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#fff5d8" /><path d="m60 4 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#ff9158" />
      </g>}
    </svg>
  );
}
