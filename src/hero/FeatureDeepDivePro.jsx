// FeatureDeepDivePro.jsx — Premium feature showcase template with transitions, Lottie
// 3 Scenes: Feature Intro → Benefits → Stat/CTA
// Upgraded from basic FeatureDeepDive with DailyTipPro-level quality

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
// Scene 1: Feature Intro — Badge + Name reveal
// ---------------------------------------------------------------------------

const SceneFeatureIntro = ({ featureName }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const nameScale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 8, mass: 0.4, stiffness: 100 },
  });

  const nameOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const glowIntensity = interpolate(
    frame,
    [20, 40, 60],
    [0, 25, 12],
    { extrapolateRight: 'clamp' }
  );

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
      {/* Gradient background */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 50%, rgba(6,181,165,0.15) 0%, transparent 60%)',
        }}
      />

      {/* Lottie rocket */}
      <LottieAnimation
        name="rocket-launch"
        delay={0.3}
        size={350}
        style={LottiePresets.behind}
      />

      {/* Badge */}
      <div
        style={{
          opacity: badgeOpacity,
          display: 'inline-block',
          padding: '8px 20px',
          borderRadius: 8,
          backgroundColor: 'rgba(6,181,165,0.15)',
          marginBottom: 20,
        }}
      >
        <span
          style={{
            color: '#06B5A5',
            fontSize: 18,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          FITUR UNGGULAN
        </span>
      </div>

      {/* Feature name */}
      <div
        style={{
          transform: `scale(${nameScale})`,
          opacity: nameOpacity,
          textAlign: 'center',
          padding: '0 60px',
        }}
      >
        <h1
          style={{
            color: 'white',
            fontSize: 52,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.2,
            textShadow: `0 0 ${glowIntensity}px rgba(6,181,165,0.8), 0 4px 8px rgba(0,0,0,0.5)`,
          }}
        >
          {featureName}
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
// Scene 2: Benefits — Staggered list with animated icons
// ---------------------------------------------------------------------------

const SceneBenefits = ({ benefit1, benefit2, benefit3 }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const benefitDelay = fps * 1.5;

  const benefitAnimation = (index) => {
    const startFrame = index * benefitDelay;
    const progress = Math.max(0, frame - startFrame);

    return {
      opacity: interpolate(progress, [0, 15], [0, 1], {
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      }),
      translateX: interpolate(progress, [0, 20], [width * 0.5, 0], {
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

  const benefits = [benefit1, benefit2, benefit3];
  const icons = ['✅', '⚡', '📈'];
  const colors = ['#06B5A5', '#FFD166', '#22C55E'];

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
          bottom: -80,
          right: -80,
          width: 350,
          height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,181,165,0.1), transparent)',
        }}
      />

      {/* Lottie coin */}
      <LottieAnimation
        name="coin-spin"
        delay={0}
        size={150}
        style={{ position: 'absolute', top: 130, right: 50 }}
      />

      {benefits.map((benefit, index) => {
        const { opacity, translateX, scale } = benefitAnimation(index);
        return (
          <div
            key={index}
            style={{
              opacity,
              transform: `translateX(${translateX}px) scale(${scale})`,
              marginBottom: 18,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              backgroundColor: 'rgba(6,181,165,0.06)',
              borderRadius: 16,
              padding: '20px 24px',
              borderLeft: `4px solid ${colors[index]}`,
            }}
          >
            <span style={{ fontSize: 28, flexShrink: 0 }}>{icons[index]}</span>
            <span
              style={{
                color: 'white',
                fontSize: 26,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 600,
                lineHeight: 1.3,
              }}
            >
              {benefit}
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 3: Stat Highlight + CTA
// ---------------------------------------------------------------------------

const SceneStatCTA = ({ statLine }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const statScale = spring({
    frame,
    fps,
    config: { damping: 8, mass: 0.3, stiffness: 80 },
  });

  const statOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const glowPulse = interpolate(
    frame,
    [20, 40, 60],
    [1, 1.03, 1],
    { extrapolateRight: 'clamp' }
  );

  const ctaOpacity = interpolate(frame, [fps * 1.5, fps * 1.5 + 15], [0, 1], {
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
      {/* Lottie success */}
      <LottieAnimation
        name="success-check"
        delay={0}
        size={260}
        style={{ marginBottom: 30 }}
      />

      {/* Stat card */}
      {statLine && (
        <div
          style={{
            transform: `scale(${statScale * glowPulse})`,
            opacity: statOpacity,
            padding: '24px 32px',
            borderRadius: 16,
            backgroundColor: 'rgba(6,181,165,0.1)',
            border: '2px solid rgba(6,181,165,0.3)',
            backdropFilter: 'blur(8px)',
            textAlign: 'center',
            margin: '0 50px',
          }}
        >
          <span
            style={{
              color: '#06B5A5',
              fontSize: 28,
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 700,
              lineHeight: 1.3,
            }}
          >
            {statLine}
          </span>
        </div>
      )}

      {/* CTA */}
      <div
        style={{
          marginTop: 30,
          opacity: ctaOpacity,
          textAlign: 'center',
        }}
      >
        <p
          style={{
            color: 'white',
            fontSize: 26,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 600,
          }}
        >
          Download MoneyQ — Gratis!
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
// Main FeatureDeepDivePro component
// ---------------------------------------------------------------------------

export const FeatureDeepDivePro = ({
  featureName = 'Nabung Otomatis',
  benefit1 = 'Potong gaji langsung ke tabungan',
  benefit2 = 'Atur nominal dan jadwal fleksibel',
  benefit3 = 'Lihat progres lewat dashboard',
  statLine = 'Rata-rata pengguna nabung Rp350.000/bulan',
  voText = '',
  pillar = 'feature_deep_dive',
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
          <SceneFeatureIntro featureName={featureName} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        <TransitionSeries.Sequence durationInFrames={scene2Duration}>
          <SceneBenefits benefit1={benefit1} benefit2={benefit2} benefit3={benefit3} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        <TransitionSeries.Sequence durationInFrames={scene3Duration}>
          <SceneStatCTA statLine={statLine} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <AudioSystem pillar={pillar} templateName="FeatureDeepDive" />
      <Subtitles voText={voText} videoDurationSec={15} segments={segments} />
    </AbsoluteFill>
  );
};
