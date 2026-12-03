import { ImageResponse } from "next/og";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!/^[a-z0-9][a-z0-9-]{0,179}$/i.test(slug)) return new Response(null, { status: 404 });

  const seed = [...slug].reduce((value, letter) => (Math.imul(value, 31) + letter.charCodeAt(0)) >>> 0, 0);
  const requested = new URL(_request.url).searchParams.get("variant");
  const variant = requested !== null && /^(?:[0-9]|1[0-9])$/.test(requested) ? Number(requested) : seed % 20;
  const motif = Math.floor(variant / 4);
  const palettes = [
    ["#f7f6f2", "#073bff", "#ff601c"],
    ["#073bff", "#e8edff", "#ff601c"],
    ["#11170f", "#f7f6f2", "#ff601c"],
    ["#ff601c", "#11170f", "#f7f6f2"],
  ];
  const [paper, ink, accent] = palettes[variant % palettes.length];
  const tilt = (seed % 40) - 20;
  const offset = 520 + (seed % 160);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", position: "relative", display: "flex", backgroundColor: paper, overflow: "hidden" }}>
      {Array.from({ length: 70 }, (_, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: 40 + (index % 14) * 85,
            top: 37 + Math.floor(index / 14) * 133,
            width: 7,
            height: 7,
            borderRadius: 7,
            backgroundColor: ink,
            opacity: 0.26,
          }}
        />
      ))}
      {Array.from({ length: 9 }, (_, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: 120 + index * 102,
            top: -170,
            width: 26,
            height: 970,
            backgroundColor: ink,
            opacity: 0.12,
            transform: `rotate(${24 + tilt}deg)`,
          }}
        />
      ))}
      {motif === 0 && <div
        style={{
          position: "absolute",
          left: offset - 190,
          top: 115,
          width: 380,
          height: 380,
          borderRadius: 190,
          border: `4px solid ${ink}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: paper,
        }}
      >
        {[0, 60, 120].map((angle) => (
          <div
            key={angle}
            style={{
              position: "absolute",
              width: 296,
              height: 34,
              borderRadius: 17,
              backgroundColor: ink,
              transform: `rotate(${angle + tilt}deg)`,
            }}
          />
        ))}
        <div style={{ position: "absolute", width: 66, height: 66, borderRadius: 33, backgroundColor: accent }} />
      </div>}
      {motif === 1 && [0, 1, 2, 3].map((index) => (
        <div key={index} style={{ position: "absolute", left: 390 + index * 42, top: 65 + index * 42, width: 460 - index * 84, height: 460 - index * 84, border: `22px solid ${index % 2 ? accent : ink}`, borderRadius: 500 }} />
      ))}
      {motif === 2 && [0, 1, 2, 3, 4].map((index) => (
        <div key={index} style={{ position: "absolute", left: 340 + index * 100, top: 375 - index * 65, width: 68, height: 100 + index * 65, backgroundColor: index % 2 ? accent : ink, transform: "rotate(-8deg)" }} />
      ))}
      {motif === 3 && [0, 1, 2, 3].map((index) => (
        <div key={index} style={{ position: "absolute", left: 345 + index * 95, top: 140 + (index % 2) * 145, width: 190, height: 190, backgroundColor: index % 2 ? accent : ink, transform: "rotate(45deg)", border: `4px solid ${paper}` }} />
      ))}
      {motif === 4 && [0, 1, 2].map((index) => (
        <div key={index} style={{ display: "flex", position: "absolute", left: 330 + index * 170, top: 90 + index * 75, width: 230, height: 300, backgroundColor: paper, border: `8px solid ${ink}`, boxShadow: `14px 14px 0 ${accent}`, transform: `rotate(${index * 12 - 12}deg)` }}>
          <div style={{ position: "absolute", left: 30, top: 40, width: 155, height: 85, backgroundColor: index % 2 ? accent : ink }} />
          {[0, 1, 2].map((line) => <div key={line} style={{ position: "absolute", left: 30, top: 155 + line * 32, width: 155 - line * 20, height: 8, backgroundColor: ink }} />)}
        </div>
      ))}
      <div
        style={{
          display: "flex",
          position: "absolute",
          bottom: 34,
          left: 150,
          backgroundColor: ink,
          color: paper,
          padding: "12px 18px",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 2,
        }}
      >
        SPARKLINES STUDIO
      </div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" } },
  );
}
