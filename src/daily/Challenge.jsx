import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const Challenge = ({ hook, challenge, prize, steps, durationInFrames = 360 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Hook animation
  const hookScale = spring({ frame, fps, config: { damping: 10, mass: 0.4 } });
  const hookOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });

  // Challenge statement slide-in
  const challengeStart = fps * 2;
  const challengeSlide = spring({ frame: frame - challengeStart, fps, config: { damping: 12 } });
  const challengeOpacity = interpolate(frame, [challengeStart, challengeStart + 15], [0, 1], { extrapolateRight: 'clamp' });

  // Prize reveal
  const prizeStart = fps * 4;
  const prizePulse = interpolate(frame, [prizeStart, prizeStart + 10, prizeStart + 20], [0, 1, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      {/* Gradient accents */}
      <div
        style={{
          position: 'absolute',
          top: -80,
          left: -80,
          width: 350,
          height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.2), transparent)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 100,
          right: -60,
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.1), transparent)',
        }}
      />

      {/* Brand */}
      <div style={{ position: 'absolute', top: 30, left: 40, fontSize: 24, color: '#22c55e', fontWeight: 700 }}>
        moneyq.id
      </div>

      {/* Hook */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: height * 0.15,
          right: 60,
          opacity: hookOpacity,
          transform: `scale(${hookScale})`,
        }}
      >
        <h1
          style={{
            color: 'white',
            fontSize: 48,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.2,
          }}
        >
          {hook}
        </h1>
      </div>

      {/* Challenge callout */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: height * 0.42,
          right: 60,
          opacity: challengeOpacity,
          transform: `translateY(${interpolate(challengeSlide, [0, 1], [60, 0])}px)`,
        }}
      >
        <div
          style={{
            padding: '20px 24px',
            borderLeft: '4px solid #22c55e',
            backgroundColor: 'rgba(34,197,94,0.08)',
            borderRadius: 8,
          }}
        >
          <span
            style={{
              color: '#22c55e',
              fontSize: 20,
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 700,
              display: 'block',
              marginBottom: 8,
            }}
          >
            Tantangan Hari Ini
          </span>
          <span
            style={{
              color: 'white',
              fontSize: 28,
              fontFamily: 'Inter, sans-serif',
              fontWeight: 500,
              lineHeight: 1.4,
            }}
          >
            {challenge}
          </span>
        </div>
      </div>

      {/* Prize */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          bottom: 100,
          opacity: prizePulse,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            color: '#fbbf24',
            fontSize: 18,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 600,
            display: 'block',
            marginBottom: 6,
          }}
        >
          Hadiah
        </span>
        <span
          style={{
            color: 'white',
            fontSize: 34,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 700,
          }}
        >
          {prize}
        </span>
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
