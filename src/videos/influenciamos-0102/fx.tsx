import React from "react";
import { AbsoluteFill } from "remotion";
import {
  C,
  FONT,
  SHOTS,
  BigWord,
  Center,
  Creator,
  Cursor,
  Emoji,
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
  easeIO,
  pop,
  rnd,
} from "./kit";

// Mirror of app/services/effects_catalog.py on influenciamos.com:
// [slug, name, category, kind, variant, icon]
export type Fx = [string, string, string, string, string, string];
export const EFFECTS: Fx[] = [
  ["subtitulos-karaoke", "Subtítulos karaoke", "texto", "text", "karaoke", "🎤"],
  ["texto-maquina", "Máquina de escribir", "texto", "text", "type", "⌨️"],
  ["texto-rebote", "Texto que rebota", "texto", "text", "bounce", "🏀"],
  ["texto-ola", "Texto en ola", "texto", "text", "wave", "🌊"],
  ["texto-neon", "Neón", "texto", "text", "neon", "💡"],
  ["texto-contorno", "Contorno grueso", "texto", "text", "outline", "✏️"],
  ["texto-resaltado", "Resaltador", "texto", "text", "highlight", "🖍️"],
  ["texto-caja", "Caja estilo TikTok", "texto", "text", "box", "🔲"],
  ["texto-3d", "Texto 3D", "texto", "text", "extrude", "🧊"],
  ["texto-degradado", "Degradado animado", "texto", "text", "gradient", "🌈"],
  ["texto-sacudida", "Sacudida de impacto", "texto", "text", "shake", "💥"],
  ["texto-glitch", "Texto glitch", "texto", "text", "glitch", "📺"],
  ["texto-sello", "Sello", "texto", "text", "stamp", "🔖"],
  ["texto-scramble", "Letras que se ordenan", "texto", "text", "scramble", "🔀"],
  ["texto-palabra-gigante", "Palabra gigante", "texto", "text", "pop", "🔠"],
  ["texto-desenfoque", "Aparece desde blur", "texto", "text", "blurin", "🌫️"],
  ["texto-split", "Texto partido", "texto", "text", "split", "✂️"],
  ["texto-fuego", "Texto en llamas", "texto", "text", "fire", "🔥"],
  ["texto-hook", "Título hook", "texto", "text", "hookbar", "🪝"],
  ["texto-emoji", "Emojis en subtítulos", "texto", "text", "emoji", "😂"],
  ["whip", "Whip transition", "transiciones", "trans", "whip", "💨"],
  ["glitch", "Glitch", "transiciones", "trans", "glitch", "⚡"],
  ["flash-blanco", "Flash blanco", "transiciones", "trans", "flash", "⚪"],
  ["splash-tinta", "Splash de tinta", "transiciones", "trans", "ink", "🖤"],
  ["drop-splash", "Drop splash", "transiciones", "trans", "drop", "💦"],
  ["wipe-circulo", "Wipe circular", "transiciones", "trans", "circle", "⭕"],
  ["deslizar", "Swipe", "transiciones", "trans", "slide", "👉"],
  ["zoom-traves", "Zoom a través", "transiciones", "trans", "zoomthru", "🎯"],
  ["giro-transicion", "Giro 360", "transiciones", "trans", "spin", "🌀"],
  ["pixelado", "Pixelado", "transiciones", "trans", "pixel", "👾"],
  ["desenfoque-transicion", "Blur dissolve", "transiciones", "trans", "blur", "🌁"],
  ["persiana", "Persianas", "transiciones", "trans", "blinds", "🪟"],
  ["luz-filtrada", "Light leak", "transiciones", "trans", "leak", "🌅"],
  ["pagina", "Pasar página", "transiciones", "trans", "page", "📄"],
  ["speed-ramp", "Speed ramp", "transiciones", "trans", "ramp", "⏩"],
  ["corte-beat", "Cortes al beat", "transiciones", "trans", "beat", "🥁"],
  ["mascara-forma", "Revelado con forma", "transiciones", "trans", "mask", "🎭"],
  ["rayas", "Rayas diagonales", "transiciones", "trans", "stripes", "🦓"],
  ["quemadura-film", "Film burn", "transiciones", "trans", "burn", "🎞️"],
  ["transformacion", "Transformación", "transiciones", "trans", "transform", "✨"],
  ["zoom-blur", "Zoom blur", "transiciones", "trans", "zblur", "🚀"],
  ["corazon-wipe", "Wipe de corazón", "transiciones", "trans", "heart", "💗"],
  ["zoom-punch", "Zoom punch-in", "camara", "cam", "punch", "🎬"],
  ["zoom-lento", "Zoom lento", "camara", "cam", "push", "🎥"],
  ["camara-mano", "Cámara en mano", "camara", "cam", "shake", "📳"],
  ["dutch", "Inclinación dutch", "camara", "cam", "tilt", "📐"],
  ["rebote-camara", "Rebote", "camara", "cam", "bounce", "⤴️"],
  ["ken-burns", "Ken Burns", "camara", "cam", "kenburns", "🖼️"],
  ["dolly-zoom", "Dolly zoom", "camara", "cam", "dolly", "😵"],
  ["espejo", "Espejo", "camara", "cam", "mirror", "🪞"],
  ["slow-motion", "Cámara lenta", "camara", "cam", "slowmo", "🐢"],
  ["rack-focus", "Rack focus", "camara", "cam", "focus", "🔎"],
  ["paneo", "Paneo lateral", "camara", "cam", "pan", "↔️"],
  ["zoom-out-reveal", "Zoom out reveal", "camara", "cam", "pullout", "🔭"],
  ["contador-precio", "Contador de precio", "producto", "overlay", "price", "💲"],
  ["etiqueta-precio", "Etiqueta de precio", "producto", "overlay", "pricetag", "🏷️"],
  ["descuento", "Badge de descuento", "producto", "overlay", "discount", "📣"],
  ["unboxing", "Unboxing", "producto", "overlay", "unbox", "📦"],
  ["antes-despues", "Antes / después", "producto", "overlay", "split", "↔️"],
  ["cta-boton", "Botón Comprar", "producto", "overlay", "cta", "🛒"],
  ["agregar-carrito", "Agregar al carrito", "producto", "overlay", "cart", "🛍️"],
  ["estrellas", "Rating 5 estrellas", "producto", "overlay", "stars", "⭐"],
  ["resena", "Tarjeta de reseña", "producto", "overlay", "review", "📝"],
  ["checklist", "Checklist de beneficios", "producto", "overlay", "checklist", "✅"],
  ["comparativa", "Nosotros vs. ellos", "producto", "overlay", "versus", "🆚"],
  ["cuenta-regresiva", "Cuenta regresiva", "producto", "overlay", "countdown", "⏳"],
  ["cupon", "Código de cupón", "producto", "overlay", "coupon", "🎟️"],
  ["envio-gratis", "Envío gratis", "producto", "overlay", "shipping", "🚚"],
  ["logo-sting", "Logo al cierre", "producto", "overlay", "logo", "🔆"],
  ["mockup-iphone", "Tu app en un iPhone", "redes", "overlay", "phone", "📱"],
  ["mockup-laptop", "Tu web en una laptop", "redes", "overlay", "laptop", "💻"],
  ["pantalla-verde", "Pantalla verde", "redes", "overlay", "green", "🟩"],
  ["notificacion", "Notificación push", "redes", "overlay", "notif", "🔔"],
  ["chat", "Burbujas de chat", "redes", "overlay", "chat", "💬"],
  ["respuesta-comentario", "Responder comentario", "redes", "overlay", "reply", "🗨️"],
  ["encuesta", "Sticker encuesta", "redes", "overlay", "poll", "📊"],
  ["likes", "Contador de likes", "redes", "overlay", "likes", "❤️"],
  ["en-vivo", "Badge REC / en vivo", "redes", "overlay", "rec", "🔴"],
  ["ubicacion", "Pin de ubicación", "redes", "overlay", "pin", "📍"],
  ["cursor-click", "Cursor que hace click", "redes", "overlay", "cursor", "🖱️"],
  ["barra-progreso", "Barra de progreso", "redes", "overlay", "progress", "▬"],
  ["seguir", "Botón Seguir", "redes", "overlay", "follow", "➕"],
  ["lower-third", "Nombre del creador", "redes", "overlay", "lower", "🪪"],
  ["busqueda", "Búsqueda que se escribe", "redes", "overlay", "search", "🔍"],
  ["codigo-qr", "Código QR", "redes", "overlay", "qr", "🔳"],
  ["flechas-ui", "Flechas a tu UI", "senalar", "overlay", "arrow", "➡️"],
  ["circulo-resaltar", "Círculo dibujado", "senalar", "overlay", "circle", "⭕"],
  ["lupa", "Lupa", "senalar", "overlay", "magnifier", "🔎"],
  ["spotlight", "Spotlight", "senalar", "overlay", "spotlight", "🔦"],
  ["subrayado", "Subrayado a mano", "senalar", "overlay", "underline", "〰️"],
  ["mano-senala", "Mano que señala", "senalar", "overlay", "hand", "👆"],
  ["pasos", "Pasos 1-2-3", "senalar", "overlay", "steps", "1️⃣"],
  ["signo-pregunta", "Signos ?!", "senalar", "overlay", "marks", "⁉️"],
  ["emoji-pop", "Emoji pop", "particulas", "particles", "emoji", "😮"],
  ["confeti", "Confeti", "particulas", "particles", "confetti", "🎉"],
  ["destellos", "Destellos", "particulas", "particles", "sparkle", "✨"],
  ["corazones", "Lluvia de corazones", "particulas", "particles", "hearts", "💕"],
  ["fuego", "Fuego", "particulas", "particles", "fire", "🔥"],
  ["nieve", "Nieve", "particulas", "particles", "snow", "❄️"],
  ["burbujas", "Burbujas", "particulas", "particles", "bubbles", "🫧"],
  ["monedas", "Lluvia de monedas", "particulas", "particles", "coins", "🪙"],
  ["fuegos-artificiales", "Fuegos artificiales", "particulas", "particles", "fireworks", "🎆"],
  ["humo", "Humo", "particulas", "particles", "smoke", "🌫️"],
  ["salpicaduras", "Salpicaduras", "particulas", "particles", "splash", "💧"],
  ["billetes", "Lluvia de billetes", "particulas", "particles", "money", "💸"],
  ["carrusel-3d", "Carrusel 3D circular", "3d", "overlay", "carousel", "🎠"],
  ["producto-360", "Producto 360°", "3d", "overlay", "spin360", "🔄"],
  ["cubo-3d", "Cubo 3D", "3d", "trans", "cube", "🎲"],
  ["flip-3d", "Volteo 3D", "3d", "cam", "flip", "🃏"],
  ["orbita", "Órbita 3D", "3d", "cam", "orbit", "🪐"],
  ["tunel", "Túnel 3D", "3d", "overlay", "tunnel", "🕳️"],
  ["parallax", "Parallax por capas", "3d", "cam", "parallax", "🏔️"],
  ["tarjetas-3d", "Tarjetas apiladas 3D", "3d", "overlay", "stack", "🗂️"],
  ["blanco-negro", "Blanco y negro", "filtros", "filter", "bw", "⚫"],
  ["sepia", "Sepia", "filtros", "filter", "sepia", "🟤"],
  ["vhs", "VHS retro", "filtros", "filter", "vhs", "📼"],
  ["vintage", "Vintage film", "filtros", "filter", "vintage", "🎞️"],
  ["duotono", "Duotono", "filtros", "filter", "duotone", "🎨"],
  ["cinemascope", "Barras de cine", "filtros", "filter", "letterbox", "🎬"],
  ["calido", "Cálido", "filtros", "filter", "warm", "🌇"],
  ["frio", "Frío", "filtros", "filter", "cool", "🧊"],
  ["glow-sonado", "Glow soñado", "filtros", "filter", "dream", "💫"],
  ["grano", "Grano de película", "filtros", "filter", "grain", "🌾"],
  ["vineta", "Viñeta", "filtros", "filter", "vignette", "⭕"],
  ["alto-contraste", "Alto contraste", "filtros", "filter", "contrast", "◐"],
  ["rgb-split", "RGB split", "filtros", "filter", "rgb", "🌈"],
  ["polaroid", "Marco polaroid", "filtros", "filter", "polaroid", "📸"],
  ["camara-8mm", "8 mm", "filtros", "filter", "8mm", "📽️"],
  ["deformacion-liquida", "Deformación líquida", "distorsion", "distort", "liquid", "💧"],
  ["ondas", "Ondas", "distorsion", "distort", "ripple", "〰️"],
  ["derretir", "Derretir", "distorsion", "distort", "melt", "🫠"],
  ["inflar", "Inflar", "distorsion", "distort", "bulge", "🎈"],
  ["estirar", "Estirar y aplastar", "distorsion", "distort", "squash", "🪀"],
  ["cristal-roto", "Cristal roto", "distorsion", "distort", "shatter", "🔨"],
  ["disolver", "Aparecer en partículas", "distorsion", "distort", "dissolve", "🌪️"],
  ["aparecer-pixelado", "Aparecer pixelado", "distorsion", "distort", "pixelin", "🧩"],
  ["remolino", "Remolino", "distorsion", "distort", "twirl", "🌀"],
  ["caleidoscopio", "Caleidoscopio", "distorsion", "distort", "kaleido", "🔯"],
  ["ojo-de-pez", "Ojo de pez", "distorsion", "distort", "fisheye", "🐟"],
  ["aparecer-pop", "Aparece con pop", "distorsion", "distort", "popin", "🫧"],
  ["materializar", "Materializar", "distorsion", "distort", "scanin", "📡"],
  ["teletransporte", "Teletransporte", "distorsion", "distort", "teleport", "🌌"],
];

export const CAT: Record<string, [string, string]> = {
  texto: ["Texto", C.butter],
  transiciones: ["Transiciones", C.coral],
  camara: ["Cámara", "#8ea2ff"],
  producto: ["Venta", C.mint],
  redes: ["Redes", C.butter],
  senalar: ["Señalar", C.coral],
  particulas: ["Partículas", C.mint],
  "3d": ["3D", "#8ea2ff"],
  filtros: ["Filtros", C.butter],
  distorsion: ["Distorsión", C.coral],
};

type P = { f: number; d: number; i: number; name: string };
const full: React.CSSProperties = { position: "absolute", inset: 0 };
const shotA = (i: number) => SHOTS[i % SHOTS.length];
const shotB = (i: number) => SHOTS[(i + 1) % SHOTS.length];
const Dim: React.FC<{ i: number; o?: number; style?: React.CSSProperties }> = ({ i, o = 0.35, style }) => (
  <div style={full}>
    <Shot name={shotA(i)} style={style} />
    <div style={{ ...full, background: `rgba(28,27,24,${o})` }} />
  </div>
);

// ------------------------------------------------------------------ text
const letters = (s: string, fn: (ch: string, k: number) => React.CSSProperties, extra?: React.CSSProperties) =>
  s.split("").map((ch, k) => (
    <span key={k} style={{ display: "inline-block", whiteSpace: "pre", ...fn(ch, k), ...extra }}>
      {ch}
    </span>
  ));

const fsFor = (s: string) => Math.min(190, Math.floor(1700 / Math.max(6, s.length)));

function TextFx({ v, f, d, name, i }: P & { v: string }) {
  const p = clamp01(f / d);
  const fs = fsFor(name);
  const base: React.CSSProperties = { fontFamily: FONT, fontWeight: 800, fontSize: fs, lineHeight: 1, letterSpacing: "-0.03em", textAlign: "center", padding: "0 50px" };
  const bgs = [C.butter, C.mint, C.coral, C.bg];
  let bg = bgs[i % bgs.length];
  let node: React.ReactNode = <div style={base}>{name}</div>;
  switch (v) {
    case "karaoke": {
      const ws = name.split(" ");
      const k = Math.floor(p * ws.length * 1.2);
      node = (
        <div style={{ ...base, color: "#fff", WebkitTextStroke: `${fs * 0.06}px ${C.ink}`, paintOrder: "stroke" }}>
          {ws.map((w, j) => (
            <span key={j} style={{ background: j === k ? C.butter : "transparent", color: j === k ? C.ink : "#fff", padding: "0 14px", borderRadius: 18, margin: "0 6px" }}>
              {w}
            </span>
          ))}
        </div>
      );
      bg = C.ink;
      break;
    }
    case "type":
      node = <div style={base}><Typed text={name} p={p * 1.4} size={fs} style={{ fontWeight: 800 }} /></div>;
      break;
    case "bounce":
      node = <div style={base}>{letters(name, (_, k) => ({ transform: `translateY(${(1 - pop(f, k * 1.2, 8)) * -220}px)` }))}</div>;
      break;
    case "wave":
      node = <div style={base}>{letters(name, (_, k) => ({ transform: `translateY(${Math.sin(f / 3 + k * 0.6) * 40}px)` }))}</div>;
      break;
    case "neon":
      bg = "#120f1a";
      node = (
        <div style={{ ...base, color: "#fff", textShadow: `0 0 10px #fff, 0 0 30px ${C.coral}, 0 0 60px ${C.coral}, 0 0 100px ${C.coral}`, opacity: f % 9 === 3 ? 0.6 : 1 }}>
          {name}
        </div>
      );
      break;
    case "outline":
      node = <div style={{ ...base, color: C.butter, WebkitTextStroke: `${fs * 0.08}px ${C.ink}`, paintOrder: "stroke" }}>{name}</div>;
      bg = C.blue;
      break;
    case "highlight":
      node = (
        <div style={{ ...base, position: "relative", display: "inline-block" }}>
          <span style={{ position: "absolute", left: 40, bottom: fs * 0.08, height: fs * 0.45, width: `calc(${ease(p * 1.6) * 100}% - 80px)`, background: C.butter, zIndex: 0 }} />
          <span style={{ position: "relative" }}>{name}</span>
        </div>
      );
      bg = C.card;
      break;
    case "box":
      node = (
        <div style={{ ...base, background: "#fff", padding: `${fs * 0.2}px ${fs * 0.4}px`, borderRadius: fs * 0.2, transform: `scale(${pop(f)})` }}>
          {name}
        </div>
      );
      return (
        <div style={full}>
          <Dim i={i} />
          <Center>{node}</Center>
        </div>
      );
    case "extrude": {
      const sh = Array.from({ length: 14 }, (_, k) => `${k + 1}px ${k + 1}px 0 ${C.coral}`).join(",");
      node = <div style={{ ...base, color: C.butter, textShadow: sh, transform: `rotateX(${20 - p * 20}deg) rotateY(${-20 + p * 40}deg)` }}>{name}</div>;
      bg = C.ink;
      break;
    }
    case "gradient":
      node = (
        <div
          style={{
            ...base,
            backgroundImage: `linear-gradient(90deg, ${C.coral}, ${C.butter}, ${C.blue}, ${C.mint}, ${C.coral})`,
            backgroundSize: "300% 100%",
            backgroundPosition: `${p * 200}% 0`,
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          {name}
        </div>
      );
      bg = C.ink;
      break;
    case "shake": {
      const a = Math.max(0, 1 - p * 2.5) * 40;
      node = <div style={{ ...base, color: C.coral, transform: `translate(${(rnd(f) - 0.5) * a}px, ${(rnd(f + 9) - 0.5) * a}px) scale(${1 + a / 300})` }}>{name}</div>;
      break;
    }
    case "glitch": {
      const off = f % 6 < 2 ? 18 : 4;
      node = (
        <div style={{ position: "relative" }}>
          <div style={{ ...base, color: "#00e5ff", position: "absolute", inset: 0, transform: `translateX(${-off}px)`, mixBlendMode: "screen" }}>{name}</div>
          <div style={{ ...base, color: "#ff2bd6", position: "absolute", inset: 0, transform: `translateX(${off}px)`, mixBlendMode: "screen" }}>{name}</div>
          <div style={{ ...base, color: "#fff", clipPath: `inset(${(rnd(f) * 60) | 0}% 0 ${(rnd(f + 3) * 30) | 0}% 0)` }}>{name}</div>
        </div>
      );
      bg = "#111";
      break;
    }
    case "stamp": {
      const s = pop(f, 0, 14);
      node = (
        <div
          style={{
            ...base,
            color: C.coral,
            border: `14px solid ${C.coral}`,
            borderRadius: 30,
            padding: "20px 40px",
            transform: `rotate(-12deg) scale(${3 - 2 * s})`,
            opacity: Math.min(1, s * 2),
          }}
        >
          {name.toUpperCase()}
        </div>
      );
      return (
        <div style={full}>
          <Dim i={i} o={0.15} />
          <Center>{node}</Center>
        </div>
      );
    }
    case "scramble": {
      const chars = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ#%&@";
      const solved = Math.floor(p * 1.5 * name.length);
      const txt = name
        .split("")
        .map((ch, k) => (k < solved || ch === " " ? ch : chars[Math.floor(rnd(f * 31 + k) * chars.length)]))
        .join("");
      node = <div style={{ ...base, fontFamily: "ui-monospace, Consolas, monospace", fontSize: fs * 0.85 }}>{txt}</div>;
      break;
    }
    case "pop":
      node = <div style={{ ...base, fontSize: fs * 1.25, transform: `scale(${pop(f, 0, 7) * 1.1})`, color: C.ink }}>{name.toUpperCase()}</div>;
      bg = C.coral;
      break;
    case "blurin":
      node = <div style={{ ...base, filter: `blur(${(1 - ease(p * 1.8)) * 40}px)`, opacity: ease(p * 2) }}>{name}</div>;
      break;
    case "split": {
      const g = Math.sin(Math.PI * clamp01(p * 1.3)) * 90;
      node = (
        <div style={{ position: "relative" }}>
          <div style={{ ...base, clipPath: "inset(0 0 50% 0)", transform: `translateY(${-g}px)` }}>{name}</div>
          <div style={{ ...base, clipPath: "inset(50% 0 0 0)", transform: `translateY(${g}px)`, position: "absolute", inset: 0 }}>{name}</div>
        </div>
      );
      break;
    }
    case "fire":
      node = (
        <div
          style={{
            ...base,
            backgroundImage: "linear-gradient(0deg, #ff2b00, #ff8a00 50%, #ffe14d)",
            WebkitBackgroundClip: "text",
            color: "transparent",
            filter: `drop-shadow(0 0 ${20 + 10 * Math.sin(f)}px #ff5a00)`,
            transform: `skewX(${Math.sin(f / 2) * 3}deg)`,
          }}
        >
          {name}
        </div>
      );
      bg = "#1a0d06";
      break;
    case "hookbar":
      return (
        <div style={full}>
          <Dim i={i} o={0.1} />
          <div style={{ position: "absolute", top: 210, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `translateY(${(1 - pop(f)) * -400}px)` }}>
            <Sticker text={name} bg={C.ink} fg="#fff" size={84} rot={-2} />
          </div>
        </div>
      );
    case "emoji": {
      const em = ["😂", "🔥", "😍", "🤯"];
      node = (
        <div style={base}>
          {name.split(" ").map((w, j) => (
            <span key={j}>
              {w}{" "}
              <Emoji e={em[j % 4]} size={fs * 0.9} style={{ display: "inline-block", transform: `scale(${pop(f, 4 + j * 4)})` }} />{" "}
            </span>
          ))}
        </div>
      );
      break;
    }
  }
  return (
    <Paper color={bg}>
      <Center style={{ color: bg === C.ink || bg === "#111" || bg === "#120f1a" || bg === "#1a0d06" ? "#fff" : C.ink, perspective: 1200 }}>{node}</Center>
    </Paper>
  );
}

// ------------------------------------------------------------ transitions
const heartPath = (s: number, cx: number, cy: number) => {
  const k = s / 100;
  const pt = (x: number, y: number) => `${cx + (x - 50) * k},${cy + (y - 50) * k}`;
  return `path('M ${pt(50, 90)} C ${pt(10, 60)} ${pt(0, 30)} ${pt(25, 15)} C ${pt(40, 5)} ${pt(50, 20)} ${pt(50, 28)} C ${pt(50, 20)} ${pt(60, 5)} ${pt(75, 15)} C ${pt(100, 30)} ${pt(90, 60)} ${pt(50, 90)} Z')`;
};

export function TransFx({ v, f, d, i }: P & { v: string }) {
  const p = easeIO(f / d);
  const A = <Shot name={shotA(i)} />;
  const B = <Shot name={shotB(i)} />;
  const lay = (node: React.ReactNode, style: React.CSSProperties = {}) => <div style={{ ...full, overflow: "hidden", ...style }}>{node}</div>;
  const swap = p < 0.5 ? A : B;
  switch (v) {
    case "whip":
      return (
        <Paper>
          {lay(A, { transform: `translateX(${-p * 1100}px)`, filter: `blur(${Math.sin(Math.PI * p) * 30}px)` })}
          {lay(B, { transform: `translateX(${(1 - p) * 1100}px)`, filter: `blur(${Math.sin(Math.PI * p) * 30}px)` })}
        </Paper>
      );
    case "glitch":
      return (
        <Paper>
          {lay(swap)}
          {Math.abs(p - 0.5) < 0.2
            ? Array.from({ length: 6 }, (_, k) => (
                <div key={k} style={{ ...full, clipPath: `inset(${k * 16.6}% 0 ${100 - (k + 1) * 16.6}% 0)`, transform: `translateX(${(rnd(f * 7 + k) - 0.5) * 200}px)`, filter: k % 2 ? "hue-rotate(90deg)" : "invert(1)" }}>
                  {k % 2 ? A : B}
                </div>
              ))
            : null}
        </Paper>
      );
    case "flash":
      return (
        <Paper>
          {lay(swap)}
          <div style={{ ...full, background: "#fff", opacity: Math.max(0, 1 - Math.abs(p - 0.5) * 5) }} />
        </Paper>
      );
    case "ink":
    case "drop":
    case "circle": {
      const cy = v === "drop" ? interpolate2(p, 0.3, -100, 960) : 960;
      const r = v === "drop" ? (p < 0.3 ? 40 : (p - 0.3) / 0.7 * 1500) : p * 1500;
      const shape =
        v === "ink"
          ? `polygon(${Array.from({ length: 24 }, (_, k) => {
              const a = (k / 24) * Math.PI * 2;
              const rr = r * (0.75 + rnd(k + 5) * 0.5);
              return `${540 + Math.cos(a) * rr}px ${960 + Math.sin(a) * rr}px`;
            }).join(",")})`
          : `circle(${r}px at 540px ${cy}px)`;
      return (
        <Paper>
          {lay(A)}
          <div style={{ ...full, clipPath: shape, background: v === "ink" ? C.ink : undefined }}>{v === "ink" ? (p > 0.6 ? B : null) : B}</div>
          {v === "ink" && p > 0.6 ? <div style={{ ...full, clipPath: shape }}>{B}</div> : null}
        </Paper>
      );
    }
    case "slide":
      return (
        <Paper>
          {lay(A, { transform: `translateX(${-p * 100}%)` })}
          {lay(B, { transform: `translateX(${(1 - p) * 100}%)` })}
        </Paper>
      );
    case "zoomthru":
      return (
        <Paper>
          {lay(B, { transform: `scale(${0.4 + 0.6 * p})`, opacity: p })}
          {lay(A, { transform: `scale(${1 + p * 4})`, opacity: 1 - p })}
        </Paper>
      );
    case "spin":
      return <Paper>{lay(swap, { transform: `rotate(${p * 360}deg) scale(${1 - Math.sin(Math.PI * p) * 0.5})` })}</Paper>;
    case "pixel": {
      const k = Math.max(1, Math.round(Math.sin(Math.PI * p) * 40));
      return <Paper>{lay(<Pixelated name={p < 0.5 ? shotA(i) : shotB(i)} k={k} />)}</Paper>;
    }
    case "blur":
      return (
        <Paper>
          {lay(A, { opacity: 1 - p, filter: `blur(${p * 30}px)` })}
          {lay(B, { opacity: p, filter: `blur(${(1 - p) * 30}px)` })}
        </Paper>
      );
    case "blinds":
      return (
        <Paper>
          {lay(A)}
          {Array.from({ length: 8 }, (_, k) => (
            <div key={k} style={{ ...full, clipPath: `inset(${k * 12.5}% 0 ${100 - k * 12.5 - 12.5 * clamp01(p * 1.4 - k * 0.05)}% 0)` }}>{B}</div>
          ))}
        </Paper>
      );
    case "leak":
      return (
        <Paper>
          {lay(A, { opacity: 1 - p })}
          {lay(B, { opacity: p })}
          <div
            style={{
              ...full,
              background: `radial-gradient(circle at ${p * 120 - 10}% 40%, rgba(255,180,80,.95), rgba(255,79,46,.5) 30%, transparent 60%)`,
              mixBlendMode: "screen",
              opacity: Math.sin(Math.PI * p),
            }}
          />
        </Paper>
      );
    case "page":
      return (
        <Paper>
          {lay(B)}
          <div style={{ ...full, perspective: 2000 }}>
            <div style={{ ...full, transformOrigin: "left center", transform: `rotateY(${-p * 110}deg)`, boxShadow: "0 0 80px rgba(0,0,0,.4)", overflow: "hidden" }}>{A}</div>
          </div>
        </Paper>
      );
    case "ramp": {
      const y = p < 0.5 ? -Math.pow(p * 2, 3) * 1920 : (1 - Math.pow((1 - p) * 2, 3)) * 1920 - 1920;
      return (
        <Paper>
          {lay(swap, { transform: `translateY(${p < 0.5 ? y : y + 1920}px)`, filter: `blur(${Math.sin(Math.PI * p) * 24}px)` })}
        </Paper>
      );
    }
    case "beat": {
      const k = Math.floor(f / 4);
      const pulse = 1 + 0.12 * (1 - (f % 4) / 4);
      return <Paper>{lay(<Shot name={SHOTS[(i + k) % 4]} />, { transform: `scale(${pulse})` })}</Paper>;
    }
    case "mask": {
      const s = p * 2600;
      const star = Array.from({ length: 10 }, (_, k) => {
        const a = (k / 10) * Math.PI * 2 - Math.PI / 2;
        const rr = k % 2 ? s * 0.45 : s;
        return `${540 + Math.cos(a) * rr}px ${960 + Math.sin(a) * rr}px`;
      }).join(",");
      return (
        <Paper>
          {lay(A)}
          <div style={{ ...full, clipPath: `polygon(${star})`, transform: `rotate(${p * 40}deg)` }}>{B}</div>
        </Paper>
      );
    }
    case "stripes": {
      const cols = [C.coral, C.butter, C.blue, C.mint];
      return (
        <Paper>
          {lay(swap)}
          {cols.map((c, k) => {
            const t = clamp01(p * 1.6 - k * 0.12);
            const x = -2400 + t * 4800;
            return <div key={k} style={{ position: "absolute", top: -600, left: x + k * 260, width: 260, height: 3200, background: c, transform: "rotate(25deg)" }} />;
          })}
        </Paper>
      );
    }
    case "burn":
      return (
        <Paper>
          {lay(swap)}
          <div
            style={{
              ...full,
              background: `radial-gradient(circle at 30% 60%, #fff 0, #ffd27a 12%, #ff5a1f 30%, transparent 55%), radial-gradient(circle at 75% 30%, #fff3 0, #ff8a3d 20%, transparent 50%)`,
              mixBlendMode: "screen",
              opacity: Math.sin(Math.PI * p) * 1.2,
              transform: `scale(${1 + p})`,
            }}
          />
        </Paper>
      );
    case "transform":
      return (
        <Paper>
          {lay(swap, { transform: `scale(${1 - Math.sin(Math.PI * p) * 0.3}, ${1 + Math.sin(Math.PI * p) * 0.2})` })}
          <Sparkles f={f} n={14} seed={i} />
        </Paper>
      );
    case "zblur":
      return (
        <Paper>
          {[0, 1, 2, 3, 4].map((k) => lay(swap, { transform: `scale(${1 + k * 0.06 * Math.sin(Math.PI * p)})`, opacity: k === 0 ? 1 : 0.25 }))}
        </Paper>
      );
    case "heart":
      return (
        <Paper>
          {lay(A)}
          <div style={{ ...full, clipPath: heartPath(p * 3200, 540, 1060) }}>{B}</div>
        </Paper>
      );
    case "cube":
      return (
        <Paper color={C.ink}>
          <div style={{ ...full, perspective: 2400 }}>
            <div style={{ ...full, transformStyle: "preserve-3d", transform: `translateZ(-540px) rotateY(${-p * 90}deg)` }}>
              <div style={{ ...full, transform: "translateZ(540px)", overflow: "hidden", backfaceVisibility: "hidden" }}>{A}</div>
              <div style={{ ...full, transform: "rotateY(90deg) translateZ(540px)", overflow: "hidden", backfaceVisibility: "hidden" }}>{B}</div>
            </div>
          </div>
        </Paper>
      );
  }
  return <Paper>{lay(swap)}</Paper>;
}

const interpolate2 = (p: number, cut: number, a: number, b: number) => (p < cut ? a + (b - a) * (p / cut) : b);

export const Pixelated: React.FC<{ name: string; k: number }> = ({ name, k }) => (
  <div style={{ ...full, overflow: "hidden" }}>
    <div style={{ width: 1080 / k, height: 1920 / k, transform: `scale(${k})`, transformOrigin: "0 0", imageRendering: "pixelated" }}>
      <Shot name={name} style={{ imageRendering: "pixelated" }} />
    </div>
  </div>
);

// ----------------------------------------------------------------- camera
function CamFx({ v, f, d, i }: P & { v: string }) {
  const p = clamp01(f / d);
  const s = (st: React.CSSProperties) => (
    <div style={{ ...full, overflow: "hidden" }}>
      <div style={{ ...full, ...st }}>
        <Shot name={shotA(i)} />
      </div>
    </div>
  );
  switch (v) {
    case "punch":
      return <Paper>{s({ transform: `scale(${1 + 0.3 * pop(f, 0, 9)})` })}</Paper>;
    case "push":
      return <Paper>{s({ transform: `scale(${1 + 0.18 * p})` })}</Paper>;
    case "shake":
      return (
        <Paper>
          {s({ transform: `scale(1.12) translate(${Math.sin(f / 2.3) * 18 + Math.sin(f / 5.1) * 10}px, ${Math.cos(f / 2.9) * 14}px) rotate(${Math.sin(f / 4) * 1.6}deg)` })}
        </Paper>
      );
    case "tilt":
      return <Paper>{s({ transform: `scale(1.3) rotate(${-9 * ease(p * 2)}deg)` })}</Paper>;
    case "bounce":
      return <Paper>{s({ transform: `scale(${1.05 + 0.06 * Math.abs(Math.sin(f / 4))}) translateY(${-Math.abs(Math.sin(f / 4)) * 30}px)` })}</Paper>;
    case "kenburns":
      return <Paper>{s({ transform: `scale(${1.1 + 0.2 * p}) translate(${-40 * p}px, ${-60 * p}px)` })}</Paper>;
    case "dolly":
      return (
        <Paper>
          {s({ transform: `scale(${1 + 0.6 * p})`, filter: "blur(3px)" })}
          <Center>
            <div style={{ width: 640, height: 1000, borderRadius: 40, overflow: "hidden", transform: `scale(${1.2 - 0.4 * p})`, boxShadow: "0 40px 90px rgba(0,0,0,.4)" }}>
              <Shot name={shotA(i)} />
            </div>
          </Center>
        </Paper>
      );
    case "mirror":
      return (
        <Paper>
          <div style={{ ...full, clipPath: "inset(0 50% 0 0)" }}>
            <Shot name={shotA(i)} />
          </div>
          <div style={{ ...full, clipPath: "inset(0 50% 0 0)", transform: "scaleX(-1)" }}>
            <Shot name={shotA(i)} />
          </div>
        </Paper>
      );
    case "slowmo":
      return (
        <Paper>
          {s({ transform: `scale(${1 + 0.05 * p})` })}
          <div style={{ position: "absolute", top: 220, right: 60 }}>
            <Sticker text="0.25x" bg={C.ink} fg="#fff" size={60} rot={4} />
          </div>
        </Paper>
      );
    case "focus":
      return (
        <Paper>
          {s({ filter: `blur(${p * 14}px)` })}
          <div style={{ ...full, clipPath: `inset(${p * 55}% 0 ${45 - p * 45}% 0)`, filter: `blur(${(1 - p) * 14}px)` }}>
            <Shot name={shotA(i)} />
          </div>
        </Paper>
      );
    case "pan":
      return (
        <Paper>
          <div style={{ position: "absolute", top: 0, height: 1920, width: 3072, left: -p * 1990 }}>
            <Shot name={SHOTS[2 + (i % 2)]} pos="center" />
          </div>
        </Paper>
      );
    case "pullout":
      return <Paper>{s({ transform: `scale(${2.4 - 1.4 * ease(p)})`, transformOrigin: "50% 30%" })}</Paper>;
    case "flip":
      return (
        <Paper color={C.ink}>
          <div style={{ ...full, perspective: 2200 }}>
            <div style={{ ...full, transform: `rotateY(${p * 180}deg)`, transformStyle: "preserve-3d" }}>
              <div style={{ ...full, backfaceVisibility: "hidden", overflow: "hidden" }}>
                <Shot name={shotA(i)} />
              </div>
              <div style={{ ...full, backfaceVisibility: "hidden", transform: "rotateY(180deg)", overflow: "hidden" }}>
                <Shot name={shotB(i)} />
              </div>
            </div>
          </div>
        </Paper>
      );
    case "orbit":
      return (
        <Paper color={C.ink}>
          <Center style={{ perspective: 1800 }}>
            <div style={{ width: 760, height: 1350, borderRadius: 40, overflow: "hidden", transform: `rotateY(${Math.sin(p * Math.PI * 2) * 35}deg) rotateX(${Math.cos(p * Math.PI * 2) * 10}deg)` }}>
              <Shot name={shotA(i)} />
            </div>
          </Center>
        </Paper>
      );
    case "parallax":
      return (
        <Paper>
          <div style={{ ...full, transform: `scale(1.2) translateX(${(p - 0.5) * 80}px)`, filter: "blur(6px)" }}>
            <Shot name={SHOTS[2 + (i % 2)]} />
          </div>
          <Center>
            <div style={{ transform: `translateX(${(0.5 - p) * 380}px)` }}>
              <Phone w={560}>
                <Shot name={SHOTS[i % 2]} />
              </Phone>
            </div>
          </Center>
        </Paper>
      );
  }
  return <Paper>{s({})}</Paper>;
}

// ---------------------------------------------------------------- overlay
const Card: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: C.card, border: `6px solid ${C.ink}`, borderRadius: 48, boxShadow: `0 14px 0 ${C.ink}`, padding: 50, fontFamily: FONT, color: C.ink, ...style }}>{children}</div>
);

function OverlayFx({ v, f, d, i }: P & { v: string }) {
  const p = clamp01(f / d);
  const k = pop(f);
  const wrap = (node: React.ReactNode, o = 0.35) => (
    <Paper>
      <Dim i={i} o={o} />
      <Center>{node}</Center>
    </Paper>
  );
  switch (v) {
    case "price":
      return wrap(
        <Card style={{ transform: `scale(${k})`, textAlign: "center" }}>
          <div style={{ fontSize: 240, fontWeight: 800, letterSpacing: "-0.05em" }}>${Math.round(ease(p * 1.5) * 100)}</div>
          <div style={{ fontSize: 56, color: C.mute }}>cada 30 segundos</div>
        </Card>,
      );
    case "pricetag":
      return wrap(
        <div style={{ transformOrigin: "50% -200px", transform: `rotate(${Math.sin(f / 4) * 14 * (1 - p)}deg)` }}>
          <div style={{ width: 4, height: 200, background: C.ink, margin: "0 auto" }} />
          <div style={{ background: C.butter, border: `6px solid ${C.ink}`, borderRadius: "30px 30px 30px 30px", padding: "40px 70px", fontFamily: FONT, fontWeight: 800, fontSize: 150 }}>$100</div>
        </div>,
      );
    case "discount":
      return wrap(
        <div style={{ width: 520, height: 520, borderRadius: "50%", background: C.coral, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 190, transform: `scale(${k * (1 + 0.06 * Math.sin(f / 2))}) rotate(-10deg)`, border: `8px solid ${C.ink}` }}>
          -30%
        </div>,
      );
    case "unbox": {
      const lid = ease(p * 2);
      return wrap(
        <div style={{ position: "relative", width: 600, height: 700 }}>
          <div style={{ position: "absolute", left: 140, top: 60 + (1 - ease(p * 2 - 0.5)) * 300, transform: `scale(${ease(p * 2 - 0.5)})` }}>
            <Logo size={320} />
          </div>
          <div style={{ position: "absolute", bottom: 0, left: 0, width: 600, height: 380, background: "#c8955c", border: `6px solid ${C.ink}`, borderRadius: 20 }} />
          <div style={{ position: "absolute", bottom: 380, left: 0, width: 600, height: 70, background: "#b37f48", border: `6px solid ${C.ink}`, borderRadius: 14, transformOrigin: "0 100%", transform: `rotate(${-lid * 120}deg)` }} />
        </div>,
        0.2,
      );
    }
    case "split": {
      const x = 540 + Math.sin(p * Math.PI * 2) * 300;
      return (
        <Paper>
          <div style={{ ...full, filter: "grayscale(1) contrast(.8)" }}>
            <Shot name={shotA(i)} />
          </div>
          <div style={{ ...full, clipPath: `inset(0 0 0 ${x}px)` }}>
            <Shot name={shotA(i)} />
          </div>
          <div style={{ position: "absolute", top: 0, bottom: 0, left: x - 6, width: 12, background: "#fff" }} />
          <div style={{ position: "absolute", top: 1180, left: 60 }}><Sticker text="antes" bg="#fff" size={54} /></div>
          <div style={{ position: "absolute", top: 1180, right: 60 }}><Sticker text="después" bg={C.butter} size={54} rot={3} /></div>
        </Paper>
      );
    }
    case "cta":
      return wrap(
        <div style={{ position: "relative" }}>
          <Sticker text="Comprar ahora" bg={C.coral} fg="#fff" size={110} rot={0} style={{ transform: `scale(${1 + 0.06 * Math.sin(f / 3)})` }} />
          <Emoji e="👆" size={180} style={{ position: "absolute", right: -40, top: 90 + Math.abs(Math.sin(f / 5)) * 40 }} />
        </div>,
      );
    case "cart": {
      const t = ease(p * 1.4);
      return wrap(
        <div style={{ position: "relative", width: 900, height: 900 }}>
          <div style={{ position: "absolute", left: 80 + t * 480, top: 100 + Math.sin(t * Math.PI) * -200 + t * 420, transform: `scale(${1 - t * 0.6})` }}>
            <Logo size={260} />
          </div>
          <Emoji e="🛒" size={300} style={{ position: "absolute", right: 40, bottom: 40 }} />
        </div>,
      );
    }
    case "stars":
      return wrap(
        <Card style={{ display: "flex", gap: 10 }}>
          {[0, 1, 2, 3, 4].map((s) => (
            <span key={s} style={{ fontSize: 150, color: p * 6 > s ? "#ffb800" : "#ddd", transform: `scale(${pop(f, s * 3)})`, display: "inline-block" }}>
              ★
            </span>
          ))}
        </Card>,
      );
    case "review":
      return wrap(
        <Card style={{ width: 900, transform: `translateY(${(1 - k) * 400}px)` }}>
          <div style={{ fontSize: 60, color: "#ffb800" }}>★★★★★</div>
          <div style={{ fontSize: 64, fontWeight: 800, margin: "20px 0", lineHeight: 1.1 }}>“Lo publicamos y vendimos el triple esa semana.”</div>
          <div style={{ fontSize: 44, color: C.mute }}>— Marca DTC</div>
        </Card>,
      );
    case "checklist":
      return wrap(
        <Card style={{ width: 900 }}>
          {["Sin buscar creadores", "Sin negociar", "Efectos incluidos", "Listo para publicar"].map((t, j) => (
            <div key={j} style={{ fontSize: 66, fontWeight: 800, margin: "22px 0", opacity: p * 5 > j ? 1 : 0.15, display: "flex", gap: 30, alignItems: "center" }}>
              <span style={{ width: 80, height: 80, borderRadius: 20, background: C.mint, border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 60 }}>
                {p * 5 > j ? "✓" : ""}
              </span>
              {t}
            </div>
          ))}
        </Card>,
      );
    case "versus":
      return wrap(
        <div style={{ display: "flex", gap: 30 }}>
          <Card style={{ width: 460, transform: `translateX(${(1 - k) * -600}px)` }}>
            <div style={{ fontSize: 60, fontWeight: 800 }}>Ellos</div>
            <div style={{ fontSize: 46, color: C.mute, marginTop: 20 }}>✗ semanas<br />✗ contratos<br />✗ caro</div>
          </Card>
          <Card style={{ width: 460, background: C.butter, transform: `translateX(${(1 - k) * 600}px)` }}>
            <div style={{ fontSize: 60, fontWeight: 800 }}>Nosotros</div>
            <div style={{ fontSize: 46, marginTop: 20 }}>✓ días<br />✓ sin contrato<br />✓ $100</div>
          </Card>
        </div>,
      );
    case "countdown": {
      const n = 3 - Math.min(2, Math.floor(p * 3));
      const lp = (p * 3) % 1;
      return wrap(<div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 600, color: "#fff", transform: `scale(${1.6 - lp * 0.6})`, opacity: 1 - lp * 0.5 }}>{n}</div>, 0.6);
    }
    case "coupon":
      return wrap(
        <div style={{ position: "relative", transform: `rotate(${-6 + p * 6}deg)` }}>
          <div style={{ background: C.mint, border: `6px dashed ${C.ink}`, borderRadius: 30, padding: "60px 90px", fontFamily: FONT, fontWeight: 800, fontSize: 120, letterSpacing: "0.06em" }}>INFLU10</div>
          <div style={{ position: "absolute", inset: 0, background: C.butter, borderRadius: 30, border: `6px solid ${C.ink}`, transformOrigin: "100% 0", transform: `rotate(${ease(p * 1.5) * -40}deg) translateX(${ease(p * 1.5) * 300}px)`, opacity: 1 - ease(p * 1.5) }} />
        </div>,
      );
    case "shipping":
      return wrap(
        <div style={{ textAlign: "center" }}>
          <Emoji e="🚚" size={300} style={{ display: "inline-block", transform: `translateX(${(p - 0.5) * 900}px) scaleX(-1)` }} />
          <div><Sticker text="Envío gratis" bg={C.mint} size={90} /></div>
        </div>,
      );
    case "logo":
      return (
        <Paper color={C.bg}>
          <Center>
            <div style={{ transform: `scale(${k}) rotate(${(1 - k) * -30}deg)` }}>
              <Logo size={380} />
            </div>
            <div style={{ marginTop: 50, opacity: ease(p * 3 - 0.6) }}>
              <Wordmark size={120} />
            </div>
          </Center>
        </Paper>
      );
    case "phone":
      return (
        <Paper color={C.blue}>
          <Center>
            <div style={{ transform: `translateY(${(1 - k) * 900}px) rotate(${(1 - k) * 10}deg)` }}>
              <Phone w={720}>
                <div style={{ ...full, top: -p * 500, bottom: "auto", height: 2400 }}>
                  <Shot name={SHOTS[i % 2]} />
                </div>
              </Phone>
            </div>
          </Center>
        </Paper>
      );
    case "laptop":
      return (
        <Paper color={C.mint}>
          <Center>
            <div style={{ transform: `scale(${0.7 + 0.3 * k})` }}>
              <Laptop w={1000}>
                <Shot name={SHOTS[2 + (i % 2)]} />
              </Laptop>
            </div>
          </Center>
        </Paper>
      );
    case "green":
      return (
        <Paper>
          <Shot name={SHOTS[2 + (i % 2)]} pos="left top" />
          <div style={{ position: "absolute", bottom: 0, left: 220, transform: `translateY(${(1 - k) * 600}px)` }}>
            <Creator w={640} />
          </div>
        </Paper>
      );
    case "notif":
      return wrap(
        <div style={{ position: "absolute", top: 160, left: 50, right: 50, transform: `translateY(${(1 - k) * -500}px)` }}>
          <div style={{ background: "rgba(255,255,255,.95)", borderRadius: 50, padding: 40, display: "flex", gap: 34, alignItems: "center", fontFamily: FONT, boxShadow: "0 30px 60px rgba(0,0,0,.25)" }}>
            <Logo size={130} />
            <div>
              <div style={{ fontSize: 46, fontWeight: 800 }}>influenciamos</div>
              <div style={{ fontSize: 44, color: C.ink2 }}>Tu video está listo 🎬</div>
            </div>
          </div>
        </div>,
        0.1,
      );
    case "chat":
      return wrap(
        <div style={{ width: 920, fontFamily: FONT, fontSize: 54, fontWeight: 700 }}>
          {[
            ["¿Hacen videos para mi tienda?", false],
            ["Sí, pídelo en 2 minutos 🙌", true],
            ["¿Y si quiero cambios?", false],
            ["Los ajustamos 👌", true],
          ].map(([t, me], j) => (
            <div key={j} style={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start", margin: "18px 0", opacity: p * 5 > j ? 1 : 0, transform: `scale(${pop(f, j * (d / 5))})` }}>
              <div style={{ background: me ? C.blue : "#fff", color: me ? "#fff" : C.ink, padding: "26px 36px", borderRadius: 40, maxWidth: 700 }}>{t as string}</div>
            </div>
          ))}
        </div>,
      );
    case "reply":
      return wrap(
        <div style={{ position: "absolute", top: 380, left: 60, transform: `scale(${k})`, transformOrigin: "0 0" }}>
          <div style={{ background: "#fff", borderRadius: 30, padding: "30px 40px", fontFamily: FONT, maxWidth: 820 }}>
            <div style={{ fontSize: 38, color: C.mute }}>Responder a @cliente</div>
            <div style={{ fontSize: 56, fontWeight: 800 }}>¿Cuánto cuesta un video así? 👀</div>
          </div>
        </div>,
        0.15,
      );
    case "poll": {
      const a = ease(p * 1.5) * 87;
      return wrap(
        <Card style={{ width: 860 }}>
          <div style={{ fontSize: 62, fontWeight: 800, marginBottom: 30 }}>¿Te frenó el scroll?</div>
          {[["Sí 🔥", a], ["No", 100 - a]].map(([t, w], j) => (
            <div key={j} style={{ position: "relative", height: 110, borderRadius: 30, background: "#eee", margin: "18px 0", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, width: `${w}%`, background: j ? "#ccc" : C.butter }} />
              <div style={{ position: "relative", fontSize: 52, fontWeight: 800, padding: "22px 34px" }}>{t as string} · {Math.round(w as number)}%</div>
            </div>
          ))}
        </Card>,
      );
    }
    case "likes":
      return (
        <Paper>
          <Dim i={i} o={0.15} />
          <Particles f={f} n={18} seed={i} kind="hearts" />
          <div style={{ position: "absolute", right: 60, bottom: 520, textAlign: "center", color: "#fff", fontFamily: FONT, fontWeight: 800 }}>
            <Emoji e="❤️" size={140} />
            <div style={{ fontSize: 70 }}>{(ease(p) * 98.4).toFixed(1)}K</div>
          </div>
        </Paper>
      );
    case "rec":
      return (
        <Paper>
          <Shot name={shotA(i)} />
          <div style={{ ...full, border: "6px solid rgba(255,255,255,.8)", margin: 50, borderRadius: 30 }} />
          <div style={{ position: "absolute", top: 120, left: 110, display: "flex", alignItems: "center", gap: 20, fontFamily: FONT, fontWeight: 800, fontSize: 60, color: "#fff" }}>
            <span style={{ width: 50, height: 50, borderRadius: "50%", background: "#ff2b2b", opacity: f % 20 < 12 ? 1 : 0.2 }} />
            REC · EN VIVO
          </div>
        </Paper>
      );
    case "pin":
      return wrap(
        <div style={{ textAlign: "center", transform: `translateY(${(1 - pop(f, 0, 8)) * -900}px)` }}>
          <Emoji e="📍" size={260} />
          <div><Sticker text="influenciamos.com" bg="#fff" size={64} /></div>
        </div>,
      );
    case "cursor": {
      const x = 200 + ease(p * 1.5) * 500;
      const y = 600 + ease(p * 1.5) * 650;
      return (
        <Paper>
          <Shot name={SHOTS[i % 2]} />
          <Cursor x={x} y={y} click={clamp01((p - 0.7) * 4)} />
        </Paper>
      );
    }
    case "progress":
      return (
        <Paper>
          <Shot name={shotA(i)} />
          <div style={{ position: "absolute", top: 70, left: 50, right: 50, height: 22, borderRadius: 99, background: "rgba(255,255,255,.4)" }}>
            <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 99, background: C.coral }} />
          </div>
        </Paper>
      );
    case "follow":
      return wrap(
        <Sticker
          text={p > 0.55 ? "✓ Siguiendo" : "+ Seguir"}
          bg={p > 0.55 ? "#fff" : C.coral}
          fg={p > 0.55 ? C.ink : "#fff"}
          size={110}
          rot={0}
          style={{ transform: `scale(${p > 0.5 && p < 0.6 ? 0.9 : 1})` }}
        />,
      );
    case "lower":
      return (
        <Paper>
          <Shot name={shotA(i)} />
          <div style={{ position: "absolute", left: 50, bottom: 600, transform: `translateX(${(1 - k) * -900}px)`, fontFamily: FONT }}>
            <div style={{ background: C.ink, color: "#fff", fontSize: 70, fontWeight: 800, padding: "20px 40px", borderRadius: "24px 24px 24px 0" }}>influenciamos</div>
            <div style={{ background: C.butter, color: C.ink, fontSize: 46, fontWeight: 700, padding: "14px 40px", display: "inline-block", borderRadius: "0 0 20px 20px" }}>Videos UGC para tu marca</div>
          </div>
        </Paper>
      );
    case "search":
      return wrap(
        <div style={{ width: 920, background: "#fff", borderRadius: 99, padding: "40px 50px", display: "flex", gap: 26, alignItems: "center", boxShadow: "0 30px 60px rgba(0,0,0,.25)" }}>
          <Emoji e="🔍" size={70} />
          <Typed text="influenciamos.com" p={p * 1.3} size={64} />
        </div>,
      );
    case "qr":
      return wrap(
        <Card style={{ textAlign: "center", transform: `scale(${k})` }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(21, 26px)", gap: 0 }}>
            {Array.from({ length: 441 }, (_, q) => {
              const x = q % 21;
              const y = Math.floor(q / 21);
              const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
              const ring = finder && (x % 14 === 0 || x % 14 === 6 || y % 14 === 0 || y % 14 === 6 || (x % 14 > 1 && x % 14 < 5 && y % 14 > 1 && y % 14 < 5));
              const on = finder ? ring : rnd(q + 3) > 0.5;
              return <div key={q} style={{ width: 26, height: 26, background: on ? C.ink : "transparent" }} />;
            })}
          </div>
          <div style={{ fontSize: 48, fontWeight: 800, marginTop: 24 }}>influenciamos.com</div>
        </Card>,
        0.4,
      );
    case "arrow":
      return (
        <Paper>
          <Shot name={SHOTS[i % 2]} />
          <svg style={full} viewBox="0 0 1080 1920">
            <path d="M 150 300 C 300 700, 500 900, 640 1080" stroke={C.coral} strokeWidth="22" fill="none" strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - ease(p * 1.5))} />
            {p > 0.6 ? <path d="M 600 1000 L 650 1090 L 540 1080" stroke={C.coral} strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
          </svg>
        </Paper>
      );
    case "circle":
      return (
        <Paper>
          <Shot name={SHOTS[i % 2]} />
          <svg style={full} viewBox="0 0 1080 1920">
            <ellipse cx="540" cy="1150" rx="420" ry="170" stroke={C.coral} strokeWidth="16" fill="none" strokeDasharray="2000" strokeDashoffset={2000 * (1 - ease(p * 1.5))} transform="rotate(-4 540 1150)" />
          </svg>
        </Paper>
      );
    case "magnifier":
      return (
        <Paper>
          <Shot name={shotA(i)} />
          <div style={{ position: "absolute", left: 140 + p * 300, top: 700, width: 520, height: 520, borderRadius: "50%", overflow: "hidden", border: `14px solid ${C.ink}`, boxShadow: "0 30px 60px rgba(0,0,0,.4)" }}>
            <div style={{ position: "absolute", width: 2160, height: 3840, left: -(140 + p * 300) * 2 - 260, top: -700 * 2 - 260 }}>
              <Shot name={shotA(i)} />
            </div>
          </div>
        </Paper>
      );
    case "spotlight":
      return (
        <Paper>
          <Shot name={shotA(i)} />
          <div style={{ ...full, background: `radial-gradient(circle at ${30 + p * 40}% ${45 + Math.sin(p * 6) * 10}%, transparent 0, transparent 220px, rgba(0,0,0,.82) 260px)` }} />
        </Paper>
      );
    case "underline":
      return (
        <Paper color={C.card}>
          <Center>
            <BigWord text="frena el scroll" size={150} />
            <svg width="900" height="80" viewBox="0 0 900 80">
              <path d="M 20 50 C 200 20, 400 70, 600 35 S 850 40, 880 45" stroke={C.coral} strokeWidth="16" fill="none" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - ease(p * 1.6))} />
            </svg>
          </Center>
        </Paper>
      );
    case "hand":
      return (
        <Paper>
          <Shot name={SHOTS[i % 2]} />
          <Emoji e="👆" size={260} style={{ position: "absolute", left: 420, top: 1180 + Math.abs(Math.sin(f / 4)) * 60 }} />
        </Paper>
      );
    case "steps":
      return wrap(
        <Card style={{ width: 880 }}>
          {["Pides", "Apruebas", "Publicas"].map((t, j) => (
            <div key={j} style={{ display: "flex", gap: 34, alignItems: "center", margin: "24px 0", transform: `translateX(${(1 - pop(f, j * 6)) * -900}px)` }}>
              <span style={{ width: 120, height: 120, borderRadius: "50%", background: [C.coral, C.butter, C.mint][j], border: `6px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, fontWeight: 800 }}>{j + 1}</span>
              <span style={{ fontSize: 80, fontWeight: 800 }}>{t}</span>
            </div>
          ))}
        </Card>,
      );
    case "marks":
      return wrap(
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 420, color: C.butter, WebkitTextStroke: `12px ${C.ink}` }}>
          <span style={{ display: "inline-block", transform: `scale(${pop(f)}) rotate(-15deg)` }}>?</span>
          <span style={{ display: "inline-block", transform: `scale(${pop(f, 5)}) rotate(12deg)`, color: C.coral }}>!</span>
        </div>,
        0.3,
      );
    case "carousel":
      return (
        <Paper color={C.ink}>
          <Center style={{ perspective: 2000 }}>
            <div style={{ width: 420, height: 800, position: "relative", transformStyle: "preserve-3d", transform: `rotateY(${-p * 180}deg)` }}>
              {[0, 1, 2, 3, 4, 5].map((q) => (
                <div key={q} style={{ position: "absolute", inset: 0, transform: `rotateY(${q * 60}deg) translateZ(560px)`, borderRadius: 30, overflow: "hidden", border: `6px solid ${C.card}` }}>
                  <Shot name={SHOTS[q % 4]} />
                </div>
              ))}
            </div>
          </Center>
        </Paper>
      );
    case "spin360":
      return (
        <Paper color={C.butter}>
          <Center style={{ perspective: 1600 }}>
            <div style={{ transform: `rotateY(${p * 360}deg)` }}>
              <Logo size={520} />
            </div>
          </Center>
        </Paper>
      );
    case "tunnel":
      return (
        <Paper color={C.ink}>
          <Center>
            {Array.from({ length: 9 }, (_, q) => {
              const t = ((q / 9 + p) % 1);
              const s = Math.pow(t, 2) * 3000;
              return <div key={q} style={{ position: "absolute", width: s, height: s, borderRadius: "50%", border: `${10 + t * 40}px solid ${[C.coral, C.butter, C.blue][q % 3]}`, opacity: t }} />;
            })}
            <Logo size={200} />
          </Center>
        </Paper>
      );
    case "stack":
      return (
        <Paper color={C.mint}>
          <Center style={{ perspective: 2000 }}>
            {[0, 1, 2, 3].map((q) => (
              <div key={q} style={{ position: "absolute", width: 620, height: 1100, borderRadius: 40, overflow: "hidden", border: `6px solid ${C.ink}`, transform: `rotateX(20deg) rotateZ(${(q - 1.5) * 12 * ease(p * 1.5)}deg) translateX(${(q - 1.5) * 140 * ease(p * 1.5)}px) translateZ(${q * 30}px)` }}>
                <Shot name={SHOTS[q]} />
              </div>
            ))}
          </Center>
        </Paper>
      );
  }
  return <Dim i={i} />;
}

// -------------------------------------------------------------- particles
export const Particles: React.FC<{ f: number; n: number; seed: number; kind: string }> = ({ f, n, seed, kind }) => {
  const els: React.ReactNode[] = [];
  for (let q = 0; q < n; q++) {
    const r1 = rnd(seed * 100 + q);
    const r2 = rnd(seed * 100 + q + 50);
    const r3 = rnd(seed * 100 + q + 99);
    const t = f + r3 * 40;
    let x = r1 * 1080;
    let y = 0;
    let node: React.ReactNode = null;
    let size = 70 + r2 * 60;
    switch (kind) {
      case "confetti": {
        y = -100 + ((t * (14 + r2 * 10)) % 2100);
        x += Math.sin(t / 6 + q) * 60;
        const col = [C.coral, C.butter, C.blue, C.mint][q % 4];
        node = <div style={{ width: 26, height: 44, background: col, transform: `rotate(${t * 12}deg)` }} />;
        break;
      }
      case "snow":
        y = -60 + ((t * (4 + r2 * 4)) % 2000);
        x += Math.sin(t / 15 + q) * 40;
        node = <div style={{ width: 20 + r2 * 20, height: 20 + r2 * 20, borderRadius: "50%", background: "#fff", opacity: 0.9 }} />;
        break;
      case "bubbles":
        y = 2000 - ((t * (6 + r2 * 6)) % 2100);
        x += Math.sin(t / 10 + q) * 30;
        node = <div style={{ width: 40 + r2 * 80, height: 40 + r2 * 80, borderRadius: "50%", border: "5px solid rgba(255,255,255,.85)", background: "rgba(185,230,207,.25)" }} />;
        break;
      case "fire":
        y = 1950 - ((t * (12 + r2 * 10)) % 700);
        node = <div style={{ width: 120 + r2 * 120, height: 120 + r2 * 120, borderRadius: "50%", background: "radial-gradient(circle, #ffe14d, #ff6a00 50%, transparent 70%)", opacity: 1 - ((t * (12 + r2 * 10)) % 700) / 700, filter: "blur(6px)" }} />;
        break;
      case "smoke":
        y = 1500 - ((t * (3 + r2 * 3)) % 1500);
        node = <div style={{ width: 400, height: 400, borderRadius: "50%", background: "rgba(220,220,220,.35)", filter: "blur(40px)" }} />;
        break;
      case "splash": {
        const a = r1 * Math.PI;
        const tt = (f % 30) / 30;
        x = 540 + Math.cos(a) * tt * 700 * (r2 + 0.5);
        y = 1300 - Math.sin(a) * tt * 900 * (r2 + 0.5) + tt * tt * 900;
        node = <div style={{ width: 40, height: 56, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#4cb9ff", opacity: 1 - tt }} />;
        break;
      }
      case "fireworks": {
        const burst = q % 3;
        const cx = [300, 760, 540][burst];
        const cy = [600, 500, 900][burst];
        const tt = ((f + burst * 12) % 36) / 36;
        const a = (q / n) * Math.PI * 2 * 3;
        x = cx + Math.cos(a) * tt * 380;
        y = cy + Math.sin(a) * tt * 380 + tt * tt * 120;
        node = <div style={{ width: 22, height: 22, borderRadius: "50%", background: [C.butter, C.coral, "#8ea2ff"][burst], boxShadow: `0 0 20px ${[C.butter, C.coral, "#8ea2ff"][burst]}`, opacity: 1 - tt }} />;
        break;
      }
      case "sparkle": {
        const tw = Math.abs(Math.sin(t / 4));
        y = r2 * 1700 + 100;
        node = <div style={{ fontSize: 60 + r3 * 60, color: "#fff", transform: `scale(${tw}) rotate(${t * 4}deg)`, textShadow: "0 0 20px #fff" }}>✦</div>;
        break;
      }
      default: {
        const em: Record<string, string[]> = {
          emoji: ["😮", "🔥", "😍", "🤯", "👏"],
          hearts: ["❤️", "💕", "💖"],
          coins: ["🪙"],
          money: ["💸", "💵"],
        };
        const list = em[kind] ?? ["✨"];
        if (kind === "emoji" || kind === "hearts") {
          y = 1900 - ((t * (10 + r2 * 8)) % 2000);
          x += Math.sin(t / 8 + q) * 50;
        } else {
          y = -150 + ((t * (16 + r2 * 10)) % 2200);
        }
        node = <Emoji e={list[q % list.length]} size={size} style={{ display: "inline-block", transform: `rotate(${Math.sin(t / 5) * 25}deg)` }} />;
        size = 0;
      }
    }
    els.push(
      <div key={q} style={{ position: "absolute", left: x, top: y }}>
        {node}
      </div>,
    );
  }
  return <div style={{ ...full, pointerEvents: "none", overflow: "hidden" }}>{els}</div>;
};

export const Sparkles: React.FC<{ f: number; n: number; seed: number }> = ({ f, n, seed }) => <Particles f={f} n={n} seed={seed} kind="sparkle" />;

function ParticleFx({ v, f, i }: P & { v: string }) {
  return (
    <Paper>
      <Dim i={i} o={v === "snow" || v === "fireworks" ? 0.5 : 0.2} />
      <Particles f={f} n={v === "smoke" ? 8 : v === "fireworks" ? 36 : 22} seed={i + 7} kind={v} />
    </Paper>
  );
}

// ---------------------------------------------------------------- filters
const Noise: React.FC<{ f: number; id: string; o?: number }> = ({ f, id, o = 0.35 }) => (
  <svg style={{ ...full, opacity: o, mixBlendMode: "overlay" }} viewBox="0 0 1080 1920">
    <filter id={id}>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 50} />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="1080" height="1920" filter={`url(#${id})`} />
  </svg>
);

function FilterFx({ v, f, d, i }: P & { v: string }) {
  const p = clamp01(f / d);
  const S = (style: React.CSSProperties = {}) => (
    <div style={{ ...full, ...style }}>
      <Shot name={shotA(i)} />
    </div>
  );
  const vig = <div style={{ ...full, background: "radial-gradient(circle, transparent 45%, rgba(0,0,0,.75) 100%)" }} />;
  switch (v) {
    case "bw":
      return <Paper>{S({ filter: `grayscale(${ease(p * 2)}) contrast(1.2)` })}</Paper>;
    case "sepia":
      return <Paper>{S({ filter: `sepia(${ease(p * 2)})` })}</Paper>;
    case "vhs":
      return (
        <Paper>
          <div style={{ ...full, transform: "translateX(-6px)", filter: "saturate(1.5)", opacity: 0.8 }}>
            <Shot name={shotA(i)} style={{ mixBlendMode: "screen" }} />
          </div>
          <div style={{ ...full, transform: "translateX(6px)", mixBlendMode: "multiply", opacity: 0.6 }}>
            <Shot name={shotA(i)} />
          </div>
          <div style={{ ...full, background: "repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 3px, transparent 3px 7px)" }} />
          <div style={{ position: "absolute", left: 80, top: 160, fontFamily: "ui-monospace, monospace", fontSize: 70, color: "#fff", textShadow: "4px 0 #ff2bd6, -4px 0 #00e5ff" }}>PLAY ▶ SP</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: (f * 37) % 1920, height: 40, background: "rgba(255,255,255,.15)" }} />
        </Paper>
      );
    case "vintage":
      return (
        <Paper>
          {S({ filter: "sepia(.45) saturate(.75) contrast(.9) brightness(1.05)" })}
          <div style={{ ...full, background: "rgba(255,180,90,.18)", mixBlendMode: "multiply" }} />
          {vig}
        </Paper>
      );
    case "duotone":
      return (
        <Paper>
          {S({ filter: "grayscale(1) contrast(1.3)" })}
          <div style={{ ...full, background: C.blue, mixBlendMode: "lighten" }} />
          <div style={{ ...full, background: C.coral, mixBlendMode: "multiply" }} />
        </Paper>
      );
    case "letterbox": {
      const h = ease(p * 2) * 330;
      return (
        <Paper>
          {S({ filter: "contrast(1.1) saturate(1.1)" })}
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h, background: "#000" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h, background: "#000" }} />
        </Paper>
      );
    }
    case "warm":
      return <Paper>{S({ filter: "sepia(.3) saturate(1.4) hue-rotate(-12deg) brightness(1.05)" })}</Paper>;
    case "cool":
      return (
        <Paper>
          {S({ filter: "saturate(.9) hue-rotate(15deg)" })}
          <div style={{ ...full, background: "rgba(80,140,255,.2)", mixBlendMode: "multiply" }} />
        </Paper>
      );
    case "dream":
      return (
        <Paper>
          {S()}
          {S({ filter: "blur(18px) brightness(1.3)", opacity: 0.6, mixBlendMode: "screen" })}
        </Paper>
      );
    case "grain":
      return (
        <Paper>
          {S({ filter: "contrast(1.1)" })}
          <Noise f={f} id={`g${i}`} o={0.55} />
        </Paper>
      );
    case "vignette":
      return (
        <Paper>
          {S()}
          <div style={{ ...full, background: `radial-gradient(circle, transparent ${60 - p * 25}%, rgba(0,0,0,.85) 100%)` }} />
        </Paper>
      );
    case "contrast":
      return <Paper>{S({ filter: `contrast(${1 + p * 0.8}) saturate(${1 + p})` })}</Paper>;
    case "rgb":
      return (
        <Paper color="#000">
          {S({ filter: "url(#none) sepia(1) saturate(8) hue-rotate(-50deg)", mixBlendMode: "screen", transform: `translateX(${-14 - 8 * Math.sin(f)}px)`, opacity: 0.8 })}
          {S({ filter: "sepia(1) saturate(8) hue-rotate(160deg)", mixBlendMode: "screen", transform: `translateX(${14 + 8 * Math.sin(f)}px)`, opacity: 0.8 })}
          {S({ mixBlendMode: "screen", opacity: 0.6 })}
        </Paper>
      );
    case "polaroid":
      return (
        <Paper color={C.mint}>
          <Center>
            <div style={{ background: "#fff", padding: "40px 40px 160px", boxShadow: "0 40px 80px rgba(0,0,0,.3)", transform: `rotate(${-6 + ease(p) * 4}deg) scale(${pop(f)})` }}>
              <div style={{ width: 760, height: 900, overflow: "hidden", filter: `brightness(${0.4 + ease(p * 1.5) * 0.6})` }}>
                <Shot name={shotA(i)} />
              </div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 58, marginTop: 40, textAlign: "center", color: C.ink }}>tu marca ✨</div>
            </div>
          </Center>
        </Paper>
      );
    case "8mm":
      return (
        <Paper color="#000">
          {S({ filter: `sepia(.6) contrast(1.2) brightness(${0.85 + rnd(f) * 0.25})`, transform: `translate(${(rnd(f + 1) - 0.5) * 10}px, ${(rnd(f + 2) - 0.5) * 10}px)`, borderRadius: 60 })}
          {vig}
          <Noise f={f} id={`m${i}`} o={0.45} />
        </Paper>
      );
  }
  return <Paper>{S()}</Paper>;
}

// ------------------------------------------------------------- distortion
const Displace: React.FC<{ id: string; freq: number; scale: number; children: React.ReactNode; seed?: number; type?: "turbulence" | "fractalNoise" }> = ({
  id,
  freq,
  scale,
  children,
  seed = 2,
  type = "turbulence",
}) => (
  <>
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type={type} baseFrequency={freq} numOctaves={2} seed={seed} />
        <feDisplacementMap in="SourceGraphic" scale={scale} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    <div style={{ ...full, filter: `url(#${id})` }}>{children}</div>
  </>
);

function DistortFx({ v, f, d, i }: P & { v: string }) {
  const p = clamp01(f / d);
  const A = <Shot name={shotA(i)} />;
  switch (v) {
    case "liquid":
      return <Paper><Displace id={`lq${i}`} freq={0.006 + 0.003 * Math.sin(f / 6)} scale={60 + 50 * Math.sin(f / 5)} type="fractalNoise">{A}</Displace></Paper>;
    case "ripple":
      return <Paper><Displace id={`rp${i}`} freq={0.02 + 0.01 * Math.sin(f / 4)} scale={40 * Math.sin(Math.PI * p) + 10}>{A}</Displace></Paper>;
    case "melt":
      return (
        <Paper>
          <Displace id={`ml${i}`} freq={0.004} scale={ease(p) * 160} type="fractalNoise">
            <div style={{ ...full, transformOrigin: "50% 0", transform: `scaleY(${1 + ease(p) * 0.35})` }}>{A}</div>
          </Displace>
        </Paper>
      );
    case "bulge":
      return (
        <Paper>
          {A}
          <div style={{ position: "absolute", left: 140, top: 560, width: 800, height: 800, borderRadius: "50%", overflow: "hidden", boxShadow: "0 0 80px rgba(0,0,0,.25)" }}>
            <div style={{ position: "absolute", left: -140, top: -560, width: 1080, height: 1920, transformOrigin: "540px 960px", transform: `scale(${1 + Math.sin(Math.PI * p) * 0.45})` }}>{A}</div>
          </div>
        </Paper>
      );
    case "squash": {
      const s = Math.sin(f / 3) * Math.max(0, 1 - p) * 0.3;
      return <Paper><div style={{ ...full, transformOrigin: "50% 100%", transform: `scale(${1 + s}, ${1 - s})` }}>{A}</div></Paper>;
    }
    case "shatter": {
      const t = clamp01(p * 1.6 - 0.3);
      return (
        <Paper color={C.ink}>
          {Array.from({ length: 24 }, (_, q) => {
            const cx = (q % 4) * 270;
            const cy = Math.floor(q / 4) * 320;
            const dx = (rnd(q) - 0.5) * 1400 * t;
            const dy = rnd(q + 7) * 1800 * t * t;
            return (
              <div key={q} style={{ ...full, clipPath: `polygon(${cx}px ${cy}px, ${cx + 270}px ${cy + rnd(q + 1) * 60}px, ${cx + 270 - rnd(q + 2) * 40}px ${cy + 320}px, ${cx}px ${cy + 320 - rnd(q + 3) * 50}px)`, transform: `translate(${dx}px, ${dy}px) rotate(${(rnd(q + 4) - 0.5) * 120 * t}deg)` }}>
                {A}
              </div>
            );
          })}
          {t === 0 && p > 0.1 ? (
            <svg style={full} viewBox="0 0 1080 1920">
              {Array.from({ length: 10 }, (_, q) => (
                <line key={q} x1="540" y1="960" x2={540 + Math.cos(q * 0.63) * 900} y2={960 + Math.sin(q * 0.63) * 900} stroke="#fff" strokeWidth="5" />
              ))}
            </svg>
          ) : null}
        </Paper>
      );
    }
    case "dissolve":
      return (
        <Paper>
          {Array.from({ length: 96 }, (_, q) => {
            const x = (q % 8) * 135;
            const y = Math.floor(q / 8) * 160;
            const show = rnd(q + i) < p * 1.3;
            return show ? (
              <div key={q} style={{ ...full, clipPath: `inset(${y}px ${1080 - x - 135}px ${1920 - y - 160}px ${x}px)` }}>
                {A}
              </div>
            ) : null;
          })}
        </Paper>
      );
    case "pixelin":
      return <Paper><Pixelated name={shotA(i)} k={Math.max(1, Math.round((1 - ease(p * 1.4)) * 60))} /></Paper>;
    case "twirl":
      return (
        <Paper>
          {[1, 0.75, 0.5, 0.3].map((r, q) => (
            <div key={q} style={{ ...full, clipPath: `circle(${r * 900}px at 540px 960px)`, transform: `rotate(${Math.sin(Math.PI * p) * (q + 1) * 25}deg)` }}>
              {A}
            </div>
          ))}
        </Paper>
      );
    case "kaleido":
      return (
        <Paper>
          {[0, 1, 2, 3].map((q) => (
            <div key={q} style={{ position: "absolute", left: (q % 2) * 540, top: Math.floor(q / 2) * 960, width: 540, height: 960, overflow: "hidden", transform: `scale(${q % 2 ? -1 : 1}, ${q > 1 ? -1 : 1})` }}>
              <div style={{ width: 1080, height: 1920, transform: `rotate(${p * 40}deg) scale(1.3)` }}>{A}</div>
            </div>
          ))}
        </Paper>
      );
    case "fisheye":
      return (
        <Paper color={C.ink}>
          <Center>
            <div style={{ width: 1000, height: 1000, borderRadius: "50%", overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", left: -40, top: -460, width: 1080, height: 1920, transform: `scale(${1.1 + 0.3 * Math.sin(Math.PI * p)})`, filter: "url(#none)" }}>{A}</div>
              <div style={{ ...full, background: "radial-gradient(circle, transparent 55%, rgba(0,0,0,.6) 100%)" }} />
            </div>
          </Center>
        </Paper>
      );
    case "popin":
      return (
        <Paper color={C.butter}>
          <Center>
            <div style={{ width: 760, height: 1350, borderRadius: 50, overflow: "hidden", border: `8px solid ${C.ink}`, transform: `scale(${pop(f, 0, 7)})` }}>{A}</div>
          </Center>
        </Paper>
      );
    case "scanin": {
      const y = ease(p * 1.3) * 1920;
      return (
        <Paper color={C.ink}>
          <div style={{ ...full, clipPath: `inset(0 0 ${1920 - y}px 0)` }}>{A}</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: y - 6, height: 12, background: C.mint, boxShadow: `0 0 40px ${C.mint}` }} />
        </Paper>
      );
    }
    case "teleport": {
      const a = p < 0.45 ? 1 - p / 0.45 : p > 0.55 ? (p - 0.55) / 0.45 : 0;
      const off = p > 0.5 ? 0 : 0;
      return (
        <Paper color={C.ink}>
          <div style={{ ...full, transform: `scaleX(${a}) scaleY(${0.02 + 0.98 * a}) translateX(${off}px)`, filter: `brightness(${1 + (1 - a) * 2})` }}>{p < 0.5 ? A : <Shot name={shotB(i)} />}</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 950, height: 20, background: "#fff", opacity: 1 - a, boxShadow: "0 0 60px #8ea2ff" }} />
        </Paper>
      );
    }
  }
  return <Paper>{A}</Paper>;
}

export function renderFx(fx: Fx, f: number, d: number, i: number) {
  const [, name, , kind, v] = fx;
  const props = { f, d, i, name, v };
  switch (kind) {
    case "text":
      return <TextFx {...props} />;
    case "trans":
      return <TransFx {...props} />;
    case "cam":
      return <CamFx {...props} />;
    case "overlay":
      return <OverlayFx {...props} />;
    case "particles":
      return <ParticleFx {...props} />;
    case "filter":
      return <FilterFx {...props} />;
    case "distort":
      return <DistortFx {...props} />;
  }
  return <Dim i={i} />;
}

export const FxLabel: React.FC<{ fx: Fx; f: number }> = ({ fx, f }) => {
  const [, name, cat, , , icon] = fx;
  const [label, color] = CAT[cat] ?? ["", C.butter];
  const k = pop(f, 0, 12);
  return (
    <div style={{ position: "absolute", top: 150, left: 50, right: 50, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18, transform: `translateY(${(1 - k) * -60}px)`, opacity: k }}>
      <Sticker text={label} bg={color} size={40} rot={-4} />
      <Sticker text={<><Emoji e={icon} size={62} /> {name}</>} bg="#fff" size={62} rot={-1.5} />
    </div>
  );
};

export { AbsoluteFill };
