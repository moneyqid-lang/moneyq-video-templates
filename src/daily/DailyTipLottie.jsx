// DailyTipLottie.jsx — Enhanced DailyTip with Lottie animations
// Visual yang lebih atraktif dengan animasi Lottie

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { AudioSystem } from '../components/AudioSystem.jsx';
import { Subtitles } from '../components/Subtitles.jsx';
import { LottieAnimation, LottiePresets } from '../components/LottieAnimation.jsx';

export const DailyTipLottie = ({
  hook,
  tip1,
  tip2,
  tip3,
  voText = '',
  durationInFrames = 450,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Hook entrance animation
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
      {/* Animated background gradient */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.2), transparent)',
          transform: `scale(${1 + Math.sin(frame * 0.05) * 0.1})`,
        }}
      />

      {/* Lottie: Coin spin animation (top right) */}
      <LottieAnimation
        name="coin-spin"
        delay={0.5}
        size={150}
        style={LottiePresets.topRight}
      />

      {/* Lottie: Wallet save (behind text, decorative) */}
      <LottieAnimation
        name="wallet-save"
        delay={1}
        size={400}
        style={LottiePresets.behind}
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
        <h1
          style={{
            color: 'white',
            fontSize: 52,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.2,
            opacity: hookOpacity,
            textShadow: '0 4px 8px rgba(0,0,0,0.5)',
          }}
        >
          {hook}
        </h1>
      </div>

      {/* Tips */}
      <div style={{ position: 'absolute', left: 60, bottom: 120, right: 60 }}>
        <TipItem
          text={`💡 ${tip1}`}
          x={tipX(tip1Start)}
          opacity={tipOpacity(tip1Start)}
        />
        <TipItem
          text={`💡 ${tip2}`}
          x={tipX(tip2Start)}
          opacity={tipOpacity(tip2Start)}
        />
        <TipItem
          text={`💡 ${tip3}`}
          x={tipX(tip3Start)}
          opacity={tipOpacity(tip3Start)}
        />
      </div>

      {/* Lottie: Star burst (appears on tip 3) */}
      {frame > tip3Start && (
        <LottieAnimation
          name="star-burst"
          delay={0}
          size={200}
          style={{ position: 'absolute', bottom: 300, right: 60 }}
        />
      )}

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

      {/* Audio: Background music + synced sound effects */}
      <AudioSystem pillar="tips_hemat" templateName="DailyTip" />

      {/* Subtitles for muted viewers */}
      <Subtitles voText={voText} videoDurationSec={15} />
    </AbsoluteFill>
  );
};

// TipItem component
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
        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
      }}
    >
      {text}
    </span>
  </div>
);
