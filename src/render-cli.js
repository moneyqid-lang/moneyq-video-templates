const { bundle } = require('@remotion/bundler');
const { renderMedia, selectComposition } = require('@remotion/renderer');
const { join } = require('node:path');
const { mkdir, copyFile, access } = require('node:fs/promises');
const http = require('node:http');
const fs = require('node:fs');

const OUTPUT_DIR = join(process.cwd(), '..', 'moneyq-social-engine', 'output', 'videos');

async function render() {
  const [,, templateName, ...restArgs] = process.argv;

  await mkdir(OUTPUT_DIR, { recursive: true });

  const bundleLocation = await bundle({
    entryPoint: require.resolve('./Root.jsx'),
  });

  const compositionId = templateName === 'DailyTip' ? 'DailyTip'
    : templateName === 'FactBomb' ? 'FactBomb'
    : templateName === 'FactBombPro' ? 'FactBombPro'
    : templateName === 'Challenge' ? 'Challenge'
    : templateName === 'ChallengePro' ? 'ChallengePro'
    : templateName === 'MentorWise' ? 'MentorWise'
    : templateName === 'MentorWisePro' ? 'MentorWisePro'
    : templateName === 'FeatureDeepDive' ? 'FeatureDeepDive'
    : templateName === 'FeatureDeepDivePro' ? 'FeatureDeepDivePro'
    : templateName === 'DynamicVideo' ? 'DynamicVideo'
    : templateName === 'FinanceFlow' ? 'FinanceFlow'
    : templateName === 'NeonTips' ? 'NeonTips'
    : templateName === 'KineticTypography' ? 'KineticTypography'
    : templateName === 'CinematicEngine' ? 'CinematicEngine'
    : 'DailyTip';

  // Props can be passed as JSON via REMOTION_PROPS env var
  // or as positional args (legacy: hook, tip1, tip2, tip3)
  let inputProps;

  if (process.env.REMOTION_PROPS) {
    // JSON mode — supports all props including subtitles
    inputProps = JSON.parse(process.env.REMOTION_PROPS);
  } else {
    // Legacy positional args mode
    const [hook, tip1 = '', tip2 = '', tip3 = ''] = restArgs;
    inputProps = { hook, tip1, tip2, tip3 };
  }

  // If videoUrl is a local file path, serve it via a temporary HTTP server
  // (Remotion's Chromium cannot load file:// URLs directly)
  let videoServer = null;
  if (inputProps.videoUrl && !inputProps.videoUrl.startsWith('http')) {
    const srcPath = inputProps.videoUrl;
    try {
      await access(srcPath);
      const stat = fs.statSync(srcPath);
      const port = 18900 + Math.floor(Math.random() * 1000);
      videoServer = http.createServer((req, res) => {
        // Handle Range requests (required for video seeking in Chromium)
        const range = req.headers.range;
        if (range) {
          const parts = range.replace(/bytes=/, '').split('-');
          const start = parseInt(parts[0], 10);
          const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
          const chunkSize = end - start + 1;
          res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${stat.size}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': chunkSize,
            'Content-Type': 'video/mp4',
            'Access-Control-Allow-Origin': '*',
          });
          fs.createReadStream(srcPath, { start, end }).pipe(res);
        } else {
          res.writeHead(200, {
            'Content-Length': stat.size,
            'Content-Type': 'video/mp4',
            'Accept-Ranges': 'bytes',
            'Access-Control-Allow-Origin': '*',
          });
          fs.createReadStream(srcPath).pipe(res);
        }
      });
      await new Promise((resolve) => videoServer.listen(port, '127.0.0.1', resolve));
      inputProps.videoUrl = `http://127.0.0.1:${port}/video.mp4`;
      console.log(`  🌐 Serving video on http://127.0.0.1:${port} (${(stat.size / 1024 / 1024).toFixed(1)} MB)`);
    } catch (err) {
      console.log(`  ⚠️ Could not serve video: ${err.message}`);
      inputProps.videoUrl = '';
    }
  }

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: compositionId,
    inputProps,
  });

  const outputPath = join(OUTPUT_DIR, `${templateName}-${Date.now()}.mp4`);

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation: outputPath,
    inputProps,
    timeoutInMilliseconds: 60000,
    chromiumOptions: {
      gl: 'angle',
    },
  });

  // Cleanup video server
  if (videoServer) {
    videoServer.close();
  }

  console.log(outputPath);
}

render().catch(err => {
  console.error(err);
  process.exit(1);
});
