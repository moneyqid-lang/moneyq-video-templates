// test-showcase.js — Render showcase styles with full audio (VO + BGM + SFX)
// Usage: node test-showcase.js

import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { join } from 'node:path';
import { mkdir, writeFile, unlink } from 'node:fs/promises';
import { execFile, exec } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const execAsync = promisify(exec);
const OUTPUT_DIR = join(process.cwd(), '..', 'moneyq-social-engine', 'output', 'videos');
const TEMP_DIR = join(process.cwd(), 'output', 'temp');
const VOICE_SPEED = 1.2;

// FFmpeg path (from moneyq-social-engine)
const ffmpegPath = join(process.cwd(), '..', 'moneyq-social-engine', 'node_modules', 'ffmpeg-static', 'ffmpeg');

const SHOWCASE_STYLES = [
  {
    name: 'CinematicEngine',
    props: {
      hook: 'Tips Hemat: Kurangi Jajan!',
      tips: ['Catat semua pengeluaran', 'Masak sendiri di rumah', 'Gunakan MoneyQ'],
      cta: 'Download Sekarang!',
      voText: 'Tips hemat hari ini. Mulai catat semua pengeluaranmu. Kurangi jajan di luar, masak sendiri di rumah. Gunakan fitur Nabung Otomatis MoneyQ. Download sekarang, gratis!',
      pillar: 'tips_hemat',
      envStyle: 'dark',
      objectStyle: 'coins',
      textAnimation: 'word-by-word',
    },
    duration: 10,
  },
  {
    name: 'FinanceFlow',
    props: {
      hook: 'Tips Hemat: Kurangi Jajan!',
      tips: ['Catat semua pengeluaran', 'Masak sendiri di rumah', 'Gunakan MoneyQ'],
      voText: 'Tips hemat hari ini. Mulai catat semua pengeluaranmu. Kurangi jajan di luar, masak sendiri di rumah. Gunakan fitur Nabung Otomatis MoneyQ. Download sekarang, gratis!',
      pillar: 'tips_hemat',
    },
    duration: 10,
  },
  {
    name: 'NeonTips',
    props: {
      hook: 'Fakta Keuangan',
      tips: ['70% orang Indonesia belum punya dana darurat', 'Inflasi mengikis uang 5% per tahun', 'Mulai investasi dari Rp10.000'],
      voText: 'Fakta keuangan yang wajib kamu tahu. Tujuh puluh persen orang Indonesia belum punya dana darurat. Inflasi mengikis nilai uang lima persen setiap tahun. Mulai investasi sekarang, bahkan dari sepuluh ribu rupiah. Download MoneyQ, gratis!',
      pillar: 'fakta_finansial',
    },
    duration: 10,
  },
  {
    name: 'KineticTypography',
    props: {
      hook: 'Tahukah Kamu?',
      tips: ['Menabung 10% gaji = dana darurat 6 bulan', 'Kurangi kopi Rp30k = hemat Rp900k/bulan', 'MoneyQ bantu atur semuanya otomatis'],
      voText: 'Tahukah kamu? Menabung sepuluh persen gaji bisa bikin dana darurat enam bulan. Kurangi beli kopi tiga puluh ribu sehari, hemat sembilan ratus ribu sebulan. MoneyQ bantu atur semuanya otomatis. Download sekarang, gratis!',
      pillar: 'edukasi_siklus',
    },
    duration: 10,
  },
];

async function generateTTS(text, name) {
  const aiffPath = join(TEMP_DIR, `vo-${name}-${Date.now()}.aiff`);
  const mp3Path = join(TEMP_DIR, `vo-${name}-${Date.now()}.mp3`);
  await mkdir(TEMP_DIR, { recursive: true });

  // Use macOS TTS with Damayanti (Indonesian voice)
  const escapedText = text.replace(/"/g, '\\"').replace(/'/g, "'\\''");
  await execAsync(`say -v "Damayanti" -o "${aiffPath}" "${escapedText}"`);
  await execFileAsync(ffmpegPath, [
    '-i', aiffPath,
    '-codec:a', 'libmp3lame', '-b:a', '128k',
    '-ar', '44100', '-ac', '1', '-y', mp3Path,
  ]);
  try { await unlink(aiffPath); } catch {}

  return mp3Path;
}

async function mergeVideoAudio(videoPath, audioPath, duration, outputPath) {
  const voSpeed = VOICE_SPEED !== 1.0 ? `[1:a]atempo=${VOICE_SPEED}[vo];` : '';
  const voLabel = VOICE_SPEED !== 1.0 ? 'vo' : '1:a';
  const voFilter = `${voSpeed}[0:a]volume=0.6[bgm];[${voLabel}]volume=1.2[vo_adj];[bgm][vo_adj]amix=inputs=2:duration=shortest:dropout_transition=0[out]`;

  await execFileAsync(ffmpegPath, [
    '-i', videoPath,
    '-i', audioPath,
    '-filter_complex', voFilter,
    '-map', '0:v:0',
    '-map', '[out]',
    '-c:v', 'copy',
    '-c:a', 'aac', '-b:a', '128k',
    '-t', String(duration),
    '-movflags', '+faststart',
    '-y', outputPath,
  ]);
}

async function renderShowcase() {
  await mkdir(OUTPUT_DIR, { recursive: true });
  await mkdir(TEMP_DIR, { recursive: true });

  console.log('🎬 Building Remotion bundle...');
  const { createRequire } = await import('node:module');
  const require = createRequire(import.meta.url);
  const bundleLocation = await bundle({
    entryPoint: require.resolve('./src/Root.jsx'),
  });

  const results = [];

  for (const style of SHOWCASE_STYLES) {
    console.log(`\n🎨 Rendering ${style.name}...`);

    try {
      // 1. Generate TTS
      console.log(`  🎙️ Generating TTS...`);
      const voPath = await generateTTS(style.props.voText, style.name);
      console.log(`  ✅ TTS: ${voPath}`);

      // 2. Render Remotion video (with BGM + SFX from AudioSystem)
      console.log(`  🎬 Rendering video...`);
      const composition = await selectComposition({
        serveUrl: bundleLocation,
        id: style.name,
        inputProps: style.props,
      });

      const videoPath = join(OUTPUT_DIR, `${style.name}-visual-${Date.now()}.mp4`);
      await renderMedia({
        composition,
        serveUrl: bundleLocation,
        codec: 'h264',
        outputLocation: videoPath,
        inputProps: style.props,
        timeoutInMilliseconds: 60000,
      });
      console.log(`  ✅ Visual: ${videoPath}`);

      // 3. Merge video + TTS
      console.log(`  🔊 Merging audio...`);
      const finalPath = join(OUTPUT_DIR, `${style.name}-final-${Date.now()}.mp4`);
      await mergeVideoAudio(videoPath, voPath, style.duration, finalPath);
      console.log(`  ✅ Final: ${finalPath}`);

      // Cleanup
      try { await unlink(voPath); } catch {}
      try { await unlink(videoPath); } catch {}

      results.push({ name: style.name, path: finalPath, status: 'success' });
    } catch (err) {
      console.error(`  ❌ ${style.name} failed: ${err.message}`);
      results.push({ name: style.name, error: err.message, status: 'failed' });
    }
  }

  console.log('\n✨ Showcase complete!');
  console.log(JSON.stringify(results, null, 2));
  return results;
}

renderShowcase().catch(err => {
  console.error(err);
  process.exit(1);
});
