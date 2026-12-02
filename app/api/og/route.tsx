import { ImageResponse } from "next/og";

export const runtime = "nodejs";

function initial(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = (searchParams.get("name") || "Buildemics Student").slice(0, 80);
  const headline = (searchParams.get("headline") || "Student researcher and builder").slice(0, 140);
  const featured = searchParams.get("featured") === "1";
  const hue = Math.max(0, Math.min(360, Number(searchParams.get("hue") || 262)));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #ffffff 0%, #f4f2ff 55%, #e9e1ff 100%)",
          fontFamily: "sans-serif",
          color: "#252829",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -120, width: 460, height: 460, borderRadius: 999, background: `hsl(${hue} 75% 86%)`, opacity: 0.55, display: "flex" }} />
        <div style={{ position: "absolute", right: 90, bottom: -170, width: 430, height: 430, borderRadius: 999, background: `hsl(${hue + 30} 75% 80%)`, opacity: 0.35, display: "flex" }} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 54, height: 54, borderRadius: 16, background: "#5C1FD0", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 30, fontWeight: 800 }}>b</div>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>buildemics<span style={{ color: "#5C1FD0" }}>.</span></div>
          </div>
          <div style={{ display: "flex", borderRadius: 999, border: "1px solid rgba(92,31,208,.18)", background: "rgba(255,255,255,.7)", padding: "10px 18px", fontSize: 18, fontWeight: 700, color: "#2F1AA3" }}>
            {featured ? "Buildemics Researcher" : "Student Directory"}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <div style={{ width: 150, height: 150, borderRadius: 38, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, fontWeight: 800, color: "#2F1AA3", background: `hsl(${hue} 75% 90%)`, border: "1px solid rgba(92,31,208,.12)" }}>
            {initial(name)}
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
            <div style={{ display: "flex", fontSize: 62, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.05 }}>{name}</div>
            <div style={{ display: "flex", marginTop: 18, fontSize: 27, lineHeight: 1.35, color: "#4b5054" }}>{headline}</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(37,40,41,.12)", paddingTop: 24 }}>
          <div style={{ display: "flex", fontSize: 20, color: "#5d6368" }}>Consent-first profiles | buildemics.com</div>
          <div style={{ display: "flex", fontSize: 20, fontWeight: 700, color: "#5C1FD0" }}>Student Public Directory</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
