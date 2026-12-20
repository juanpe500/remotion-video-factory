/**
 * Word-level captions for the UGC (influenciamos) videos, any language.
 *
 *   npx tsx scripts/ugc-captions.ts <slug> [lang]
 *
 * Same output as generate-captions.ts (public/<slug>/captions.json, the
 * @remotion/captions Caption[] shape) but with a multilingual whisper model and
 * an explicit language: whisper.cpp otherwise assumes English and garbles a
 * Spanish narration. Model via WHISPER_MODEL (default "small", multilingual).
 * Runs on the GitHub runner (ugc-render.yml); whisper downloads to ./whisper.cpp.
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

const DIGIT_WORDS: Record<string, string> = { "1": "Uno", "2": "Dos", "3": "Tres", "4": "Cuatro", "5": "Cinco" };

// Whisper tokens are sub-word pieces ("ded" + "o"); a token without a leading space
// continues the previous word, and bare punctuation always sticks to it. Merge them into
// one caption per WORD (leading space kept, so @remotion/captions pages split correctly).
// Then drop words that were never said — whisper fills pauses with "Sao", "Gracias"… —
// by keeping only the script's vocabulary (plus numbers).
function dropHallucinations(caps: Cap[], script: string): Cap[] {
  const spoken = script.replace(/\s+punto\s+com\b/gi, ".com");
  const vocab = new Set([...script.split(/\s+/), ...spoken.split(/\s+/)].map(norm).filter(Boolean));
  const words: Cap[][] = [];
  for (const c of caps) {
    if (!c.text.trim()) continue;
    const continues = !c.text.startsWith(" ") || norm(c.text) === "";
    if (words.length && continues) words[words.length - 1].push(c);
    else words.push([c]);
  }
  return words
    .filter((w) => {
      const n = norm(w.map((t) => t.text).join(""));
      return n === "" || /^\d+$/.test(n) || vocab.has(n);
    })
    .map((w) => {
      let text = " " + w.map((t) => t.text).join("").trim();
      // whisper writes "1." for the spoken step "Uno:"
      text = text.replace(/^ ([1-5])(?=\W*$)/, (_, d: string) => " " + DIGIT_WORDS[d]);
      return { ...w[0], text, endMs: w[w.length - 1].endMs };
    });
}

async function main() {
  const slug = process.argv[2];
  const lang = (process.argv[3] || process.env.WHISPER_LANG || "es") as Language;
  if (!slug) {
    console.error("Usage: npx tsx scripts/ugc-captions.ts <slug> [lang]");
    process.exit(1);
  }

  const audioPath = path.resolve("public", slug, "audio.mp3");
  if (!fs.existsSync(audioPath)) throw new Error(`${audioPath} not found. Run generate-audio.ts first.`);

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
  const captions = dropHallucinations(raw, fs.readFileSync(path.join("content", slug, "script.txt"), "utf-8"));
  fs.writeFileSync(path.resolve("public", slug, "captions.json"), JSON.stringify(captions, null, 2));
  fs.unlinkSync(wavPath);
  console.log(`[${slug}] captions: ${captions.length} tokens (${raw.length - captions.length} dropped)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
