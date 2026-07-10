import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const MentorWise = ({ mentorName, tagline, sellingPoint1, sellingPoint2, sellingPoint3, durationInFrames = 420 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Mentor name entrance — fade + scale
  const nameOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const nameScale = spring({ frame, fps, config: { damping: 8, mass: 0.5 } });

  // Tagline reveal
  const taglineStart = fps * 1.8;
  const taglineOpacity = interpolate(frame, [taglineStart, taglineStart + 20], [0, 1], { extrapolateRight: 'clamp' });
  const taglineSlide = spring({ frame: frame - taglineStart, fps, config: { damping: 14 } });

  // Selling points staggered
  const sp1Start = fps * 3.5;
  const sp2Start = fps * 5;
  const sp3Start = fps * 6.5;

  const spOpacity = (start) =>
    interpolate(frame, [start, start + 18], [0, 1], { extrapolateRight: 'clamp' });

  const spX = (start) => {
    const s = spring({ frame: frame - start, fps, config: { damping: 16 } });
    return interpolate(s, [0, 1], [width * 0.5, 0]);
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      {/* Gradient circles */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '-15%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.12), transparent)',
        }}
      />

      {/* Brand */}
      <div style={{ position: 'absolute', top: 30, left: 40, fontSize: 24, color: '#22c55e', fontWeight: 700 }}>
        moneyq.id
      </div>

      {/* Mentor avatar placeholder */}
      <div
        style={{
          position: 'absolute',
          top: height * 0.12,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 90,
          height: 90,
          borderRadius: '50%',
          backgroundColor: '#22c55e',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: nameOpacity,
          transform: `translateX(-50%) scale(${nameScale})`,
        }}
      >
        <span style={{ color: 'white', fontSize: 40, fontWeight: 700 }}>
          {mentorName.charAt(0)}
        </span>
      </div>

      {/* Mentor name */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: height * 0.28,
          right: 60,
          textAlign: 'center',
          opacity: nameOpacity,
        }}
      >
        <h1
          style={{
            color: 'white',
            fontSize: 48,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
          }}
        >
          {mentorName}
        </h1>
      </div>

      {/* Tagline */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: height * 0.38,
          right: 60,
          textAlign: 'center',
          opacity: taglineOpacity,
          transform: `translateY(${interpolate(taglineSlide, [0, 1], [40, 0])}px)`,
        }}
      >
        <span
          style={{
            color: '#94a3b8',
            fontSize: 24,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 400,
            fontStyle: 'italic',
          }}
        >
          "{tagline}"
        </span>
      </div>

      {/* Selling points */}
      <div style={{ position: 'absolute', left: 60, top: height * 0.50, right: 60 }}>
        {[sellingPoint1, sellingPoint2, sellingPoint3].map((sp, i) => {
          const start = [sp1Start, sp2Start, sp3Start][i];
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: 14,
                opacity: spOpacity(start),
                transform: `translateX(${spX(start)}px)`,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: '#22c55e',
                  marginRight: 14,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  color: 'white',
                  fontSize: 24,
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 500,
                }}
              >
                {sp}
              </span>
            </div>
          );
        })}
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
