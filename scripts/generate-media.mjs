#!/usr/bin/env node
/**
 * Concorde Events — Dev-only Media Generator (Gemini API + Sharp + FFmpeg)
 *
 * Usage:
 *   node scripts/generate-media.mjs                  # interactive cost confirmation, skips existing files
 *   node scripts/generate-media.mjs --yes            # skip confirmation prompt
 *   node scripts/generate-media.mjs --force hero-reception   # regenerate one item
 *   node scripts/generate-media.mjs --only hero-reception    # run only one item
 *
 * Requires GEMINI_API_KEY in .env.local (never logged or committed).
 */

import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';
import sharp from 'sharp';
import ffmpegStatic from 'ffmpeg-static';

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, 'media', 'manifest.json');
const CREDITS_PATH = path.join(ROOT, 'media', 'credits.json');
const ENV_LOCAL_PATH = path.join(ROOT, '.env.local');

const IMAGE_MODEL = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';
const VIDEO_MODEL = process.env.GEMINI_VIDEO_MODEL || 'veo-3.1-generate-preview';

// Approximate list estimates in USD for pre-run cost confirmation
const EST_COST_IMAGE = 0.04;
const EST_COST_VIDEO = 1.20;

function readEnvLocalKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  if (!fs.existsSync(ENV_LOCAL_PATH)) return '';
  const content = fs.readFileSync(ENV_LOCAL_PATH, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (k === 'GEMINI_API_KEY') return v;
  }
  return '';
}

function resolveFfmpeg() {
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    return 'ffmpeg';
  } catch {
    if (ffmpegStatic && fs.existsSync(ffmpegStatic)) return ffmpegStatic;
    throw new Error('ffmpeg is required. Install ffmpeg on PATH or run npm install to provide ffmpeg-static.');
  }
}

function parseArgs(argv) {
  const flags = { yes: false, force: new Set(), only: new Set() };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--yes' || arg === '-y') flags.yes = true;
    else if (arg === '--force' && argv[i + 1]) flags.force.add(argv[++i]);
    else if (arg === '--only' && argv[i + 1]) flags.only.add(argv[++i]);
  }
  return flags;
}

function itemExists(item) {
  if (item.type === 'video') {
    const base = path.join(ROOT, item.output);
    return fs.existsSync(`${base}.webm`) && fs.existsSync(`${base}.mp4`) && fs.existsSync(`${base}-poster.jpg`);
  }
  return fs.existsSync(path.join(ROOT, item.output));
}

async function confirm(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(/^y(es)?$/i.test(answer.trim()));
    });
  });
}

function loadCredits() {
  if (!fs.existsSync(CREDITS_PATH)) return { generatedAt: new Date().toISOString(), items: {} };
  try {
    return JSON.parse(fs.readFileSync(CREDITS_PATH, 'utf8'));
  } catch {
    return { generatedAt: new Date().toISOString(), items: {} };
  }
}

function saveCredits(credits) {
  credits.updatedAt = new Date().toISOString();
  fs.mkdirSync(path.dirname(CREDITS_PATH), { recursive: true });
  fs.writeFileSync(CREDITS_PATH, JSON.stringify(credits, null, 2) + '\n', 'utf8');
}

function aspectToTargetSize(aspect) {
  switch (aspect) {
    case '16:9': return { width: 2400, height: 1350 };
    case '3:2': return { width: 2400, height: 1600 };
    case '4:5': return { width: 1920, height: 2400 };
    case '3:4': return { width: 1800, height: 2400 };
    case '1:1': return { width: 2000, height: 2000 };
    default: return { width: 2400, height: 1600 };
  }
}

async function generateImage(ai, item, fullPrompt) {
  const res = await ai.models.generateContent({
    model: IMAGE_MODEL,
    contents: fullPrompt,
    config: {
      responseModalities: ['IMAGE'],
      imageConfig: { aspectRatio: item.aspect || '3:2' },
    },
  });

  const parts = res.candidates?.[0]?.content?.parts || [];
  const imgPart = parts.find((p) => p.inlineData?.data);
  if (!imgPart?.inlineData?.data) {
    throw new Error(`No image returned by ${IMAGE_MODEL} for ${item.id}`);
  }

  const rawBuf = Buffer.from(imgPart.inlineData.data, 'base64');
  const { width, height } = aspectToTargetSize(item.aspect);
  const outPath = path.join(ROOT, item.output);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  await sharp(rawBuf)
    .resize(width, height, { fit: 'cover', kernel: 'lanczos3' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outPath);

  return { model: IMAGE_MODEL, output: item.output };
}

async function generateVideo(ai, ffmpegBin, item, fullPrompt) {
  let op = await ai.models.generateVideos({
    model: VIDEO_MODEL,
    prompt: fullPrompt,
    config: {
      aspectRatio: item.aspect || '16:9',
      durationSeconds: 8,
    },
  });

  while (!op.done) {
    await new Promise((r) => setTimeout(r, 8000));
    op = await ai.operations.getVideosOperation({ operation: op });
  }

  const videoFile = op.response?.generatedVideos?.[0]?.video;
  if (!videoFile) {
    throw new Error(`No video returned by ${VIDEO_MODEL} for ${item.id}`);
  }

  const base = path.join(ROOT, item.output);
  fs.mkdirSync(path.dirname(base), { recursive: true });
  const rawMp4 = `${base}.raw.mp4`;
  await ai.files.download({ file: videoFile, downloadPath: rawMp4 });

  // Seamless 1s cross-fade loop: fade last 1s into first 1s, strip audio (-an)
  const loopFilter =
    '[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24,split=2[main][tail];' +
    '[tail]trim=start=7:duration=1,setpts=PTS-STARTPTS,fade=t=out:st=0:d=1:alpha=1[tailfade];' +
    '[main]trim=start=0:duration=7,setpts=PTS-STARTPTS[base];' +
    '[base][tailfade]overlay=shortest=0:eof_action=pass,format=yuv420p[v]';

  // Export WebM (VP9 ~2.5 Mbps)
  execFileSync(
    ffmpegBin,
    ['-y', '-i', rawMp4, '-an', '-filter_complex', loopFilter, '-map', '[v]', '-c:v', 'libvpx-vp9', '-b:v', '2.2M', '-crf', '30', '-row-mt', '1', `${base}.webm`],
    { stdio: 'inherit' }
  );

  // Export MP4 (H.264, faststart, <5MB target)
  execFileSync(
    ffmpegBin,
    ['-y', '-i', rawMp4, '-an', '-filter_complex', loopFilter, '-map', '[v]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-movflags', '+faststart', `${base}.mp4`],
    { stdio: 'inherit' }
  );

  // Extract first-frame poster JPEG
  execFileSync(
    ffmpegBin,
    ['-y', '-i', `${base}.mp4`, '-frames:v', '1', '-q:v', '3', `${base}-poster.jpg`],
    { stdio: 'inherit' }
  );

  fs.rmSync(rawMp4, { force: true });
  return { model: VIDEO_MODEL, output: `${item.output}.{webm,mp4,-poster.jpg}` };
}

async function main() {
  const apiKey = readEnvLocalKey();
  if (!apiKey) {
    console.error(
      'Missing GEMINI_API_KEY. Create .env.local at the repository root with:\n\n  GEMINI_API_KEY=your_key_here\n\nNever commit .env.local.'
    );
    process.exit(1);
  }

  const flags = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const ffmpegBin = resolveFfmpeg();

  const jobs = manifest.items.filter((item) => {
    if (flags.only.size > 0 && !flags.only.has(item.id)) return false;
    if (flags.force.has(item.id)) return true;
    return !itemExists(item);
  });

  if (jobs.length === 0) {
    console.log('All manifest media already exist. Pass --force <id> to regenerate a specific item.');
    return;
  }

  const imageCount = jobs.filter((j) => j.type === 'image').length;
  const videoCount = jobs.filter((j) => j.type === 'video').length;
  const estCost = imageCount * EST_COST_IMAGE + videoCount * EST_COST_VIDEO;

  console.log(`\nPlanned media generation (${jobs.length} jobs):`);
  for (const j of jobs) {
    console.log(`  - [${j.type}] ${j.id} (${j.aspect}) -> ${j.output}`);
  }
  console.log(
    `\nModels: images=${IMAGE_MODEL}, video=${VIDEO_MODEL}\nEstimated cost: ~$${estCost.toFixed(2)} USD (${imageCount} image(s), ${videoCount} video(s)).`
  );

  if (!flags.yes) {
    const ok = await confirm('Proceed? (y/N): ');
    if (!ok) {
      console.log('Aborted.');
      return;
    }
  }

  const ai = new GoogleGenAI({ apiKey });
  const credits = loadCredits();

  for (const item of jobs) {
    const fullPrompt = `${manifest.stylePrefix} ${item.prompt}`;
    console.log(`\nGenerating [${item.type}] ${item.id}...`);
    const result =
      item.type === 'video'
        ? await generateVideo(ai, ffmpegBin, item, fullPrompt)
        : await generateImage(ai, item, fullPrompt);

    credits.items[item.id] = {
      type: item.type,
      model: result.model,
      output: result.output,
      date: new Date().toISOString().slice(0, 10),
      prompt: fullPrompt,
      aiGenerated: true,
    };
    saveCredits(credits);
    console.log(`Saved ${result.output}`);
  }

  console.log('\nDone. Updated media/credits.json.');
}

main().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
