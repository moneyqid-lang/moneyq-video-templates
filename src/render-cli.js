const { bundle } = require('@remotion/bundler');
const { renderMedia, selectComposition } = require('@remotion/renderer');
const { join } = require('node:path');
const { mkdir } = require('node:fs/promises');

const OUTPUT_DIR = join(process.cwd(), '..', 'moneyq-social-engine', 'output', 'videos');

async function render() {
  const [,, templateName, hook, tip1 = '', tip2 = '', tip3 = ''] = process.argv;

  await mkdir(OUTPUT_DIR, { recursive: true });

  const bundleLocation = await bundle({
    entryPoint: require.resolve('./Root.jsx'),
  });

  const compositionId = templateName === 'DailyTip' ? 'DailyTip'
    : templateName === 'FactBomb' ? 'FactBomb'
    : templateName === 'Challenge' ? 'Challenge'
    : templateName === 'MentorWise' ? 'MentorWise'
    : templateName === 'FeatureDeepDive' ? 'FeatureDeepDive'
    : 'DailyTip';

  const inputProps = { hook, tip1, tip2, tip3 };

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
  });

  console.log(outputPath);
}

render().catch(err => {
  console.error(err);
  process.exit(1);
});
