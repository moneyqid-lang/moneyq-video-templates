// FactBombPro.jsx — Premium fact-based template with transitions, Lottie, effects
// 3 Scenes: Hook → Facts → CTA
// Upgraded from basic FactBomb with DailyTipPro-level quality

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Sequence,
  staticFile,
} from 'remotion';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { AudioSystem } from '../components/AudioSystem.jsx';
import { Subtitles } from '../components/Subtitles.jsx';
import { LottieAnimation, LottiePresets } from '../components/LottieAnimation.jsx';

// ---------------------------------------------------------------------------
// Scene 1: Hook — Dramatic entrance with star-burst
// ---------------------------------------------------------------------------

const SceneHook = ({ hook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hookScale = spring({
    frame,
    fps,
    config: { damping: 8, mass: 0.4, stiffness: 100 },
  });

  const hookOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const glowIntensity = interpolate(
    frame,
    [0, 30, 60],
    [0, 25, 12],
    { extrapolateRight: 'clamp' }
  );

  // Pulse ring animation
  const ringScale = interpolate(frame, [10, 40], [0.5, 1.5], {
    extrapolateRight: 'clamp',
  });
  const ringOpacity = interpolate(frame, [10, 25, 40], [0, 0.3, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Animated gradient background */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 50%, rgba(6,181,165,0.15) 0%, transparent 70%)',
          opacity: hookOpacity,
        }}
      />

      {/* Pulse ring */}
      <div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          border: '2px solid rgba(6,181,165,0.3)',
          transform: `scale(${ringScale})`,
          opacity: ringOpacity,
        }}
      />

      {/* Lottie star-burst behind text */}
      <LottieAnimation
        name="star-burst"
        delay={0.2}
        size={400}
        style={LottiePresets.behind}
      />

      {/* Hook text */}
      <div
        style={{
          transform: `scale(${hookScale})`,
          opacity: hookOpacity,
          textAlign: 'center',
          padding: '0 60px',
        }}
      >
        <h1
          style={{
            color: 'white',
            fontSize: 54,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.2,
            textShadow: `0 0 ${glowIntensity}px rgba(6,181,165,0.8), 0 4px 8px rgba(0,0,0,0.5)`,
          }}
        >
          {hook}
        </h1>
      </div>

      {/* Branding */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 40,
          fontSize: 24,
          color: '#06B5A5',
          fontWeight: 700,
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          opacity: interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        moneyq.id
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 2: Facts — Staggered reveal with numbered cards + Lottie
// ---------------------------------------------------------------------------

const SceneFacts = ({ fact1, fact2, fact3, source }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const factDelay = fps * 1.5;

  const factAnimation = (index) => {
    const startFrame = index * factDelay;
    const progress = Math.max(0, frame - startFrame);

    return {
      opacity: interpolate(progress, [0, 15], [0, 1], {
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      }),
      translateY: interpolate(progress, [0, 20], [80, 0], {
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      }),
      scale: spring({
        frame: progress,
        fps,
        config: { damping: 12, mass: 0.5 },
      }),
    };
  };

  const facts = [fact1, fact2, fact3];
  const numbers = ['01', '02', '03'];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 50px',
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,181,165,0.1), transparent)',
        }}
      />

      {/* Lottie coin animation */}
      <LottieAnimation
        name="coin-spin"
        delay={0}
        size={160}
        style={{ position: 'absolute', top: 120, right: 50 }}
      />

      {facts.map((fact, index) => {
        const { opacity, translateY, scale } = factAnimation(index);
        return (
          <div
            key={index}
            style={{
              opacity,
              transform: `translateY(${translateY}px) scale(${scale})`,
              marginBottom: 20,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 16,
              backgroundColor: 'rgba(6,181,165,0.06)',
              borderRadius: 16,
              padding: '20px 24px',
              borderLeft: '4px solid #06B5A5',
            }}
          >
            <span
              style={{
                color: '#06B5A5',
                fontSize: 32,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 800,
                flexShrink: 0,
                lineHeight: 1,
              }}
            >
              {numbers[index]}
            </span>
            <span
              style={{
                color: 'white',
                fontSize: 28,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 600,
                lineHeight: 1.3,
                textShadow: '0 2px 4px rgba(0,0,0,0.5)',
              }}
            >
              {fact}
            </span>
          </div>
        );
      })}

      {/* Source attribution */}
      {source && (
        <div
          style={{
            marginTop: 16,
            opacity: interpolate(frame, [factDelay * 3, factDelay * 3 + 20], [0, 0.6], {
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <span
            style={{
              color: '#64748b',
              fontSize: 16,
              fontFamily: 'Inter, sans-serif',
              fontStyle: 'italic',
            }}
          >
            Source: {source}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 3: CTA — Call to action with celebration
// ---------------------------------------------------------------------------

const SceneCTA = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaScale = spring({
    frame,
    fps,
    config: { damping: 10, mass: 0.3, stiffness: 80 },
  });

  const ctaOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Lottie celebration */}
      <LottieAnimation
        name="success-check"
        delay={0}
        size={280}
        style={{ marginBottom: 40 }}
      />

      {/* CTA text */}
      <div
        style={{
          transform: `scale(${ctaScale})`,
          opacity: ctaOpacity,
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            color: '#06B5A5',
            fontSize: 42,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            marginBottom: 16,
          }}
        >
          Download Sekarang!
        </h2>
        <p
          style={{
            color: 'white',
            fontSize: 26,
            fontFamily: 'Inter, sans-serif',
            opacity: 0.9,
          }}
        >
          Gratis di Play Store & App Store
        </p>
      </div>

      {/* CTA bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 100,
          backgroundColor: '#06B5A5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ color: 'white', fontSize: 30, fontWeight: 700, fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
          MoneyQ — Solusi Keuanganmu
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Main FactBombPro component — combines scenes with transitions
// ---------------------------------------------------------------------------

export const FactBombPro = ({
  hook = 'Fakta Keuangan',
  fact1 = 'Hanya 30% orang Indonesia punya dana darurat',
  fact2 = 'Investasi sejak dini bisa tumbuh 10x lipat',
  fact3 = 'Inflasi mengikis nilai uang 3-5% per tahun',
  source = 'OJK 2024',
  voText = '',
  pillar = 'fakta_finansial',
  segments = null,
  durationInFrames = 450,
}) => {
  const { fps } = useVideoConfig();

  const scene1Duration = Math.floor(fps * 4);
  const scene2Duration = Math.floor(fps * 7);
  const scene3Duration = Math.floor(fps * 4);
  const transitionDuration = Math.floor(fps * 0.5);

  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scene1Duration}>
          <SceneHook hook={hook} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        <TransitionSeries.Sequence durationInFrames={scene2Duration}>
          <SceneFacts fact1={fact1} fact2={fact2} fact3={fact3} source={source} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        <TransitionSeries.Sequence durationInFrames={scene3Duration}>
          <SceneCTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <AudioSystem pillar={pillar} templateName="FactBomb" />
      <Subtitles voText={voText} videoDurationSec={15} segments={segments} />
    </AbsoluteFill>
  );
};
