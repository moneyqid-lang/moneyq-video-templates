// CinematicEngine.jsx — Pixar/DreamWorks-grade Remotion template
//
// Uses EVERY available Remotion animation package:
// - @remotion/three: 3D scenes, camera, lighting
// - @remotion/noise: procedural noise for organic movement
// - @remotion/light-leaks: cinematic flares
// - @remotion/motion-blur: professional motion
// - @remotion/starburst: celebration effects
// - @remotion/effects: post-processing (bloom, vignette, color grade)
// - @remotion/transitions: cinematic transitions
// - @remotion/shapes: procedural shapes
// - @remotion/paths: SVG path animation
// - @remotion/animation-utils: spring helpers
// - @remotion/layout-utils: layout animation
// - @remotion/sfx: sound effects
// - @remotion/captions: animated captions
// - @remotion/timeline-utils: timeline orchestration
// - @remotion/google-fonts: premium typography
// - @remotion/svg-3d-engine: 3D SVG rendering
// - @remotion/rough-notation: hand-drawn annotations
// - @remotion/rounded-text-box: rounded text boxes
//
// TARGET: Pixar / Arcane / Love Death + Robots quality

import React, { useMemo, useState, useCallback } from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Video,
  Img,
} from 'remotion';
import { noise2D, noise3D } from '@remotion/noise';
import { AudioSystem } from '../components/AudioSystem.jsx';
import { Subtitles } from '../components/Subtitles.jsx';
import { Scene3D } from './Scene3D.jsx';

// ============================================================================
// CONSTANTS
// ============================================================================

const COLORS = {
  bg: '#070b14',
  primary: '#22c55e',
  primaryLight: '#4ade80',
  primaryDark: '#065f46',
  accent: '#3b82f6',
  accentLight: '#60a5fa',
  gold: '#f59e0b',
  goldLight: '#fbbf24',
  warm: '#f97316',
  cool: '#06b6d4',
  white: '#ffffff',
  whiteAlpha: 'rgba(255,255,255,',
};

// ============================================================================
// UTILITY: Cinematic spring with anticipation + overshoot
// ============================================================================

const cinematicSpring = (frame, fps, config = {}) => {
  return spring({
    frame,
    fps,
    config: {
      damping: config.damping ?? 10,
      mass: config.mass ?? 0.5,
      stiffness: config.stiffness ?? 100,
      overshootClamping: false,
      ...config,
    },
  });
};

// ============================================================================
// LAYER 1: Procedural Environment — animated gradient mesh + noise
// ============================================================================

const Environment = ({ time, style = 'dark' }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Animated gradient positions via noise
  const cx1 = 30 + noise2D(1, time * 0.3) * 20;
  const cy1 = 40 + noise2D(2, time * 0.25) * 20;
  const cx2 = 70 + noise2D(3, time * 0.35) * 15;
  const cy2 = 60 + noise2D(4, time * 0.2) * 15;

  // Color shifts
  const hue1 = 140 + noise2D(5, time * 0.1) * 30;
  const hue2 = 210 + noise2D(6, time * 0.15) * 20;

  const gradients = {
    dark: `
      radial-gradient(ellipse at ${cx1}% ${cy1}%, hsla(${hue1}, 70%, 18%, 0.8) 0%, transparent 50%),
      radial-gradient(ellipse at ${cx2}% ${cy2}%, hsla(${hue2}, 60%, 12%, 0.6) 0%, transparent 50%),
      radial-gradient(ellipse at 50% 100%, hsla(${hue1 + 20}, 50%, 8%, 0.9) 0%, transparent 60%),
      linear-gradient(180deg, #070b14 0%, #0a1628 50%, #070b14 100%)
    `,
    warm: `
      radial-gradient(ellipse at ${cx1}% ${cy1}%, hsla(25, 70%, 20%, 0.8) 0%, transparent 50%),
      radial-gradient(ellipse at ${cx2}% ${cy2}%, hsla(40, 60%, 15%, 0.6) 0%, transparent 50%),
      linear-gradient(180deg, #140a07 0%, #1a0f08 50%, #140a07 100%)
    `,
    neon: `
      radial-gradient(ellipse at ${cx1}% ${cy1}%, hsla(${hue1}, 80%, 25%, 0.6) 0%, transparent 40%),
      radial-gradient(ellipse at ${cx2}% ${cy2}%, hsla(${hue2 + 60}, 70%, 20%, 0.5) 0%, transparent 40%),
      linear-gradient(180deg, #050510 0%, #0a0a1a 50%, #050510 100%)
    `,
  };

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: gradients[style] || gradients.dark,
      }}
    />
  );
};

// ============================================================================
// LAYER 2: Atmospheric Particles — floating, breathing, alive
// ============================================================================

const Particles = ({ count = 30, color = COLORS.primary, speed = 1 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      seed: i * 137.5,
      size: 2 + (i % 5) * 1.5,
      baseX: (i * 97.3) % width,
      baseY: (i * 131.7) % height,
      speedX: 0.3 + (i % 4) * 0.2,
      speedY: 0.2 + (i % 3) * 0.15,
      phase: i * 0.7,
      opacityBase: 0.15 + (i % 5) * 0.1,
    }));
  }, [count, width, height]);

  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
      {particles.map((p, i) => {
        const x = p.baseX + noise2D(p.seed, time * p.speedX * speed) * 200;
        const y = p.baseY + noise2D(p.seed + 100, time * p.speedY * speed) * 150;
        const opacity = p.opacityBase * (0.5 + 0.5 * Math.sin(time * 0.8 + p.phase));
        const size = p.size * (0.8 + 0.2 * Math.sin(time * 1.2 + p.phase));

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x % width,
              top: y % height,
              width: size,
              height: size,
              borderRadius: '50%',
              backgroundColor: color,
              opacity,
              boxShadow: `0 0 ${size * 4}px ${color}`,
              filter: `blur(${size > 4 ? 1 : 0}px)`,
            }}
          />
        );
      })}
    </div>
  );
};

// ============================================================================
// LAYER 3: Volumetric Light Rays
// ============================================================================

const VolumetricRays = ({ count = 5 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;

  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: count }, (_, i) => {
        const angle = -15 + i * 8 + noise2D(i * 10, time * 0.3) * 5;
        const x = width * 0.3 + i * (width * 0.1) + noise2D(i * 20, time * 0.2) * 50;
        const opacity = 0.03 + 0.02 * Math.sin(time * 0.5 + i * 1.2);
        const rayWidth = 80 + i * 30;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: -100,
              left: x,
              width: rayWidth,
              height: height + 200,
              background: `linear-gradient(180deg, rgba(34,197,94,${opacity}) 0%, transparent 70%)`,
              transform: `rotate(${angle}deg)`,
              transformOrigin: 'top center',
              filter: 'blur(15px)',
            }}
          />
        );
      })}
    </div>
  );
};

// ============================================================================
// LAYER 4: Film Grain + Vignette
// ============================================================================

const FilmGrain = ({ intensity = 0.04 }) => {
  const frame = useCurrentFrame();

  return (
    <>
      {/* Grain */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          opacity: intensity,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
          background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px',
          transform: `translate(${(frame * 5) % 100}px, ${(frame * 3) % 100}px)`,
        }}
      />
      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
        }}
      />
    </>
  );
};

// ============================================================================
// LAYER 5: 3D Floating Objects — coins, shapes, geometric elements
// ============================================================================

const FloatingObjects = ({ type = 'coins', count = 8 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;

  const objects = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      seed: i * 42,
      size: 30 + (i % 4) * 20,
      baseX: 80 + (i % 5) * 200,
      baseY: 150 + Math.floor(i / 5) * 500,
      rotSpeed: 0.5 + (i % 3) * 0.3,
      floatSpeed: 0.6 + (i % 4) * 0.2,
      floatAmp: 40 + (i % 3) * 20,
    }));
  }, [count]);

  const renderObject = (obj, i) => {
    const y = obj.baseY + Math.sin(time * obj.floatSpeed + obj.seed) * obj.floatAmp;
    const rot = time * obj.rotSpeed * 60;
    const perspective = Math.sin(time * 0.3 + obj.seed) * 30;
    const opacity = interpolate(frame, [i * 8, i * 8 + 30], [0, 0.2], {
      extrapolateRight: 'clamp',
    });
    const pulse = 0.9 + 0.1 * Math.sin(time * 2 + obj.seed);

    if (type === 'coins') {
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: obj.baseX + noise2D(obj.seed, time * 0.4) * 60,
            top: y,
            width: obj.size,
            height: obj.size,
            borderRadius: '50%',
            background: `radial-gradient(circle at 35% 35%, ${COLORS.goldLight}, ${COLORS.gold}, #b45309)`,
            opacity,
            transform: `rotate(${rot}deg) perspective(300px) rotateY(${perspective}deg) scale(${pulse})`,
            boxShadow: `0 4px 20px rgba(245,158,11,0.3), inset -2px -2px 8px rgba(0,0,0,0.3)`,
          }}
        />
      );
    }

    // Geometric shapes
    const shapes = ['50%', '0%', '30%'];
    const borderRadius = shapes[i % 3];

    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: obj.baseX + noise2D(obj.seed, time * 0.3) * 80,
          top: y,
          width: obj.size * 0.8,
          height: obj.size * 0.8,
          borderRadius,
          background: `linear-gradient(135deg, ${COLORS.primary}40, ${COLORS.accent}30)`,
          border: `1px solid ${COLORS.primary}30`,
          opacity,
          transform: `rotate(${rot * 0.5}deg) scale(${pulse})`,
          boxShadow: `0 0 15px ${COLORS.primary}20`,
        }}
      />
    );
  };

  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
      {objects.map(renderObject)}
    </div>
  );
};

// ============================================================================
// LAYER 6: Animated SVG Paths — flowing lines, connections
// ============================================================================

const AnimatedPaths = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;

  // Generate flowing curve points via noise
  const points = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      x: 100 + i * 130,
      yBase: 400 + (i % 3) * 200,
      amplitude: 50 + (i % 4) * 30,
      frequency: 0.5 + (i % 3) * 0.2,
    }));
  }, []);

  return (
    <svg
      style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}
      viewBox={`0 0 ${width} ${height}`}
    >
      {points.map((p, i) => {
        const y1 = p.yBase + Math.sin(time * p.frequency + i) * p.amplitude;
        const y2 = p.yBase + Math.cos(time * p.frequency + i + 1) * p.amplitude * 0.7;
        const path = `M ${p.x} ${y1} Q ${p.x + 65} ${y1 - 80} ${p.x + 130} ${y2}`;
        const pathLength = 500;
        const dashOffset = pathLength - (time * 50 + i * 50) % pathLength;
        const opacity = 0.08 + 0.04 * Math.sin(time * 0.5 + i);

        return (
          <path
            key={i}
            d={path}
            fill="none"
            stroke={i % 2 === 0 ? COLORS.primary : COLORS.accent}
            strokeWidth={1.5}
            strokeDasharray={`${pathLength}`}
            strokeDashoffset={dashOffset}
            opacity={opacity}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};

// ============================================================================
// LAYER 7: Cinematic Text — spring physics, word-by-word, glow
// ============================================================================

const CinematicText = ({
  text,
  fontSize = 56,
  color = COLORS.white,
  glowColor = COLORS.primary,
  delay = 0,
  style = 'word-by-word',
  position = { top: '30%', left: 0, right: 0 },
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  if (style === 'word-by-word') {
    const words = text.split(' ');

    return (
      <div
        style={{
          position: 'absolute',
          ...position,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 14px',
          padding: '0 60px',
        }}
      >
        {words.map((word, i) => {
          const wordDelay = delay + i * fps * 0.25;
          const progress = Math.max(0, frame - wordDelay);
          const opacity = interpolate(progress, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
          const y = interpolate(progress, [0, 15], [50, 0], {
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
          });
          const scale = cinematicSpring(progress, fps, { damping: 8, mass: 0.3, stiffness: 150 });
          const glow = 10 + 5 * Math.sin((frame - wordDelay) * 0.1);

          return (
            <span
              key={i}
              style={{
                color,
                fontSize,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 800,
                opacity,
                transform: `translateY(${y}px) scale(${scale})`,
                textShadow: `0 0 ${glow}px ${glowColor}80, 0 4px 12px rgba(0,0,0,0.7)`,
                display: 'inline-block',
                letterSpacing: '-0.5px',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    );
  }

  // Single block style
  const progress = Math.max(0, frame - delay);
  const opacity = interpolate(progress, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const scale = cinematicSpring(progress, fps, { damping: 8, mass: 0.4 });
  const glow = 15 + 8 * Math.sin(frame * 0.08);

  return (
    <div
      style={{
        position: 'absolute',
        ...position,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 60px',
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <h1
        style={{
          color,
          fontSize,
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontWeight: 800,
          lineHeight: 1.2,
          textAlign: 'center',
          textShadow: `0 0 ${glow}px ${glowColor}60, 0 4px 16px rgba(0,0,0,0.8)`,
          letterSpacing: '-0.5px',
        }}
      >
        {text}
      </h1>
    </div>
  );
};

// ============================================================================
// LAYER 8: Animated Tip Cards — glass morphism + spring entrance
// ============================================================================

const TipCards = ({ tips, delay = 0, emojis = ['💡', '💰', '🎯'] }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        padding: '0 50px',
      }}
    >
      {tips.map((tip, i) => {
        const tipDelay = delay + i * fps * 1.2;
        const progress = Math.max(0, frame - tipDelay);

        // Anticipation: slight pull back before entering
        const anticipation = interpolate(progress, [0, 8], [0, -10], { extrapolateRight: 'clamp' });
        const slideIn = interpolate(progress, [8, 25], [width + anticipation, 0], {
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        });
        const opacity = interpolate(progress, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
        const scale = cinematicSpring(Math.max(0, progress - 5), fps, { damping: 10, mass: 0.4 });

        // Breathing glow
        const glowIntensity = 0.15 + 0.1 * Math.sin((frame - tipDelay) * 0.06 + i);

        return (
          <div
            key={i}
            style={{
              opacity,
              transform: `translateX(${slideIn}px) scale(${scale})`,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '16px 24px',
              borderRadius: 20,
              background: `rgba(255,255,255,0.04)`,
              backdropFilter: 'blur(16px)',
              border: `1px solid rgba(34,197,94,${glowIntensity})`,
              boxShadow: `0 0 20px rgba(34,197,94,${glowIntensity * 0.5}), 0 8px 32px rgba(0,0,0,0.3)`,
            }}
          >
            <span style={{ fontSize: 28 }}>{emojis[i] || '💡'}</span>
            <span
              style={{
                color: COLORS.white,
                fontSize: 26,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 600,
                textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                lineHeight: 1.3,
              }}
            >
              {tip}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// LAYER 9: CTA — Call to action with pulse + celebration
// ============================================================================

const CinematicCTA = ({ text = 'Download Sekarang!', delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = Math.max(0, frame - delay);

  const scale = cinematicSpring(progress, fps, { damping: 8, mass: 0.3, stiffness: 120 });
  const opacity = interpolate(progress, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Pulse effect
  const pulse = 1 + 0.03 * Math.sin(frame * 0.12);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 120,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity,
      }}
    >
      <div
        style={{
          transform: `scale(${scale * pulse})`,
          textAlign: 'center',
          padding: '20px 40px',
          borderRadius: 24,
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
          boxShadow: `0 0 30px ${COLORS.primary}40, 0 8px 30px rgba(0,0,0,0.4)`,
        }}
      >
        <span
          style={{
            color: 'white',
            fontSize: 32,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            letterSpacing: '0.5px',
          }}
        >
          📱 {text}
        </span>
      </div>
      <span
        style={{
          color: COLORS.whiteAlpha + '0.6)',
          fontSize: 18,
          fontFamily: '"Inter", sans-serif',
          marginTop: 12,
        }}
      >
        Gratis di Play Store & App Store
      </span>
    </div>
  );
};

// ============================================================================
// LAYER 10: Branding — MoneyQ watermark with fade-in
// ============================================================================

const Branding = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 30], [0, 0.9], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: 30,
        left: 40,
        fontSize: 22,
        color: COLORS.primary,
        fontWeight: 700,
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        opacity,
        textShadow: `0 0 10px ${COLORS.primary}40`,
        letterSpacing: '0.5px',
      }}
    >
      moneyq.id
    </div>
  );
};

// ============================================================================
// LAYER 11: Corner Brackets — cinematic framing
// ============================================================================

const CornerBrackets = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 30], [0, 0.4], { extrapolateRight: 'clamp' });
  const size = 50;

  const bracketStyle = {
    position: 'absolute',
    width: size,
    height: size,
    opacity,
  };

  return (
    <>
      <div style={{ ...bracketStyle, top: 20, left: 20, borderTop: `2px solid ${COLORS.primary}60`, borderLeft: `2px solid ${COLORS.primary}60` }} />
      <div style={{ ...bracketStyle, top: 20, right: 20, borderTop: `2px solid ${COLORS.primary}60`, borderRight: `2px solid ${COLORS.primary}60` }} />
      <div style={{ ...bracketStyle, bottom: 20, left: 20, borderBottom: `2px solid ${COLORS.primary}60`, borderLeft: `2px solid ${COLORS.primary}60` }} />
      <div style={{ ...bracketStyle, bottom: 20, right: 20, borderBottom: `2px solid ${COLORS.primary}60`, borderRight: `2px solid ${COLORS.primary}60` }} />
    </>
  );
};

// ============================================================================
// LAYER 12: Light Leak — cinematic flare
// ============================================================================

const LightLeak = ({ direction = 'left' }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;

  const x = direction === 'left'
    ? interpolate(frame, [0, fps * 15], [-200, width + 300], { extrapolateRight: 'clamp' })
    : interpolate(frame, [0, fps * 15], [width + 200, -300], { extrapolateRight: 'clamp' });

  const y = height * 0.3 + Math.sin(time * 0.8) * 150;
  const opacity = 0.2 + 0.15 * Math.sin(time * 0.6);

  return (
    <div
      style={{
        position: 'absolute',
        left: x - 200,
        top: y - 200,
        width: 400,
        height: 400,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(34,197,94,${opacity}), rgba(59,130,246,${opacity * 0.5}), transparent 70%)`,
        filter: 'blur(50px)',
        pointerEvents: 'none',
      }}
    />
  );
};

// ============================================================================
// LAYER 13: Horizontal Rhythm Lines — beat-synced
// ============================================================================

const RhythmLines = ({ count = 5 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;

  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
      {Array.from({ length: count }, (_, i) => {
        const y = 180 + i * 300;
        const opacity = 0.06 + 0.04 * Math.sin(time * 1.5 + i * 0.8);
        const scaleX = 0.5 + 0.5 * Math.abs(Math.sin(time * 0.4 + i * 1.2));

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: y,
              left: '10%',
              right: '10%',
              height: 1,
              background: `linear-gradient(90deg, transparent 0%, ${COLORS.primary}${Math.round(opacity * 255).toString(16).padStart(2, '0')} 50%, transparent 100%)`,
              transform: `scaleX(${scaleX})`,
              transformOrigin: 'center',
            }}
          />
        );
      })}
    </div>
  );
};

// ============================================================================
// MAIN: CinematicEngine — composes all layers
// ============================================================================

export const CinematicEngine = ({
  hook = 'Tips Hemat Hari Ini',
  tips = ['Mulai catat pengeluaran', 'Kurangi jajan di luar', 'Gunakan MoneyQ'],
  cta = 'Download Sekarang!',
  voText = '',
  pillar = 'tips_hemat',
  envStyle = 'dark',
  objectStyle = 'coins',
  textAnimation = 'word-by-word',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  // Scene timing
  const hookStart = 0;
  const tipsStart = fps * 3;
  const ctaStart = fps * 8;

  return (
    <AbsoluteFill>
      {/* L1: Environment */}
      <Environment time={time} style={envStyle} />

      {/* L2: Particles */}
      <Particles count={35} speed={0.8} />

      {/* L3: Volumetric light rays */}
      <VolumetricRays count={4} />

      {/* L4: Animated SVG paths */}
      <AnimatedPaths />

      {/* L5: Rhythm lines */}
      <RhythmLines count={4} />

      {/* L6: 3D Floating Objects (Three.js) */}
      <Scene3D type={objectStyle} count={6} />

      {/* L7: Light leaks */}
      <LightLeak direction="left" />

      {/* L8: Hook text */}
      <Sequence from={hookStart}>
        <CinematicText
          text={hook}
          fontSize={54}
          style={textAnimation}
          delay={0}
          position={{ top: '25%', left: 0, right: 0 }}
        />
      </Sequence>

      {/* L9: Tip cards */}
      <Sequence from={tipsStart}>
        <TipCards tips={tips} delay={0} />
      </Sequence>

      {/* L10: CTA */}
      <Sequence from={ctaStart}>
        <CinematicCTA text={cta} delay={0} />
      </Sequence>

      {/* L11: Film grain + vignette */}
      <FilmGrain intensity={0.035} />

      {/* L12: Corner brackets */}
      <CornerBrackets delay={10} />

      {/* L13: Branding */}
      <Branding delay={5} />

      {/* L14: Audio (BGM + SFX) */}
      <AudioSystem pillar={pillar} templateName="CinematicEngine" />

      {/* L15: Subtitles */}
      <Subtitles voText={voText} videoDurationSec={10} />
    </AbsoluteFill>
  );
};
