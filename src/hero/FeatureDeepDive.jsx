import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const FeatureDeepDive = ({ featureName, benefit1, benefit2, benefit3, statLine, durationInFrames = 390 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Feature name entrance
  const featureOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const featureY = spring({ frame, fps, config: { damping: 10, mass: 0.5 }, from: 40 });

  // Benefits staggered
  const b1Start = fps * 2;
  const b2Start = fps * 3.5;
  const b3Start = fps * 5;

  const benefitSlide = (start) => {
    const s = spring({ frame: frame - start, fps, config: { damping: 14 } });
    return interpolate(s, [0, 1], [width, 0]);
  };

  const benefitOpacity = (start) =>
    interpolate(frame, [start, start + 18], [0, 1], { extrapolateRight: 'clamp' });

  // Stat line reveal
  const statStart = fps * 6.5;
  const statOpacity = interpolate(frame, [statStart, statStart + 20], [0, 1], { extrapolateRight: 'clamp' });
  const statGlow = interpolate(frame, [statStart + 20, statStart + 30, statStart + 40], [1, 1.05, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      {/* Gradient accents */}
      <div
        style={{
          position: 'absolute',
          top: -50,
          left: -50,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.15), transparent)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          right: -80,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.1), transparent)',
        }}
      />

      {/* Brand */}
      <div style={{ position: 'absolute', top: 30, left: 40, fontSize: 24, color: '#22c55e', fontWeight: 700 }}>
        moneyq.id
      </div>

      {/* Feature name + icon */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: interpolate(featureY, [0, 1], [height * 0.25, height * 0.15]),
          right: 60,
          opacity: featureOpacity,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '8px 20px',
            borderRadius: 8,
            backgroundColor: 'rgba(34,197,94,0.15)',
            marginBottom: 12,
          }}
        >
          <span style={{ color: '#22c55e', fontSize: 18, fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600 }}>
            FITUR UNGGULAN
          </span>
        </div>
        <h1
          style={{
            color: 'white',
            fontSize: 46,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.2,
          }}
        >
          {featureName}
        </h1>
      </div>

      {/* Benefits list */}
      <div style={{ position: 'absolute', left: 60, top: height * 0.38, right: 60 }}>
        {[benefit1, benefit2, benefit3].map((benefit, i) => {
          const start = [b1Start, b2Start, b3Start][i];
          const icons = ['✅', '⚡', '📈'];
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: 14,
                opacity: benefitOpacity(start),
                transform: `translateX(${benefitSlide(start)}px)`,
              }}
            >
              <span style={{ fontSize: 22, marginRight: 12, flexShrink: 0 }}>{icons[i]}</span>
              <span
                style={{
                  color: '#e2e8f0',
                  fontSize: 24,
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                }}
              >
                {benefit}
              </span>
            </div>
          );
        })}
      </div>

      {/* Stat line */}
      {statLine && (
        <div
          style={{
            position: 'absolute',
            left: 60,
            right: 60,
            bottom: 100,
            opacity: statOpacity,
            transform: `scale(${statGlow})`,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              padding: '16px 24px',
              borderRadius: 12,
              backgroundColor: 'rgba(34,197,94,0.1)',
              border: '1px solid rgba(34,197,94,0.3)',
            }}
          >
            <span
              style={{
                color: '#22c55e',
                fontSize: 22,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 700,
              }}
            >
              {statLine}
            </span>
          </div>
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
