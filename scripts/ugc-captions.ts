/**
 * Word-level captions for the UGC (influenciamos) videos — text from the SCRIPT, timing
 * from whisper.
 *
 *   npx tsx scripts/ugc-captions.ts <slug> [lang]
 *
 * Writes public/<slug>/captions.json (@remotion/captions Caption[]), one caption per
 * script word. Whisper (multilingual model, explicit language — whisper.cpp otherwise
 * assumes English) only provides WHEN each word is said: its words are aligned to the
 * script with Needleman-Wunsch (same as fix-captions.ts) and every script word takes the
 * time of its aligned whisper word, matched or not; script words whisper skipped are
 * spread evenly between their neighbours. So the text is always exactly the script —
 * no split words, no misheard words, no hallucinated "Sao". The [[RAP]] block (see
 * ugc-audio.ts) gets no captions: it's excluded from the script and its time window
 * (segments.json) from whisper's words.
 */
import path from "node:path";
import fs from "node:fs";
import { execSync } from "node:child_process";
import { downloadWhisperModel, installWhisperCpp, transcribe, toCaptions } from "@remotion/install-whisper-cpp";
import type { Language } from "@remotion/install-whisper-cpp";

const WHISPER_VERSION = "1.5.5";
const WHISPER_MODEL = (process.env.WHISPER_MODEL || "small") as "small";

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");

type Cap = { text: string; startMs: number; endMs: number; timestampMs: number | null; confidence: number | null };
type Word = { n: string; startMs: number; endMs: number };

// Whisper tokens are sub-word pieces ("ded" + "o"): a token without a leading space, or
// bare punctuation, continues the previous word.
function whisperWords(caps: Cap[]): Word[] {
  const words: Cap[][] = [];
  for (const c of caps) {
    if (!c.text.trim()) continue;
    const continues = !c.text.startsWith(" ") || norm(c.text) === "";
    if (words.length && continues) words[words.length - 1].push(c);
    else words.push([c]);
  }
  return words
    .map((w) => ({ n: norm(w.map((t) => t.text).join("")), startMs: w[0].startMs, endMs: w[w.length - 1].endMs }))
    .filter((w) => w.n !== "");
}

// Display words of the script: no rap block, "punto com" shown as ".com".
function scriptWords(script: string): string[] {
  return script
    .replace(/\[\[RAP[\s\S]*?\[\[\/RAP\]\]/g, " ")
    .replace(/\s+punto\s+com\b/gi, ".com")
    .split(/\s+/)
    .filter((w) => norm(w) !== "");
}

// Needleman-Wunsch over normalized words. Returns, per script word, the index of the
// whisper word it's paired with (match OR mismatch), or null when it falls in a gap.
function alignScript(wh: string[], sc: string[]): (number | null)[] {
  const n = wh.length;
  const m = sc.length;
  const GAP = -1;
  const sim = (a: string, b: string) => (a === b ? 2 : -1);
  const S: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) S[i][0] = i * GAP;
  for (let j = 0; j <= m; j++) S[0][j] = j * GAP;
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++) S[i][j] = Math.max(S[i - 1][j - 1] + sim(wh[i - 1], sc[j - 1]), S[i - 1][j] + GAP, S[i][j - 1] + GAP);
  const pair: (number | null)[] = new Array(m).fill(null);
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (S[i][j] === S[i - 1][j - 1] + sim(wh[i - 1], sc[j - 1])) {
      pair[j - 1] = i - 1;
      i--;
      j--;
    } else if (S[i][j] === S[i - 1][j] + GAP) i--;
    else j--;
  }
  return pair;
}

function scriptCaptions(raw: Cap[], script: string, rap: { rapStartMs?: number; rapEndMs?: number }): Cap[] {
  const inRap = (w: Word) => rap.rapStartMs !== undefined && rap.rapEndMs !== undefined && w.startMs >= rap.rapStartMs - 200 && w.startMs < rap.rapEndMs + 200;
  const wh = whisperWords(raw).filter((w) => !inRap(w));
  const sc = scriptWords(script);
  const pair = alignScript(
    wh.map((w) => w.n),
    sc.map(norm),
  );
  const start: (number | null)[] = pair.map((p) => (p === null ? null : wh[p].startMs));
  const end: (number | null)[] = pair.map((p) => (p === null ? null : wh[p].endMs));
  // Fill gaps: spread unaligned script words evenly between the surrounding known times.
  for (let k = 0; k < sc.length; k++) {
    if (start[k] !== null) continue;
    let e = k;
    while (e < sc.length && start[e] === null) e++;
    const from = k > 0 ? (end[k - 1] as number) : 0;
    const to = e < sc.length ? (start[e] as number) : from + (e - k) * 350;
    const step = (to - from) / (e - k);
    for (let q = k; q < e; q++) {
      start[q] = from + step * (q - k);
      end[q] = from + step * (q - k + 1);
    }
    k = e - 1;
  }
  // Two script words can share one whisper word (whisper merged them): split its span.
  for (let k = 0; k < sc.length; k++) {
    let e = k;
    while (e + 1 < sc.length && pair[e + 1] !== null && pair[e + 1] === pair[k]) e++;
    if (e > k) {
      const s = start[k] as number;
      const step = ((end[k] as number) - s) / (e - k + 1);
      for (let q = k; q <= e; q++) {
        start[q] = s + step * (q - k);
        end[q] = s + step * (q - k + 1);
      }
      k = e;
    }
  }
  return sc.map((w, k) => ({
    text: " " + w,
    startMs: Math.round(start[k] as number),
    endMs: Math.round(Math.max(end[k] as number, (start[k] as number) + 80)),
    timestampMs: Math.round(start[k] as number),
    confidence: pair[k] === null ? 0 : 1,
  }));
}

async function main() {
  const slug = process.argv[2];
  const lang = (process.argv[3] || process.env.WHISPER_LANG || "es") as Language;
  if (!slug) {
    console.error("Usage: npx tsx scripts/ugc-captions.ts <slug> [lang]");
    process.exit(1);
  }

  const audioPath = path.resolve("public", slug, "audio.mp3");
  if (!fs.existsSync(audioPath)) throw new Error(`${audioPath} not found. Run ugc-audio.ts first.`);

  const whisperDir = path.join(process.cwd(), "whisper.cpp");
  await installWhisperCpp({ to: whisperDir, version: WHISPER_VERSION });
  await downloadWhisperModel({ model: WHISPER_MODEL, folder: whisperDir });

  // Absolute path: whisper.cpp is spawned with its own cwd.
  const wavPath = path.resolve("public", slug, "audio.wav");
  execSync(`ffmpeg -y -i "${audioPath}" -ar 16000 -ac 1 "${wavPath}"`, { stdio: "inherit" });

  console.log(`[${slug}] captions: whisper ${WHISPER_MODEL}, language=${lang}`);
  const out = await transcribe({
    model: WHISPER_MODEL,
    whisperPath: whisperDir,
    whisperCppVersion: WHISPER_VERSION,
    inputPath: wavPath,
    tokenLevelTimestamps: true,
    language: lang,
    additionalArgs: ["-t", "4"],
  });
  const { captions: raw } = toCaptions({ whisperCppOutput: out });
  const segPath = path.resolve("public", slug, "segments.json");
  const seg = fs.existsSync(segPath) ? JSON.parse(fs.readFileSync(segPath, "utf-8")) : {};
  const captions = scriptCaptions(raw, fs.readFileSync(path.join("content", slug, "script.txt"), "utf-8"), seg);
  fs.writeFileSync(path.resolve("public", slug, "captions.json"), JSON.stringify(captions, null, 2));
  fs.writeFileSync(path.resolve("public", slug, "captions.whisper.json"), JSON.stringify(raw, null, 2));
  fs.unlinkSync(wavPath);
  const aligned = captions.filter((c) => c.confidence === 1).length;
  console.log(`[${slug}] captions: ${captions.length} script words, ${aligned} timed by whisper, ${captions.length - aligned} interpolated`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
