import { Composition, AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate } from "remotion";

// A 2-second portrait starter: Pandu fades in on Lokta-paper cream, then "नमस्ते!" is inked in.
const PanduHello = () => {
  const f = useCurrentFrame();
  const pandu = interpolate(f, [3, 27], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ink = interpolate(f, [27, 48], [100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#f6efe2", alignItems: "center", justifyContent: "center", gap: 40, flexDirection: "column", fontFamily: "Noto Sans Devanagari, sans-serif" }}>
      <Img src={staticFile("pandu-namaste.webp")} style={{ width: 620, height: 620, opacity: pandu, transform: `translateY(${(1 - pandu) * 40}px)` }} />
      <h1 lang="ne" style={{ color: "#1f2a44", fontSize: 150, fontWeight: 800, margin: 0, clipPath: `inset(0 ${ink}% 0 0)` }}>नमस्ते!</h1>
    </AbsoluteFill>
  );
};

export const Root = () => (
  <Composition id="PanduHello" component={PanduHello} durationInFrames={60} fps={30} width={1080} height={1920} />
);
