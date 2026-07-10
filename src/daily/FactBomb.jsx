import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const FactBomb = ({ hook, fact1, fact2, fact3, source, durationInFrames = 300 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Hook entrance
  const hookOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // Fact entrance — staggered slide-up
  const fact1Start = fps * 1.5;
  const fact2Start = fps * 3.0;
  const fact3Start = fps * 4.5;

  const factSlide = (startFrame) => {
    const s = spring({ frame: frame - startFrame, fps, config: { damping: 14, mass: 0.6 } });
    return interpolate(s, [0, 1], [80, 0]);
  };

  const factFade = (startFrame) =>
    interpolate(frame, [startFrame, startFrame + 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      {/* Gradient accent */}
      <div
        style={{
          position: 'absolute',
          bottom: -120,
          left: -120,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.15), transparent)',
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
          top: height * 0.18,
          right: 60,
          opacity: hookOpacity,
        }}
      >
        <h1
          style={{
            color: 'white',
            fontSize: 44,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.3,
          }}
        >
          {hook}
        </h1>
      </div>

      {/* Facts */}
      <div style={{ position: 'absolute', left: 60, top: height * 0.45, right: 60 }}>
        {[fact1, fact2, fact3].map((fact, i) => {
          const start = [fact1Start, fact2Start, fact3Start][i];
          return (
            <div
              key={i}
              style={{
                marginBottom: 12,
                opacity: factFade(start),
                transform: `translateY(${factSlide(start)}px)`,
              }}
            >
              <span
                style={{
                  color: '#e2e8f0',
                  fontSize: 26,
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  lineHeight: 1.5,
                }}
              >
                <span style={{ color: '#22c55e', fontWeight: 700, marginRight: 8 }}>
                  {`0${i + 1}`}
                </span>
                {fact}
              </span>
            </div>
          );
        })}
      </div>

      {/* Source attribution */}
      {source && (
        <div
          style={{
            position: 'absolute',
            bottom: 90,
            left: 60,
            right: 60,
            opacity: interpolate(frame, [fps * 6, fps * 6 + 15], [0, 0.6], { extrapolateRight: 'clamp' }),
          }}
        >
          <span style={{ color: '#64748b', fontSize: 16, fontFamily: 'Inter, sans-serif', fontStyle: 'italic' }}>
            Source: {source}
          </span>
        </div>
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
    </AbsoluteFill>
  );
};
