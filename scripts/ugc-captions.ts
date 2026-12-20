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
  const { captions } = toCaptions({ whisperCppOutput: out });
  fs.writeFileSync(path.resolve("public", slug, "captions.json"), JSON.stringify(captions, null, 2));
  fs.unlinkSync(wavPath);
  console.log(`[${slug}] captions: ${captions.length} tokens`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
