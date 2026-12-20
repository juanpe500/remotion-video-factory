/**
 * Narration for the UGC (influenciamos) videos, with an optional sped-up "rap" block.
 *
 *   npx tsx scripts/ugc-audio.ts <slug> --voice <fish reference_id>
 *
 * content/<slug>/script.txt may contain ONE block
 *
 *   [[RAP 2.3]] name, name, name, ... [[/RAP]]
 *
 * The text before, inside and after it is synthesized separately; the RAP part is
 * time-stretched with ffmpeg atempo (pitch kept) by the given factor, then the three
 * are concatenated into public/<slug>/audio.mp3. public/<slug>/segments.json records
 * where the rap sits ({ rapStartMs, rapEndMs }) so the composition can sync the effects
 * montage to it and hide captions there (whisper can't follow double tempo).
 * Without a RAP block it behaves like generate-audio.ts.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { execSync } from "node:child_process";
import "dotenv/config";
import { synthesize } from "./lib/tts";

const dur = (f: string) => parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${f}"`).toString().trim());

function atempoChain(factor: number) {
  const parts: string[] = [];
  let f = factor;
  while (f > 2) {
    parts.push("atempo=2.0");
    f /= 2;
  }
  parts.push(`atempo=${f.toFixed(4)}`);
  return parts.join(",");
}

async function main() {
  const [slug, ...rest] = process.argv.slice(2);
  const vi = rest.indexOf("--voice");
  const voice = vi >= 0 ? rest[vi + 1] : undefined;
  if (!slug) {
    console.error("Usage: npx tsx scripts/ugc-audio.ts <slug> [--voice <id>]");
    process.exit(1);
  }

  const script = (await fs.readFile(path.join("content", slug, "script.txt"), "utf-8")).trim();
  const outDir = path.join("public", slug);
  const tmp = path.join(outDir, ".audio-parts");
  await fs.mkdir(tmp, { recursive: true });
  const out = path.join(outDir, "audio.mp3");

  const m = script.match(/\[\[RAP\s+([\d.]+)\]\]([\s\S]*?)\[\[\/RAP\]\]/);
  if (!m) {
    await synthesize({ text: script, outFile: out, provider: "fish", voice });
    await fs.writeFile(path.join(outDir, "segments.json"), JSON.stringify({}));
    console.log(`[${slug}] audio: ${dur(out).toFixed(1)}s (no rap block)`);
    return;
  }

  const factor = parseFloat(m[1]);
  const before = script.slice(0, m.index).trim();
  const rap = m[2].replace(/\s+/g, " ").trim();
  const after = script.slice((m.index ?? 0) + m[0].length).trim();

  const a = path.join(tmp, "a.mp3");
  const r = path.join(tmp, "rap-raw.mp3");
  const b = path.join(tmp, "b.mp3");
  for (const [text, file] of [
    [before, a],
    [rap, r],
    [after, b],
  ] as const) {
    console.log(`[${slug}] audio: synthesizing ${path.basename(file)} (${text.length} chars)`);
    await synthesize({ text, outFile: file, provider: "fish", voice });
  }

  // Normalize all parts to the same format, speed up the rap, then concat with short gaps.
  const wav = (src: string, dst: string, filter = "") =>
    execSync(`ffmpeg -v error -y -i "${src}" ${filter ? `-af "${filter}"` : ""} -ar 44100 -ac 1 "${dst}"`);
  wav(a, path.join(tmp, "a.wav"));
  wav(r, path.join(tmp, "rap.wav"), `silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,${atempoChain(factor)}`);
  wav(b, path.join(tmp, "b.wav"));
  const gap = path.join(tmp, "gap.wav");
  execSync(`ffmpeg -v error -y -f lavfi -i anullsrc=r=44100:cl=mono -t 0.35 "${gap}"`);

  const list = path.join(tmp, "list.txt");
  const seq = ["a.wav", "gap.wav", "rap.wav", "gap.wav", "b.wav"].map((f) => `file '${path.resolve(tmp, f)}'`).join("\n");
  await fs.writeFile(list, seq);
  execSync(`ffmpeg -v error -y -f concat -safe 0 -i "${list}" -c:a libmp3lame -b:a 192k "${out}"`);

  const rapStartMs = Math.round((dur(path.join(tmp, "a.wav")) + 0.35) * 1000);
  const rapEndMs = rapStartMs + Math.round(dur(path.join(tmp, "rap.wav")) * 1000);
  await fs.writeFile(path.join(outDir, "segments.json"), JSON.stringify({ rapStartMs, rapEndMs, rapFactor: factor }, null, 2));
  await fs.rm(tmp, { recursive: true, force: true });
  console.log(`[${slug}] audio: ${dur(out).toFixed(1)}s total, rap ${rapStartMs}-${rapEndMs}ms (x${factor})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
