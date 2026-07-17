// LottieAnimation.jsx — Lottie animations for Remotion
//
// Available animations:
// - coin-spin: Spinning coin (money theme)
// - rocket-launch: Rocket launching (growth theme)
// - star-burst: Star burst effect (celebration)
// - success-check: Success checkmark (completion)
// - wallet-save: Wallet saving money (savings theme)

import React, { useEffect, useState } from 'react';
import { Lottie } from '@remotion/lottie';
import { useCurrentFrame, useVideoConfig, interpolate, staticFile } from 'remotion';

// ---------------------------------------------------------------------------
// Animation configs
// ---------------------------------------------------------------------------

const ANIMATIONS = {
  'coin-spin': {
    src: 'lottie/coin-spin.json',
    size: 200,
    loop: true,
  },
  'rocket-launch': {
    src: 'lottie/rocket-launch.json',
    size: 250,
    loop: false,
  },
  'star-burst': {
    src: 'lottie/star-burst.json',
    size: 300,
    loop: false,
  },
  'success-check': {
    src: 'lottie/success-check.json',
    size: 180,
    loop: false,
  },
  'wallet-save': {
    src: 'lottie/wallet-save.json',
    size: 220,
    loop: true,
  },
};

// ---------------------------------------------------------------------------
// LottieAnimation component
// ---------------------------------------------------------------------------

export const LottieAnimation = ({
  name = 'coin-spin',
  style = {},
  delay = 0,
  size,
  loop,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [animationData, setAnimationData] = useState(null);

  const config = ANIMATIONS[name] || ANIMATIONS['coin-spin'];
  const animSize = size || config.size;
  const animLoop = loop !== undefined ? loop : config.loop;

  useEffect(() => {
    fetch(staticFile(config.src))
      .then(res => res.json())
      .then(data => setAnimationData(data))
      .catch(err => console.error('Lottie load error:', err));
  }, [config.src]);

  if (!animationData) return null;

  // Delay animation start
  const adjustedFrame = Math.max(0, frame - delay * fps);

  // Fade in animation
  const opacity = interpolate(
    frame,
    [delay * fps, delay * fps + 10],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        opacity,
        width: animSize,
        height: animSize,
        ...style,
      }}
    >
      <Lottie
        animationData={animationData}
        loop={animLoop}
        playBackSpeed={1}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// Preset positions for common layouts
// ---------------------------------------------------------------------------

export const LottiePresets = {
  // Top right corner
  topRight: { position: 'absolute', top: 100, right: 40 },
  // Bottom left corner
  bottomLeft: { position: 'absolute', bottom: 150, left: 40 },
  // Center
  center: { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
  // Behind text (decorative)
  behind: { position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.3 },
};
