import React, { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import type { AudioSyncedProps } from "../../../lib/calculateAudioMetadata";
import {
  C,
  FONT,
  FPS,
  SHOTS,
  SLUG,
  BigWord,
  Center,
  Cursor,
  Emoji,
  Field,
  Laptop,
  Logo,
  Paper,
  Phone,
  Shot,
  Sticker,
  Typed,
  Wordmark,
  clamp01,
  ease,
  pop,
  rnd,
} from "../kit";
import { EFFECTS, FxLabel, Particles, TransFx, renderFx } from "../fx";

export const OUTRO_FRAMES = 75;

// ------------------------------------------------------------------ assets
function useBrandFont() {
  const [handle] = useState(() => delayRender("brand font"));
  useEffect(() => {
    const faces = [
      new FontFace("Bricolage", `url(${staticFile(`${SLUG}/fonts/bricolage-latin.woff2`)}) format('woff2')`, { weight: "200 800" }),
      new FontFace("Bricolage", `url(${staticFile(`${SLUG}/fonts/bricolage-latin-ext.woff2`)}) format('woff2')`, {
        weight: "200 800",
        unicodeRange: "U+0100-02AF, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
      }),
    ];
    Promise.all(faces.map((ff) => ff.load().then((x) => document.fonts.add(x))))
      .catch(() => undefined)
      .finally(() => continueRender(handle));
  }, [handle]);
}

function useCaptions(): Caption[] | null {
  const [caps, setCaps] = useState<Caption[] | null>(null);
  const [handle] = useState(() => delayRender("captions"));
  useEffect(() => {
    fetch(staticFile(`${SLUG}/captions.json`))
      .then((r) => (r.ok ? r.json() : []))
      .then((c: Caption[]) => setCaps(c))
      .catch(() => setCaps([]))
      .finally(() => continueRender(handle));
  }, [handle]);
  return caps;
}

type Segments = { rapStartMs?: number; rapEndMs?: number };
function useSegments(): Segments | null {
  const [seg, setSeg] = useState<Segments | null>(null);
  const [handle] = useState(() => delayRender("segments"));
  useEffect(() => {
    fetch(staticFile(`${SLUG}/segments.json`))
      .then((r) => (r.ok ? r.json() : {}))
      .then((s: Segments) => setSeg(s))
      .catch(() => setSeg({}))
      .finally(() => continueRender(handle));
  }, [handle]);
  return seg;
}

// ------------------------------------------------------------- timeline
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");

type Word = { w: string; ms: number };
function toWords(caps: Caption[]): Word[] {
  const out: Word[] = [];
  for (const c of caps) {
    if (!c.text.trim()) continue;
    if (out.length && !c.text.startsWith(" ")) out[out.length - 1].w += c.text;
    else out.push({ w: c.text, ms: c.startMs });
  }
  return out.map((o) => ({ ...o, w: norm(o.w) }));
}

type Timeline = {
  intro: number;
  steps: number;
  s: number[];
  fx: number;
  rap: number;
  rapEnd: number;
  price: number;
  comp: number;
  cta: number;
  end: number;
};

function buildTimeline(caps: Caption[], endFrame: number, seg: Segments): Timeline {
  const ws = toWords(caps);
  const T = (endFrame / FPS) * 1000;
  let last = 0;
  const find = (re: RegExp, after: number, fallbackFrac: number, prev?: RegExp) => {
    const hit = ws.find((o, j) => o.ms >= after && re.test(o.w) && (!prev || (j > 0 && prev.test(ws[j - 1].w))));
    const ms = hit ? hit.ms : fallbackFrac * T;
    last = Math.max(last + 400, ms);
    return last;
  };
  const intro = find(/^influenciamos$/, 1500, 0.07);
  const steps = find(/^(asi|funciona)$/, intro + 1000, 0.18);
  const s1 = find(/^(uno|1)$/, steps, 0.2);
  const s2 = find(/^(dos|2)$/, s1 + 500, 0.26);
  const s3 = find(/^(tres|3)$/, s2 + 500, 0.31);
  const s4 = find(/^(cuatro|4)$/, s3 + 500, 0.36);
  const s5 = find(/^(cinco|5)$/, s4 + 500, 0.41);
  const fx = find(/^efectos$/, s5 + 1500, 0.4);
  // the sped-up names block (scripts/ugc-audio.ts) drives the montage
  const rap = seg.rapStartMs ?? fx + 1500;
  const rapEnd = seg.rapEndMs ?? rap + 0.35 * T;
  last = Math.max(last, rapEnd);
  // "¿El precio?" — not "contador de precio" from the effects list
  const price = find(/^precio$/, rapEnd, 0.8, /^el$/);
  const comp = find(/^competencia$/, price + 1000, 0.88);
  const cta = find(/^entra$/, comp + 1000, 0.93);
  const toF = (ms: number) => Math.round((ms / 1000) * FPS);
  return {
    intro: toF(intro),
    steps: toF(steps),
    s: [s1, s2, s3, s4, s5].map(toF),
    fx: toF(fx),
    rap: toF(rap),
    rapEnd: toF(rapEnd),
    price: toF(price),
    comp: toF(comp),
    cta: toF(cta),
    end: endFrame,
  };
}

// --------------------------------------------------------------- scenes
type SP = { f: number; d: number };

// "Para. Sí, tú. Ese dedo... acaba de frenar. Eso es un buen video UGC."
function Hook({ f, d }: SP) {
  const q = d / 4;
  if (f < q) {
    const a = Math.max(0, 1 - f / 12) * 50;
    return (
      <Paper color={C.coral}>
        <Center style={{ transform: `scale(${1 + 0.25 * pop(f, 0, 8)}) translate(${(rnd(f) - 0.5) * a}px, ${(rnd(f + 5) - 0.5) * a}px)` }}>
          <BigWord text="PARA." size={330} color="#fff" style={{ WebkitTextStroke: `14px ${C.ink}`, paintOrder: "stroke" }} />
        </Center>
      </Paper>
    );
  }
  if (f < 2 * q) {
    const g = f - q;
    return (
      <Paper color={C.butter}>
        <Center>
          <div style={{ display: "flex", alignItems: "center", gap: 30, transform: `scale(${pop(g, 0, 9)})` }}>
            <BigWord text="Sí, tú" size={230} />
            <Emoji e="👉" size={220} style={{ display: "inline-block", transform: `translateX(${Math.sin(g / 3) * 30}px) scaleX(-1)` }} />
          </div>
        </Center>
      </Paper>
    );
  }
  if (f < 3 * q) {
    // a feed being scrolled that slams to a stop
    const g = f - 2 * q;
    const t = clamp01(g / q);
    const y = -(1 - Math.pow(1 - t, 4)) * 1600;
    return (
      <Paper color={C.ink}>
        <Center>
          <Phone w={700}>
            <div style={{ position: "absolute", left: 0, right: 0, top: y, filter: `blur(${(1 - t) * 14}px)` }}>
              {[0, 1, 0, 1].map((k, j) => (
                <div key={j} style={{ height: 1300 }}>
                  <Shot name={SHOTS[k]} />
                </div>
              ))}
            </div>
          </Phone>
        </Center>
        {t > 0.75 ? (
          <Center>
            <Sticker text="STOP ✋" bg={C.coral} fg="#fff" size={130} rot={-8} style={{ transform: `scale(${3 - 2 * pop(g - 0.75 * q, 0, 14)}) rotate(-8deg)` }} />
          </Center>
        ) : null}
      </Paper>
    );
  }
  const g = f - 3 * q;
  return (
    <Paper color={C.bg}>
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `translateY(${(1 - pop(g)) * -500}px)` }}>
        <Sticker text="Eso es un buen video UGC" bg={C.ink} fg="#fff" size={70} rot={-2} />
      </div>
      <Center>
        <div style={{ transform: `scale(${0.8 + 0.2 * pop(g, 3)})` }}>
          <Phone w={560}>
            <Shot name="ejemplos-mobile.jpg" />
          </Phone>
        </div>
      </Center>
      <Particles f={g} n={10} seed={3} kind="emoji" />
    </Paper>
  );
}

// "En influenciamos hacemos videos UGC... TikTok, Reels y Shorts. Sin buscar creadores..."
function Intro({ f, d }: SP) {
  const a = d * 0.3;
  const b = d * 0.62;
  if (f < a) {
    const k = pop(f, 0, 10);
    return (
      <Paper color={C.bg}>
        <Center>
          <div style={{ transform: `scale(${k}) rotate(${(1 - k) * -40}deg)` }}>
            <Logo size={380} />
          </div>
          <div style={{ marginTop: 60, clipPath: `inset(0 ${100 - ease(f / (a * 0.7)) * 100}% 0 0)` }}>
            <Wordmark size={130} />
          </div>
        </Center>
      </Paper>
    );
  }
  if (f < b) {
    const g = f - a;
    const plats = [
      ["TikTok", C.ink, "#fff"],
      ["Reels", C.coral, "#fff"],
      ["Shorts", C.butter, C.ink],
    ];
    return (
      <Paper color={C.mint}>
        <div style={{ position: "absolute", top: 330, left: 40, transform: `scale(${0.75 + 0.06 * (g / (b - a))})`, transformOrigin: "0 0" }}>
          <Laptop w={1300}>
            <Shot name="home-desktop.jpg" />
          </Laptop>
        </div>
        <div style={{ position: "absolute", top: 1080, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24 }}>
          {plats.map(([t, bg, fg], j) => (
            <div key={t} style={{ transform: `scale(${pop(g, 6 + j * 5)})` }}>
              <Sticker text={t} bg={bg} fg={fg} size={70} rot={j % 2 ? 4 : -4} />
            </div>
          ))}
        </div>
      </Paper>
    );
  }
  const g = f - b;
  const items = ["buscar creadores", "negociar", "perseguir a nadie"];
  const per = (d - b) / 3;
  return (
    <Paper color={C.card}>
      <Center style={{ alignItems: "flex-start", padding: "0 110px", gap: 40 }}>
        {items.map((t, j) => {
          const s = clamp01((g - j * per) / 8);
          const strike = clamp01((g - j * per - 8) / 8);
          return (
            <div key={t} style={{ position: "relative", fontFamily: FONT, fontWeight: 800, fontSize: 96, color: C.ink, opacity: s, transform: `translateX(${(1 - s) * -200}px)` }}>
              <span style={{ color: C.coral }}>sin </span>
              {t}
              <div style={{ position: "absolute", left: 0, top: "55%", height: 16, width: `${strike * 100}%`, background: C.coral, borderRadius: 8, transform: "rotate(-2deg)" }} />
            </div>
          );
        })}
      </Center>
    </Paper>
  );
}

function StepBadge({ n, f }: { n: number; f: number }) {
  return (
    <div style={{ position: "absolute", top: 160, left: 60, transform: `scale(${pop(f)})`, transformOrigin: "0 0" }}>
      <Sticker text={`Paso ${n} de 5`} bg={C.coral} fg="#fff" size={64} rot={-4} />
    </div>
  );
}

function Step({ n, f, d }: SP & { n: number }) {
  const p = clamp01(f / d);
  if (n === 1) {
    return (
      <Paper color={C.bg}>
        <StepBadge n={1} f={f} />
        <Center>
          <div style={{ transform: `translateY(${(1 - pop(f, 0, 12)) * 900}px)` }}>
            <Phone w={640}>
              <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 72%", transform: `scale(${1 + 0.45 * ease(p * 1.5)})` }}>
                <Shot name="home-mobile.jpg" />
              </div>
            </Phone>
          </div>
        </Center>
        <div style={{ position: "absolute", left: 110, bottom: 460, transform: `scale(${pop(f, 14)})`, transformOrigin: "0 100%" }}>
          <Sticker text="sin cuenta ✓" bg={C.mint} size={60} rot={3} />
        </div>
      </Paper>
    );
  }
  if (n === 2) {
    return (
      <Paper color={C.card}>
        <StepBadge n={2} f={f} />
        <Center style={{ gap: 60 }}>
          <Field label="Links donde está tu diseño" text="https://tumarca.com" p={p * 1.6} />
          <Field label="" text="App Store, Instagram…" p={p * 1.6 - 0.6} />
        </Center>
        <Cursor x={300 + p * 200} y={1250 - p * 150} click={clamp01((p - 0.2) * 5)} />
      </Paper>
    );
  }
  if (n === 3) {
    const chips: [string, string][] = [
      ["0:30", C.butter],
      ["0:60", C.butter],
      ["9:16", C.mint],
      ["1:1", C.mint],
      ["🎤 Karaoke", "#fff"],
      ["💥 Glitch", "#fff"],
      ["🔥 Fuego", "#fff"],
      ["📱 iPhone", "#fff"],
      ["⭐ 5 estrellas", "#fff"],
      ["🎉 Confeti", "#fff"],
    ];
    return (
      <Paper color={C.blue}>
        <StepBadge n={3} f={f} />
        <div style={{ position: "absolute", top: 380, left: 60, right: 60, display: "flex", flexWrap: "wrap", gap: 28 }}>
          {chips.map(([t, bg], j) => {
            const on = p * chips.length * 1.2 > j;
            return (
              <div key={t} style={{ transform: `scale(${pop(f, j * 3, 10)})` }}>
                <Sticker text={t} bg={on ? bg : "#ffffff55"} size={64} rot={(rnd(j) - 0.5) * 8} />
              </div>
            );
          })}
        </div>
      </Paper>
    );
  }
  if (n === 4) {
    const stampAt = d * 0.35;
    const s = pop(f - stampAt, 0, 14);
    return (
      <Paper color={C.bg}>
        <StepBadge n={4} f={f} />
        <Center>
          <div style={{ background: C.card, border: `6px solid ${C.ink}`, borderRadius: 50, padding: 60, width: 880, fontFamily: FONT, boxShadow: `0 16px 0 ${C.ink}` }}>
            <div style={{ fontSize: 44, color: C.mute }}>Pedido Nº 0102</div>
            <div style={{ fontSize: 80, fontWeight: 800, margin: "10px 0 30px" }}>Tu marca</div>
            <div style={{ fontSize: 50, color: C.ink2 }}>120s · 9:16 · efectos incluidos</div>
            <div style={{ fontSize: 50, color: C.ink2, marginTop: 30 }}>{f > d * 0.6 ? "💳 recién ahora pagas" : "⏳ en revisión…"}</div>
          </div>
          {f > stampAt ? (
            <div style={{ position: "absolute", top: 1000, transform: `rotate(-14deg) scale(${3 - 2 * s})`, opacity: Math.min(1, s * 2) }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 150, color: C.coral, border: `16px solid ${C.coral}`, borderRadius: 30, padding: "10px 50px", background: "rgba(255,253,248,.85)" }}>
                APROBADO
              </div>
            </div>
          ) : null}
        </Center>
      </Paper>
    );
  }
  // n === 5: delivery + revisions
  const k = pop(f, 0, 12);
  return (
    <Paper color={C.mint}>
      <StepBadge n={5} f={f} />
      <Center>
        <Phone w={600}>
          <Shot name="ejemplos-mobile.jpg" />
        </Phone>
      </Center>
      <div style={{ position: "absolute", top: 330, left: 50, right: 50, transform: `translateY(${(1 - k) * -700}px)` }}>
        <div style={{ background: "rgba(255,255,255,.96)", borderRadius: 50, padding: 36, display: "flex", gap: 30, alignItems: "center", fontFamily: FONT, boxShadow: "0 30px 60px rgba(0,0,0,.25)" }}>
          <Logo size={120} />
          <div>
            <div style={{ fontSize: 44, fontWeight: 800 }}>influenciamos</div>
            <div style={{ fontSize: 42, color: C.ink2 }}>Tu video está listo 🎬</div>
          </div>
        </div>
      </div>
      {p > 0.55 ? (
        <div style={{ position: "absolute", bottom: 480, right: 60, transform: `scale(${pop(f - d * 0.55)})`, transformOrigin: "100% 100%" }}>
          <div style={{ background: C.blue, color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 54, padding: "28px 40px", borderRadius: "40px 40px 6px 40px" }}>
            ¿Un cambio? Lo ajustamos 👌
          </div>
        </div>
      ) : null}
    </Paper>
  );
}

// Every catalog effect, in catalog order, each labeled with its name. The voice raps the
// names in the same order, so each effect gets screen time proportional to its name's length.
const FX_WEIGHTS = EFFECTS.map(([, name]) => name.length + 4);
const FX_TOTAL = FX_WEIGHTS.reduce((s, w) => s + w, 0);
function Montage({ f, d }: SP) {
  const n = EFFECTS.length;
  let acc = 0;
  let idx = n - 1;
  let start = 0;
  let per = 1;
  for (let j = 0; j < n; j++) {
    const len = (FX_WEIGHTS[j] / FX_TOTAL) * d;
    if (f < acc + len) {
      idx = j;
      start = acc;
      per = len;
      break;
    }
    acc += len;
    if (j === n - 1) {
      start = acc - len;
      per = len;
    }
  }
  const lf = f - start;
  const fx = EFFECTS[idx];
  return (
    <AbsoluteFill>
      {renderFx(fx, lf, per, idx)}
      <FxLabel fx={fx} f={lf} />
      <div style={{ position: "absolute", right: 50, top: 160 }}>
        <Sticker text={`${idx + 1}/${n}`} bg={C.ink} fg="#fff" size={44} rot={3} />
      </div>
    </AbsoluteFill>
  );
}

// "¿Y los efectos? Agárrate."
function HoldOn({ f }: SP) {
  const a = Math.max(0, 1 - f / 15) * 40;
  return (
    <Paper color={C.blue}>
      <Center style={{ gap: 40 }}>
        <BigWord text="¿Y los efectos?" size={140} color="#fff" style={{ transform: `scale(${pop(f, 0, 9)})` }} />
        <div style={{ transform: `translate(${(rnd(f) - 0.5) * a}px, ${(rnd(f + 3) - 0.5) * a}px) scale(${pop(f, 8, 7)})` }}>
          <Sticker text="Agárrate 🎤" bg={C.butter} size={110} rot={-5} />
        </div>
      </Center>
    </Paper>
  );
}

// "Ciento cuarenta y dos efectos. Y todos están incluidos."
function Included({ f }: SP) {
  return (
    <Paper color={C.ink}>
      <Particles f={f} n={30} seed={41} kind="confetti" />
      <Center style={{ gap: 30 }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 420, letterSpacing: "-0.06em", color: C.butter, lineHeight: 0.85, transform: `scale(${pop(f, 0, 8)})` }}>
          {Math.round(ease(f / 12) * EFFECTS.length)}
        </div>
        <div style={{ transform: `scale(${pop(f, 6)})` }}>
          <Sticker text="efectos · todos incluidos" bg={C.coral} fg="#fff" size={70} rot={-3} />
        </div>
      </Center>
    </Paper>
  );
}

// "¿El precio? Cien dólares cada treinta segundos. Sin suscripción. Sin contratos..."
function Price({ f, d }: SP) {
  const a = d * 0.4;
  const b = d * 0.7;
  const p = clamp01(f / 12);
  return (
    <Paper color={C.butter}>
      <Particles f={f} n={16} seed={11} kind="coins" />
      <Center>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 330, letterSpacing: "-0.06em", color: C.ink, lineHeight: 0.9, transform: `scale(${pop(f, 0, 9)})` }}>
          ${Math.round(ease(p) * 100)}
        </div>
        <div style={{ marginTop: 30 }}>
          <Sticker text="cada 30 segundos" bg="#fff" size={70} rot={-3} />
        </div>
        {f > a ? (
          <div style={{ marginTop: 60, display: "flex", gap: 24 }}>
            {["sin suscripción", "sin contratos"].map((t, j) => (
              <div key={t} style={{ transform: `scale(${pop(f - a, j * 6)})` }}>
                <Sticker text={`✓ ${t}`} bg={C.mint} size={54} rot={j ? 3 : -3} />
              </div>
            ))}
          </div>
        ) : null}
      </Center>
      {f > b ? (
        <Center>
          <div style={{ transform: `rotate(-10deg) scale(${3 - 2 * pop(f - b, 0, 14)})`, opacity: Math.min(1, pop(f - b, 0, 14) * 2), marginTop: 1100 }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 70, color: C.coral, border: `10px solid ${C.coral}`, borderRadius: 24, padding: "10px 30px", background: "rgba(255,253,248,.9)", textAlign: "center" }}>
              NO SE COBRA
              <br />
              HASTA APROBAR
            </div>
          </div>
        </Center>
      ) : null}
    </Paper>
  );
}

// "Tu competencia ya está publicando todos los días. Tu marca merece frenar el scroll."
function Closer({ f, d }: SP) {
  const half = d * 0.5;
  if (f < half) {
    return (
      <Paper color={C.ink}>
        <Center style={{ gap: 40 }}>
          {[0, 1, 2].map((j) => (
            <div key={j} style={{ display: "flex", gap: 20, alignItems: "center", transform: `translateX(${(1 - pop(f, j * 5)) * 1100}px)` }}>
              <div style={{ width: 160, height: 160, borderRadius: 30, overflow: "hidden" }}>
                <Shot name={SHOTS[j % 4]} />
              </div>
              <div style={{ fontFamily: FONT, color: "#fff", fontSize: 56, fontWeight: 800 }}>
                competencia · <span style={{ color: C.butter }}>publicó hace {j + 1}h</span>
              </div>
            </div>
          ))}
        </Center>
      </Paper>
    );
  }
  const g = f - half;
  return (
    <Paper color={C.coral}>
      <Particles f={g} n={14} seed={21} kind="fire" />
      <Center>
        <BigWord text="Tu marca merece" size={120} color="#fff" style={{ transform: `scale(${pop(g)})` }} />
        <BigWord text="frenar el scroll" size={150} color={C.butter} style={{ WebkitTextStroke: `8px ${C.ink}`, paintOrder: "stroke", transform: `scale(${pop(g, 6, 8)})` }} />
      </Center>
    </Paper>
  );
}

// "Entra a influenciamos punto com, pide tu video, y nosotros hacemos el resto."
function Cta({ f, d }: SP) {
  const p = clamp01(f / d);
  const btn = d * 0.45;
  return (
    <Paper color={C.bg}>
      <Center style={{ gap: 80 }}>
        <div style={{ width: 940, background: "#fff", borderRadius: 99, padding: "40px 50px", display: "flex", gap: 26, alignItems: "center", border: `6px solid ${C.ink}` }}>
          <Emoji e="🔍" size={70} />
          <Typed text="influenciamos.com" p={p * 2.2} size={66} />
        </div>
        {f > btn ? (
          <div style={{ position: "relative", transform: `scale(${pop(f - btn, 0, 9) * (1 + 0.04 * Math.sin(f / 3))})` }}>
            <Sticker text="+ Pide tu video" bg={C.coral} fg="#fff" size={110} rot={0} />
            <Emoji e="👆" size={170} style={{ position: "absolute", right: -30, top: 110 + Math.abs(Math.sin(f / 5)) * 40 }} />
          </div>
        ) : null}
      </Center>
      {f > btn + 10 ? <Particles f={f - btn} n={26} seed={31} kind="confetti" /> : null}
    </Paper>
  );
}

function Outro({ f }: { f: number }) {
  const k = pop(f, 0, 10);
  return (
    <Paper color={C.ink}>
      <Center style={{ gap: 50 }}>
        <div style={{ transform: `scale(${k})` }}>
          <Logo size={300} />
        </div>
        <div style={{ opacity: clamp01((f - 6) / 10) }}>
          <Wordmark size={120} color="#fff" />
        </div>
        <div style={{ opacity: clamp01((f - 14) / 10), fontFamily: FONT, fontWeight: 700, fontSize: 64, color: C.butter }}>Videos que frenan el scroll.</div>
        <div style={{ transform: `scale(${pop(f, 22)})` }}>
          <Sticker text={f > 50 ? "✓ Siguiendo" : "+ Seguir"} bg={f > 50 ? "#fff" : C.coral} fg={f > 50 ? C.ink : "#fff"} size={70} rot={0} />
        </div>
      </Center>
    </Paper>
  );
}

// ------------------------------------------------------- karaoke captions
function Captions({ caps, frame, hide }: { caps: Caption[]; frame: number; hide: boolean }) {
  const pages = useMemo(() => createTikTokStyleCaptions({ captions: caps, combineTokensWithinMilliseconds: 900 }).pages, [caps]);
  if (hide || !pages.length) return null;
  const ms = (frame / FPS) * 1000;
  const page = pages.find((pg, j) => ms >= pg.startMs && ms < (pages[j + 1]?.startMs ?? pg.startMs + pg.durationMs + 400));
  if (!page || ms > page.startMs + page.durationMs + 600) return null;
  const local = ms - page.startMs;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, bottom: 300, display: "flex", justifyContent: "center", flexWrap: "wrap", transform: `scale(${0.9 + 0.1 * clamp01(local / 120)})` }}>
      {page.tokens.map((t, j) => {
        const active = ms >= t.fromMs && ms < t.toMs;
        return (
          <span
            key={j}
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 82,
              lineHeight: 1.15,
              whiteSpace: "pre",
              color: active ? C.ink : "#fff",
              background: active ? C.butter : "transparent",
              borderRadius: 18,
              padding: "0 8px",
              WebkitTextStroke: active ? "0" : `10px ${C.ink}`,
              paintOrder: "stroke",
            }}
          >
            {t.text.trim()}{" "}
          </span>
        );
      })}
    </div>
  );
}

// Short transition between big scenes, reusing the catalog transitions.
const JOINS = ["whip", "flash", "circle", "zoomthru", "heart", "slide", "blinds", "ink"];
const JOIN_FRAMES = 10;
const MONTAGE_CUT = 8;

export const Terminal: React.FC<AudioSyncedProps> = ({ narrationEndFrame }) => {
  useBrandFont();
  const caps = useCaptions();
  const seg = useSegments();
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const endFrame = narrationEndFrame ?? durationInFrames - OUTRO_FRAMES;
  const tl = useMemo(() => buildTimeline(caps ?? [], endFrame, seg ?? {}), [caps, endFrame, seg]);

  const cuts: [number, number, (sp: SP) => React.ReactNode][] = [
    [0, tl.intro, (sp) => <Hook {...sp} />],
    [tl.intro, tl.steps, (sp) => <Intro {...sp} />],
    [tl.steps, tl.s[1], (sp) => <Step n={1} {...sp} />],
    [tl.s[1], tl.s[2], (sp) => <Step n={2} {...sp} />],
    [tl.s[2], tl.s[3], (sp) => <Step n={3} {...sp} />],
    [tl.s[3], tl.s[4], (sp) => <Step n={4} {...sp} />],
    [tl.s[4], tl.fx, (sp) => <Step n={5} {...sp} />],
    [tl.fx, tl.rap, (sp) => <HoldOn {...sp} />],
    [tl.rap, tl.rapEnd, (sp) => <Montage {...sp} />],
    [tl.rapEnd, tl.price, (sp) => <Included {...sp} />],
    [tl.price, tl.comp, (sp) => <Price {...sp} />],
    [tl.comp, tl.cta, (sp) => <Closer {...sp} />],
    [tl.cta, tl.end, (sp) => <Cta {...sp} />],
    [tl.end, durationInFrames, (sp) => <Outro f={sp.f} />],
  ];
  const ci = Math.max(0, cuts.findIndex(([a, b]) => frame >= a && frame < b));
  const [a, b, render] = cuts[ci];
  const scene = render({ f: frame - a, d: Math.max(1, b - a) });

  // a flash of a catalog transition on each scene boundary (skips the montage, which cuts itself)
  const sinceCut = frame - a;
  const join =
    ci > 0 && ci !== MONTAGE_CUT && sinceCut < JOIN_FRAMES ? (
      <div style={{ position: "absolute", inset: 0, opacity: 1 - sinceCut / JOIN_FRAMES, mixBlendMode: "normal" }}>
        <TransFx v={JOINS[ci % JOINS.length]} f={JOIN_FRAMES / 2 + sinceCut / 2} d={JOIN_FRAMES} i={ci} name="" />
      </div>
    ) : null;

  const progress = clamp01(frame / endFrame);

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Audio src={staticFile(`${SLUG}/audio.mp3`)} />
      {scene}
      {join}
      <div style={{ position: "absolute", top: 60, left: 50, right: 50, height: 14, borderRadius: 99, background: "rgba(28,27,24,.15)" }}>
        <div style={{ width: `${progress * 100}%`, height: "100%", borderRadius: 99, background: C.coral }} />
      </div>
      <Captions caps={caps ?? []} frame={frame} hide={frame >= tl.end || (frame >= tl.rap && frame < tl.rapEnd)} />
      {frame < tl.end ? (
        <div style={{ position: "absolute", right: 46, bottom: 120, display: "flex", alignItems: "center", gap: 14, opacity: 0.9 }}>
          <Logo size={70} />
          <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, color: "#fff", WebkitTextStroke: `6px ${C.ink}`, paintOrder: "stroke" }}>influenciamos.com</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
