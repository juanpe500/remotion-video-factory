import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, Easing } from "remotion";

export const SLUG = "influenciamos-0102";
export const FPS = 30;

// influenciamos.com brand tokens (app/static/css/app.css)
export const C = {
  bg: "#f3eee5",
  card: "#fffdf8",
  ink: "#1c1b18",
  ink2: "#3a3833",
  mute: "#77716a",
  coral: "#ff4f2e",
  blue: "#2140ff",
  butter: "#ffd23f",
  mint: "#b9e6cf",
};
export const FONT = "Bricolage, 'Segoe UI', system-ui, sans-serif";
export const EMOJI_FONT = "'Noto Color Emoji', 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";

export const SHOTS = ["home-mobile.jpg", "ejemplos-mobile.jpg", "home-desktop.jpg", "ejemplos-desktop.jpg"];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (x: number) => Easing.out(Easing.cubic)(clamp01(x));
export const easeIO = (x: number) => Easing.inOut(Easing.cubic)(clamp01(x));
export const rnd = (s: number) => {
  const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
export const range = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const pop = (f: number, delay = 0, damping = 11) =>
  spring({ frame: f - delay, fps: FPS, config: { damping, stiffness: 170, mass: 0.7 } });

export const img = (name: string) => staticFile(`${SLUG}/images/${name}`);

export const Shot: React.FC<{ name: string; style?: React.CSSProperties; pos?: string }> = ({ name, style, pos }) => (
  <Img
    src={img(name)}
    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos ?? "top center", display: "block", ...style }}
  />
);

export const Paper: React.FC<{ color?: string; children?: React.ReactNode }> = ({ color, children }) => (
  <AbsoluteFill style={{ background: color ?? C.bg, overflow: "hidden" }}>{children}</AbsoluteFill>
);

export const Center: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", ...style }}>{children}</AbsoluteFill>
);

export const Sticker: React.FC<{
  text: React.ReactNode;
  bg?: string;
  fg?: string;
  size?: number;
  rot?: number;
  style?: React.CSSProperties;
}> = ({ text, bg = C.butter, fg = C.ink, size = 64, rot = -3, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.3,
      background: bg,
      color: fg,
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1,
      padding: `${size * 0.32}px ${size * 0.55}px`,
      borderRadius: size * 0.6,
      border: `${Math.max(4, size * 0.08)}px solid ${C.ink}`,
      boxShadow: `0 ${size * 0.12}px 0 ${C.ink}`,
      transform: `rotate(${rot}deg)`,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {text}
  </div>
);

export const BigWord: React.FC<{ text: string; size?: number; color?: string; style?: React.CSSProperties }> = ({
  text,
  size,
  color = C.ink,
  style,
}) => {
  const fs = size ?? Math.min(200, Math.floor(1750 / Math.max(6, text.length)));
  return (
    <div
      style={{
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: fs,
        lineHeight: 0.95,
        letterSpacing: "-0.04em",
        color,
        textAlign: "center",
        padding: "0 60px",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

export const Emoji: React.FC<{ e: string; size: number; style?: React.CSSProperties }> = ({ e, size, style }) => (
  <span style={{ fontFamily: EMOJI_FONT, fontSize: size, lineHeight: 1, ...style }}>{e}</span>
);

export const Phone: React.FC<{ children?: React.ReactNode; w?: number; style?: React.CSSProperties }> = ({
  children,
  w = 700,
  style,
}) => {
  const h = w * 2.05;
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: w * 0.13,
        background: C.ink,
        padding: w * 0.035,
        boxShadow: "0 60px 120px rgba(28,27,24,.35)",
        position: "relative",
        ...style,
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: w * 0.1, overflow: "hidden", position: "relative", background: C.card }}>
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          top: w * 0.06,
          left: "50%",
          width: w * 0.3,
          height: w * 0.07,
          marginLeft: -w * 0.15,
          borderRadius: 99,
          background: C.ink,
        }}
      />
    </div>
  );
};

export const Laptop: React.FC<{ children?: React.ReactNode; w?: number; style?: React.CSSProperties }> = ({
  children,
  w = 980,
  style,
}) => (
  <div style={{ width: w, position: "relative", ...style }}>
    <div
      style={{
        width: w,
        height: w * 0.625,
        background: C.ink,
        borderRadius: w * 0.03,
        padding: w * 0.025,
        boxShadow: "0 50px 100px rgba(28,27,24,.3)",
      }}
    >
      <div style={{ width: "100%", height: "100%", overflow: "hidden", borderRadius: w * 0.008, background: C.card }}>{children}</div>
    </div>
    <div style={{ width: w * 1.14, marginLeft: -w * 0.07, height: w * 0.035, background: "#3a3833", borderRadius: `0 0 ${w * 0.04}px ${w * 0.04}px` }} />
  </div>
);

// Simple creator figure, same style as the hero card on influenciamos.com
export const Creator: React.FC<{ w?: number; style?: React.CSSProperties }> = ({ w = 420, style }) => (
  <div style={{ width: w, height: w * 1.3, position: "relative", ...style }}>
    <div style={{ position: "absolute", left: w * 0.27, top: 0, width: w * 0.46, height: w * 0.46, borderRadius: "50%", background: "#f1c4a3" }} />
    <div
      style={{
        position: "absolute",
        left: w * 0.26,
        top: -w * 0.02,
        width: w * 0.48,
        height: w * 0.2,
        borderRadius: `${w * 0.24}px ${w * 0.24}px 0 0`,
        background: "#2a1d14",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: w * 0.05,
        top: w * 0.55,
        width: w * 0.9,
        height: w * 0.8,
        borderRadius: `${w * 0.45}px ${w * 0.45}px 0 0`,
        background: C.ink,
      }}
    />
  </div>
);

export const Logo: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 220, style }) => (
  <Img src={staticFile(`${SLUG}/logo.png`)} style={{ width: size, height: size, borderRadius: size * 0.22, ...style }} />
);

export const Wordmark: React.FC<{ size?: number; color?: string }> = ({ size = 110, color = C.ink }) => (
  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, letterSpacing: "-0.04em", color, display: "flex", alignItems: "baseline" }}>
    influenciamos
    <span style={{ width: size * 0.2, height: size * 0.2, borderRadius: "50%", background: C.coral, marginLeft: size * 0.04, display: "inline-block" }} />
  </div>
);

export const Typed: React.FC<{ text: string; p: number; size?: number; caret?: boolean; style?: React.CSSProperties }> = ({
  text,
  p,
  size = 60,
  caret = true,
  style,
}) => {
  const n = Math.round(clamp01(p) * text.length);
  return (
    <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: size, color: C.ink, ...style }}>
      {text.slice(0, n)}
      {caret ? <span style={{ display: "inline-block", width: size * 0.07, height: size * 0.95, background: C.coral, marginLeft: 4, verticalAlign: "middle" }} /> : null}
    </span>
  );
};

export const Field: React.FC<{ label: string; text: string; p: number; w?: number }> = ({ label, text, p, w = 860 }) => (
  <div style={{ width: w }}>
    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 44, color: C.ink, marginBottom: 18 }}>{label}</div>
    <div
      style={{
        background: "#fff",
        border: `5px solid ${p > 0 ? C.coral : "#e4dccd"}`,
        borderRadius: 34,
        padding: "34px 36px",
        minHeight: 130,
      }}
    >
      <Typed text={text} p={p} size={56} />
    </div>
  </div>
);

export const Cursor: React.FC<{ x: number; y: number; click?: number }> = ({ x, y, click = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
    {click > 0 && click < 1 ? (
      <div
        style={{
          position: "absolute",
          left: -90 * click,
          top: -90 * click,
          width: 180 * click,
          height: 180 * click,
          borderRadius: "50%",
          border: `8px solid ${C.coral}`,
          opacity: 1 - click,
        }}
      />
    ) : null}
    <svg width="90" height="110" viewBox="0 0 24 30" style={{ position: "absolute", left: -6, top: -4, transform: `scale(${1 - 0.15 * Math.sin(Math.PI * clamp01(click))})` }}>
      <path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 17 L20 17 Z" fill="#fff" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  </div>
);
