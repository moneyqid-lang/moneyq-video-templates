// GenerativeShowcase.jsx — Showcase berbagai visual style generatif
// Setiap style menggunakan Remotion resources secara maksimal
// Tanpa Pexels footage — 100% procedurally generated

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Sequence,
} from 'remotion';
import { noise2D } from '@remotion/noise';
import { LottieAnimation } from '../components/LottieAnimation.jsx';
import { AudioSystem } from '../components/AudioSystem.jsx';
import { Subtitles } from '../components/Subtitles.jsx';

// ============================================================================
// STYLE 1: FINANCE FLOW — Gradient mesh + 3D floating elements + noise waves
// ============================================================================

export const FinanceFlow = ({ hook = 'Tips Hemat', tips = [], voText = '', pillar = 'tips_hemat' }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Animated gradient mesh — colors shift over time
  const hue1 = interpolate(frame, [0, fps * 15], [140, 180], { extrapolateRight: 'clamp' });
  const hue2 = interpolate(frame, [0, fps * 15], [160, 200], { extrapolateRight: 'clamp' });

  // Noise-based organic movement (noise2D returns -1..1, scale to pixel range)
  const noiseX = noise2D(42, frame * 0.01, 0) * 30;
  const noiseY = noise2D(43, frame * 0.008, 0) * 20;

  // Floating elements animation
  const floatY = (seed, speed, amp) =>
    Math.sin((frame * speed) / fps + seed) * amp;

  // Text animations
  const hookScale = spring({ frame, fps, config: { damping: 8, mass: 0.4, stiffness: 100 } });
  const hookOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      {/* Gradient mesh background */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(ellipse at ${30 + noiseX}% ${40 + noiseY}%, hsla(${hue1}, 60%, 20%, 1) 0%, transparent 50%),
            radial-gradient(ellipse at ${70 - noiseX}% ${60 - noiseY}%, hsla(${hue2}, 50%, 15%, 1) 0%, transparent 50%),
            linear-gradient(135deg, #0a1628 0%, #0f2847 50%, #0a1628 100%)
          `,
          transition: 'background 0.3s',
        }}
      />

      {/* Noise texture overlay */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          opacity: 0.06,
          background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px',
          mixBlendMode: 'overlay',
        }}
      />

      {/* Floating 3D-style circles (coins) */}
      {[...Array(8)].map((_, i) => {
        const size = 40 + i * 15;
        const x = 80 + (i % 4) * 250;
        const baseY = 200 + Math.floor(i / 4) * 600;
        const y = baseY + floatY(i * 1.7, 0.8 + i * 0.1, 50 + i * 10);
        const opacity = interpolate(frame, [i * 10, i * 10 + 30], [0, 0.15], {
          extrapolateRight: 'clamp',
        });
        const rotation = frame * (0.5 + i * 0.2);

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, #4ade80, #16a34a, #065f46)`,
              opacity,
              transform: `rotate(${rotation}deg) perspective(200px) rotateY(${Math.sin(frame * 0.03 + i) * 30}deg)`,
              boxShadow: '0 4px 20px rgba(34,197,94,0.3)',
            }}
          />
        );
      })}

      {/* Glowing orbs */}
      {[...Array(5)].map((_, i) => {
        const x = 100 + i * 200;
        const y = 300 + floatY(i * 2.3, 0.5 + i * 0.15, 80);
        const size = 100 + i * 30;
        const pulse = interpolate(
          (frame + i * 20) % (fps * 2),
          [0, fps, fps * 2],
          [0.3, 0.6, 0.3],
          { extrapolateRight: 'clamp' }
        );

        return (
          <div
            key={`orb-${i}`}
            style={{
              position: 'absolute',
              left: x - size / 2,
              top: y - size / 2,
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(34,197,94,${pulse}), transparent 70%)`,
              filter: 'blur(20px)',
            }}
          />
        );
      })}

      {/* Hook text */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          padding: '0 60px',
          transform: `scale(${hookScale})`,
          opacity: hookOpacity,
        }}
      >
        <h1
          style={{
            color: 'white',
            fontSize: 56,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.2,
            textAlign: 'center',
            textShadow: '0 0 30px rgba(34,197,94,0.6), 0 4px 12px rgba(0,0,0,0.7)',
          }}
        >
          {hook}
        </h1>
      </div>

      {/* Tips with staggered animation */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          padding: '0 60px',
        }}
      >
        {tips.map((tip, i) => {
          const delay = fps * 2 + i * fps * 1.2;
          const progress = Math.max(0, frame - delay);
          const opacity = interpolate(progress, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
          const x = interpolate(progress, [0, 20], [width, 0], {
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          const scale = spring({ frame: progress, fps, config: { damping: 12, mass: 0.5 } });

          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `translateX(${x}px) scale(${scale})`,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                backgroundColor: 'rgba(0,0,0,0.4)',
                borderRadius: 20,
                padding: '18px 28px',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(34,197,94,0.2)',
              }}
            >
              <span style={{ fontSize: 32 }}>{['💡', '💰', '🎯'][i]}</span>
              <span
                style={{
                  color: 'white',
                  fontSize: 30,
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontWeight: 600,
                  textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                }}
              >
                {tip}
              </span>
            </div>
          );
        })}
      </div>

      {/* Branding */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 40,
          fontSize: 22,
          color: '#22c55e',
          fontWeight: 700,
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          opacity: interpolate(frame, [0, 30], [0, 0.9], { extrapolateRight: 'clamp' }),
        }}
      >
        moneyq.id
      </div>

      {/* Audio: BGM + SFX */}
      <AudioSystem pillar={pillar} templateName="FinanceFlow" />

      {/* Subtitles synced with VO */}
      <Subtitles voText={voText} videoDurationSec={10} />
    </AbsoluteFill>
  );
};

// ============================================================================
// STYLE 2: NEON TIPS — Dark bg + neon glow + light leaks + particle trails
// ============================================================================

export const NeonTips = ({ hook = 'Fakta Keuangan', tips = [], voText = '', pillar = 'fakta_finansial' }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Neon pulse effect
  const neonPulse = interpolate(
    frame % (fps * 0.8),
    [0, fps * 0.4, fps * 0.8],
    [0.6, 1, 0.6],
    { extrapolateRight: 'clamp' }
  );

  // Light leak position
  const leakX = interpolate(frame, [0, fps * 15], [-200, width + 200], {
    extrapolateRight: 'clamp',
  });
  const leakY = height * 0.3 + Math.sin(frame * 0.05) * 100;

  // Text animations
  const hookScale = spring({ frame, fps, config: { damping: 6, mass: 0.3, stiffness: 120 } });
  const hookOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Scanline effect
  const scanlineY = (frame * 3) % height;

  return (
    <AbsoluteFill>
      {/* Deep dark background */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(180deg, #0a0a0f 0%, #0d0d1a 50%, #0a0a0f 100%)',
        }}
      />

      {/* Grid pattern */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backgroundImage: `
            linear-gradient(rgba(34,197,94,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,197,94,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          opacity: 0.5,
        }}
      />

      {/* Moving light leak */}
      <div
        style={{
          position: 'absolute',
          left: leakX - 150,
          top: leakY - 150,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.3), rgba(59,130,246,0.1), transparent 70%)',
          filter: 'blur(40px)',
          opacity: 0.7,
        }}
      />

      {/* Second light leak (opposite direction) */}
      <div
        style={{
          position: 'absolute',
          right: leakX - 100,
          top: height - leakY - 100,
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.2), rgba(59,130,246,0.1), transparent 70%)',
          filter: 'blur(35px)',
          opacity: 0.5,
        }}
      />

      {/* Scanline effect */}
      <div
        style={{
          position: 'absolute',
          top: scanlineY,
          left: 0,
          right: 0,
          height: 2,
          background: 'linear-gradient(90deg, transparent, rgba(34,197,94,0.3), transparent)',
          opacity: 0.4,
        }}
      />

      {/* Particle dots */}
      {[...Array(20)].map((_, i) => {
        const x = (i * 97 + frame * (0.3 + i * 0.05)) % width;
        const y = (i * 131 + frame * (0.2 + i * 0.03)) % height;
        const size = 2 + (i % 3);
        const opacity = interpolate(
          (frame + i * 15) % (fps * 3),
          [0, fps * 1.5, fps * 3],
          [0, 0.6, 0],
          { extrapolateRight: 'clamp' }
        );

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              backgroundColor: i % 2 === 0 ? '#22c55e' : '#3b82f6',
              opacity,
              boxShadow: `0 0 ${size * 3}px ${i % 2 === 0 ? '#22c55e' : '#3b82f6'}`,
            }}
          />
        );
      })}

      {/* Hook text with neon glow */}
      <div
        style={{
          position: 'absolute',
          top: '28%',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          padding: '0 60px',
          transform: `scale(${hookScale})`,
          opacity: hookOpacity,
        }}
      >
        <h1
          style={{
            color: '#22c55e',
            fontSize: 52,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.2,
            textAlign: 'center',
            textShadow: `
              0 0 ${10 * neonPulse}px #22c55e,
              0 0 ${20 * neonPulse}px #22c55e,
              0 0 ${40 * neonPulse}px rgba(34,197,94,0.5),
              0 0 ${80 * neonPulse}px rgba(34,197,94,0.2)
            `,
            letterSpacing: '2px',
            textTransform: 'uppercase',
          }}
        >
          {hook}
        </h1>
      </div>

      {/* Tips with neon cards */}
      <div
        style={{
          position: 'absolute',
          top: '48%',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          padding: '0 50px',
        }}
      >
        {tips.map((tip, i) => {
          const delay = fps * 1.5 + i * fps;
          const progress = Math.max(0, frame - delay);
          const opacity = interpolate(progress, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
          const scale = spring({ frame: progress, fps, config: { damping: 10, mass: 0.4 } });

          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `scale(${scale})`,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '16px 24px',
                borderRadius: 16,
                background: 'rgba(34,197,94,0.08)',
                border: '1px solid rgba(34,197,94,0.25)',
                boxShadow: '0 0 15px rgba(34,197,94,0.1), inset 0 0 15px rgba(34,197,94,0.05)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span style={{ fontSize: 28, filter: `brightness(${0.8 + neonPulse * 0.4})` }}>
                {['⚡', '🔥', '💎'][i]}
              </span>
              <span
                style={{
                  color: 'white',
                  fontSize: 28,
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontWeight: 600,
                  textShadow: '0 0 8px rgba(34,197,94,0.3)',
                }}
              >
                {tip}
              </span>
            </div>
          );
        })}
      </div>

      {/* Corner decoration — L */}
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          width: 60,
          height: 60,
          borderTop: '2px solid rgba(34,197,94,0.4)',
          borderLeft: '2px solid rgba(34,197,94,0.4)',
          opacity: interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          right: 20,
          width: 60,
          height: 60,
          borderBottom: '2px solid rgba(34,197,94,0.4)',
          borderRight: '2px solid rgba(34,197,94,0.4)',
          opacity: interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      />

      {/* Branding */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 90,
          fontSize: 20,
          color: '#22c55e',
          fontWeight: 700,
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          opacity: interpolate(frame, [0, 30], [0, 0.8], { extrapolateRight: 'clamp' }),
          textShadow: '0 0 10px rgba(34,197,94,0.5)',
          letterSpacing: '3px',
          textTransform: 'uppercase',
        }}
      >
        moneyq.id
      </div>

      {/* Audio: BGM + SFX */}
      <AudioSystem pillar={pillar} templateName="NeonTips" />

      {/* Subtitles synced with VO */}
      <Subtitles voText={voText} videoDurationSec={10} />
    </AbsoluteFill>
  );
};

// ============================================================================
// STYLE 3: KINETIC TYPOGRAPHY — Bold text animations + rhythm + beats
// ============================================================================

// ============================================================================
// KINETIC TYPOGRAPHY — Scene-based dengan Lottie Dominan
//
// Setiap scene punya:
// - Background gradient berbeda (transisi smooth)
// - Lottie animation besar (300-400px) sebagai visual utama
// - Text typography per-kata dengan animasi
// ============================================================================

// Scene definitions — background + Lottie + layout (each scene different color)
const SCENES = [
  {
    id: 'hook',
    bgFrom: '#0a1628',
    bgTo: '#0d2b3e',
    accent: '#06B5A5', // Scene1: Teal/Mint Blue
    lottie: 'wallet-save',
    lottieSize: 380,
    lottiePos: { bottom: 80, left: '50%', transform: 'translateX(-50%)' },
    lottieOpacity: 0.6,
  },
  {
    id: 'tip1',
    bgFrom: '#1a1a2e',
    bgTo: '#2d1b4e',
    accent: '#FFD166', // Scene2: Warm Yellow
    lottie: 'coin-spin',
    lottieSize: 350,
    lottiePos: { top: 60, right: -30 },
    lottieOpacity: 0.7,
  },
  {
    id: 'tip2',
    bgFrom: '#0a2e1a',
    bgTo: '#1a4e2d',
    accent: '#22C55E', // Scene3: Green
    lottie: 'rocket-launch',
    lottieSize: 350,
    lottiePos: { bottom: 100, left: -20 },
    lottieOpacity: 0.7,
  },
  {
    id: 'tip3',
    bgFrom: '#2e1a0a',
    bgTo: '#4e2d1a',
    accent: '#FFFFFF', // Scene4: White
    lottie: 'star-burst',
    lottieSize: 380,
    lottiePos: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
    lottieOpacity: 0.5,
  },
  {
    id: 'cta',
    bgFrom: '#0a1628',
    bgTo: '#0d2b3e',
    accent: '#06B5A5', // Scene5: Back to Teal
    lottie: 'success-check',
    lottieSize: 300,
    lottiePos: { top: 100, left: '50%', transform: 'translateX(-50%)' },
    lottieOpacity: 0.8,
  },
];

// Word-by-word text component — dynamic entry + exit + breathing
const WordByWordText = ({ text, fontSize = 56, color = 'white', delay = 0, accentColor, sceneDuration = 60 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');
  const wordDelay = Math.floor(fps * 0.22); // stagger per word

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '10px 14px',
        padding: '0 50px',
      }}
    >
      {words.map((word, i) => {
        const entryFrame = delay + i * wordDelay;
        const progress = Math.max(0, frame - entryFrame);

        // === ENTRY ANIMATION ===
        // Spring with overshoot + rotation
        const entryScale = spring({
          frame: progress,
          fps,
          config: { damping: 6, mass: 0.25, stiffness: 180 },
        });

        // Slide from random direction (alternating)
        const entryDirection = i % 3; // 0=bottom, 1=left, 2=right
        const entryDistance = 80;
        const entryY = entryDirection === 0
          ? interpolate(progress, [0, 12], [entryDistance, 0], { extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) })
          : 0;
        const entryX = entryDirection === 1
          ? interpolate(progress, [0, 12], [-entryDistance, 0], { extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) })
          : entryDirection === 2
            ? interpolate(progress, [0, 12], [entryDistance, 0], { extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) })
            : 0;

        // Rotation on entry (slight tilt)
        const entryRotation = interpolate(progress, [0, 10], [entryDirection === 1 ? -8 : entryDirection === 2 ? 8 : 0, 0], {
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        });

        // Opacity entry
        const entryOpacity = interpolate(progress, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

        // === BREATHING (while visible) ===
        const breathe = 1 + 0.015 * Math.sin((frame - entryFrame) * 0.15);

        // Combined transforms
        const finalScale = entryScale * breathe;
        const finalOpacity = entryOpacity;

        // Glow pulse
        const glowIntensity = 12 + 8 * Math.sin((frame - entryFrame) * 0.12);

        return (
          <span
            key={i}
            style={{
              color: i === 0 ? accentColor : color,
              fontSize: i === 0 ? fontSize + 6 : fontSize,
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 900,
              opacity: finalOpacity,
              transform: `translateX(${entryX}px) translateY(${entryY}px) scale(${finalScale}) rotate(${entryRotation}deg)`,
              textShadow: `0 0 ${glowIntensity}px ${accentColor}60, 0 4px 12px rgba(0,0,0,0.7)`,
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
};

// Single scene component
const KineticScene = ({ scene, text, textDelay = 0, number, lottieDelay = 0, sceneDuration = 60, sceneStart = 0 }) => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Local frame — relative to scene start
  const frame = Math.max(0, globalFrame - sceneStart);

  return (
    <AbsoluteFill>
      {/* Animated gradient background */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `linear-gradient(135deg, ${scene.bgFrom} 0%, ${scene.bgTo} 100%)`,
        }}
      />

      {/* Radial glow accent */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `radial-gradient(ellipse at 50% 50%, ${scene.accent}15 0%, transparent 60%)`,
        }}
      />

      {/* DOMINANT Lottie animation — primary visual */}
      <div
        style={{
          position: 'absolute',
          ...scene.lottiePos,
          width: scene.lottieSize,
          height: scene.lottieSize,
          opacity: scene.lottieOpacity,
          pointerEvents: 'none',
        }}
      >
        <LottieAnimation
          name={scene.lottie}
          delay={lottieDelay}
          size={scene.lottieSize}
          loop={true}
        />
      </div>

      {/* Subtle rhythm lines */}
      {[...Array(4)].map((_, i) => {
        const y = 300 + i * 350;
        const lineOpacity = interpolate(
          (frame + i * 15) % (fps * 1.5),
          [0, fps * 0.5, fps * 1.5],
          [0, 0.1, 0],
          { extrapolateRight: 'clamp' }
        );
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: y,
              left: 0,
              right: 0,
              height: 1,
              background: `linear-gradient(90deg, transparent 0%, ${scene.accent}${Math.round(lineOpacity * 255).toString(16).padStart(2, '0')} 50%, transparent 100%)`,
            }}
          />
        );
      })}

      {/* Number badge — dramatic entry with spin + bounce */}
      {number !== undefined && (() => {
        // Entry: spin + scale bounce
        const numEntryScale = spring({
          frame,
          fps,
          config: { damping: 5, mass: 0.3, stiffness: 200 },
        });
        const numRotation = interpolate(frame, [0, 15], [180, 0], {
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        const numOpacity = interpolate(frame, [0, 8], [0, 0.15], { extrapolateRight: 'clamp' });
        const numGlow = 30 + 20 * Math.sin(frame * 0.1);

        return (
          <div
            style={{
              position: 'absolute',
              top: '18%',
              left: '50%',
              fontSize: 140,
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 900,
              color: scene.accent,
              opacity: numOpacity,
              transform: `translateX(-50%) scale(${numEntryScale}) rotate(${numRotation}deg)`,
              textShadow: `0 0 ${numGlow}px ${scene.accent}40`,
            }}
          >
            {number}
          </div>
        );
      })()}

      {/* Text — word by word */}
      <div
        style={{
          position: 'absolute',
          top: number !== undefined ? '35%' : '30%',
          left: 0,
          right: 0,
        }}
      >
        <WordByWordText
          text={text}
          fontSize={number !== undefined ? 42 : 56}
          color="white"
          delay={textDelay}
          accentColor={scene.accent}
          sceneDuration={sceneDuration}
        />
      </div>
    </AbsoluteFill>
  );
};

// Main KineticTypography component — scene timing synced with VO segments
export const KineticTypography = ({ hook = 'Tahukah Kamu?', tips = [], voText = '', pillar = 'edukasi_siklus', segments = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tips array safety
  const tipsArray = Array.isArray(tips)
    ? tips
    : typeof tips === 'string'
      ? (() => { try { return JSON.parse(tips); } catch { return [tips]; } })()
      : ['Mulai catat pengeluaran', 'Kurangi jajan di luar', 'Gunakan MoneyQ'];

  // Scene content
  const scenesContent = [
    { text: hook },
    { text: tipsArray[0] || 'Mulai catat pengeluaran', number: 1 },
    { text: tipsArray[1] || 'Kurangi jajan di luar', number: 2 },
    { text: tipsArray[2] || 'Gunakan MoneyQ', number: 3 },
    { text: 'Download MoneyQ sekarang' },
  ];

  // Use segments timing if available, otherwise fallback to equal distribution
  let sceneTimings;
  if (segments && segments.length >=5) {
    // Use actual VO segment timings
    sceneTimings = segments.map(seg => ({
      startFrame: Math.round(seg.startSec * fps),
      endFrame: Math.round(seg.endSec * fps),
    }));
  } else {
    // Fallback: equal distribution
    const totalFrames = fps *10;
    const sceneDuration = Math.floor(totalFrames /5);
    sceneTimings = Array.from({ length:5 }, (_, i) => ({
      startFrame: i * sceneDuration,
      endFrame: (i +1) * sceneDuration,
    }));
  }

  // Current scene index
  const currentScene = sceneTimings.findIndex(t => frame >= t.startFrame && frame < t.endFrame);
  const activeScene = currentScene >=0 ? currentScene :4; // default to last scene

  return (
    <AbsoluteFill>
      {/* Render ONLY current scene */}
      {SCENES.map((scene, i) => {
        if (i !== activeScene) return null;

        const content = scenesContent[i];
        const timing = sceneTimings[i];
        const sceneStartFrame = timing.startFrame;
        const sceneDurationFrames = timing.endFrame - timing.startFrame;

        // Text delay: small delay after scene starts
        const textDelay = Math.floor(fps *0.15);

        return (
          <div
            key={scene.id}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
            }}
          >
            <KineticScene
              scene={scene}
              text={content.text}
              textDelay={textDelay}
              number={content.number}
              lottieDelay={0}
              sceneDuration={sceneDurationFrames}
              sceneStart={sceneStartFrame}
            />
          </div>
        );
      })}

      {/* Branding — always visible */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 40,
          fontSize: 22,
          color: '#06B5A5',
          fontWeight: 700,
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          opacity: interpolate(frame, [0, 20], [0, 0.9], { extrapolateRight: 'clamp' }),
          textShadow: '0 0 10px rgba(6,181,165,0.3)',
          zIndex: 100,
        }}
      >
        moneyq.id
      </div>

      {/* Audio: BGM + SFX */}
      <AudioSystem pillar={pillar} templateName="KineticTypography" />

      {/* Subtitles synced with VO segments */}
      <Subtitles voText={voText} videoDurationSec={10} segments={segments} />
    </AbsoluteFill>
  );
};
