### Task 14: Remotion Video Templates

**Files:**
- Create: `moneyq-video-templates/package.json`
- Create: `moneyq-video-templates/src/daily/DailyTip.jsx`
- Create: `moneyq-video-templates/src/daily/FactBomb.jsx`
- Create: `moneyq-video-templates/src/daily/Challenge.jsx`
- Create: `moneyq-video-templates/src/hero/MentorWise.jsx`
- Create: `moneyq-video-templates/src/hero/FeatureDeepDive.jsx`
- Create: `moneyq-video-templates/src/index.js`

**Interfaces:**
- Produces: `renderVideo(templateName, props) → Promise<string>` — renders video via Remotion and returns file path

- [ ] **Step 1: Initialize video templates project**

```bash
mkdir -p moneyq-video-templates/src/{daily,hero}
cd moneyq-video-templates
```

- [ ] **Step 2: Write package.json**

```json
{
  "name": "moneyq-video-templates",
  "version": "1.0.0",
  "description": "Remotion video templates for MoneyQ social media",
  "scripts": {
    "render": "npx remotion render",
    "render:daily": "node src/render-cli.js daily",
    "render:hero": "node src/render-cli.js hero"
  },
  "dependencies": {
    "@remotion/cli": "^4.0.0",
    "@remotion/renderer": "^4.0.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  }
}
```

- [ ] **Step 3: Write DailyTip.jsx template**

```jsx
// moneyq-video-templates/src/daily/DailyTip.jsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const DailyTip = ({ hook, tip1, tip2, tip3, durationInFrames = 450 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Hook entrance animation (first 2 seconds)
  const hookSpring = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.5 },
    from: 50,
  });
  const hookOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const hookY = interpolate(hookSpring, [0, 1], [height, height * 0.25]);

  // Tips appear one by one
  const tip1Start = fps * 2.5;
  const tip2Start = fps * 4.5;
  const tip3Start = fps * 6.5;

  const tipOpacity = (startFrame) =>
    interpolate(frame, [startFrame, startFrame + 20], [0, 1], { extrapolateRight: 'clamp' });

  const tipX = (startFrame) => {
    const s = spring({ frame: frame - startFrame, fps, config: { damping: 15 } });
    return interpolate(s, [0, 1], [width, 0]);
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      {/* Background gradient accent */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.2), transparent)',
        }}
      />

      {/* MoneyQ logo watermark */}
      <div style={{ position: 'absolute', top: 30, left: 40, fontSize: 24, color: '#22c55e', fontWeight: 700 }}>
        moneyq.id
      </div>

      {/* Hook text */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: hookY,
          right: 60,
        }}
      >
        <h1 style={{
          color: 'white',
          fontSize: 52,
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontWeight: 800,
          lineHeight: 1.2,
          opacity: hookOpacity,
        }}>
          {hook}
        </h1>
      </div>

      {/* Tips */}
      <div style={{ position: 'absolute', left: 60, bottom: 120, right: 60 }}>
        <TipItem text={`💡 ${tip1}`} x={tipX(tip1Start)} opacity={tipOpacity(tip1Start)} />
        <TipItem text={`💡 ${tip2}`} x={tipX(tip2Start)} opacity={tipOpacity(tip2Start)} />
        <TipItem text={`💡 ${tip3}`} x={tipX(tip3Start)} opacity={tipOpacity(tip3Start)} />
      </div>

      {/* CTA bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          backgroundColor: '#22c55e',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ color: 'white', fontSize: 28, fontWeight: 700 }}>
          Download MoneyQ — Gratis! 📱
        </span>
      </div>
    </AbsoluteFill>
  );
};

const TipItem = ({ text, x, opacity }) => (
  <div
    style={{
      transform: `translateX(${x}px)`,
      opacity,
      marginBottom: 14,
    }}
  >
    <span
      style={{
        color: 'white',
        fontSize: 30,
        fontFamily: 'Inter, sans-serif',
        fontWeight: 500,
      }}
    >
      {text}
    </span>
  </div>
);
```

- [ ] **Step 4: Write render CLI and index**

```javascript
// moneyq-video-templates/src/index.js
export { DailyTip } from './daily/DailyTip.jsx';
export { FactBomb } from './daily/FactBomb.jsx';
export { Challenge } from './daily/Challenge.jsx';
export { MentorWise } from './hero/MentorWise.jsx';
export { FeatureDeepDive } from './hero/FeatureDeepDive.jsx';
```

```javascript
// moneyq-video-templates/src/render-cli.js
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { join } from 'node:path';
import { mkdir } from 'node:fs/promises';

const OUTPUT_DIR = join(process.cwd(), '..', 'moneyq-social-engine', 'output', 'videos');

async function render() {
  const [,, templateName, hook, tip1 = '', tip2 = '', tip3 = ''] = process.argv;

  await mkdir(OUTPUT_DIR, { recursive: true });

  const bundleLocation = await bundle({ entryPoint: require.resolve('./index.js') });

  const compositionId = templateName === 'DailyTip' ? 'DailyTip'
    : templateName === 'FactBomb' ? 'FactBomb' : 'DailyTip';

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
```

- [ ] **Step 5: Commit**

```bash
cd moneyq-video-templates
git init
git add -A
git commit -m "feat: remotion video templates — DailyTip + CLI renderer"
```

---

