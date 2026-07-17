// ChallengePro.jsx — Premium challenge template with transitions, Lottie, effects
// 3 Scenes: Hook → Challenge → Prize/CTA
// Upgraded from basic Challenge with DailyTipPro-level quality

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
// Scene 1: Hook — Energetic entrance with rocket
// ---------------------------------------------------------------------------

const SceneHook = ({ hook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hookScale = spring({
    frame,
    fps,
    config: { damping: 8, mass: 0.4, stiffness: 120 },
  });

  const hookOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Energetic glow
  const glowIntensity = interpolate(
    frame,
    [0, 20, 40],
    [0, 30, 15],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        display: 'flex',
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
          background: 'radial-gradient(circle at 50% 40%, rgba(6,181,165,0.18) 0%, transparent 60%)',
          opacity: hookOpacity,
        }}
      />

      {/* Lottie rocket */}
      <LottieAnimation
        name="rocket-launch"
        delay={0.3}
        size={350}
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
            fontSize: 52,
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
// Scene 2: Challenge — Card reveal with progress visual
// ---------------------------------------------------------------------------

const SceneChallenge = ({ challenge }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // Card entrance
  const cardScale = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 80 },
  });

  const cardOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Progress bar animation
  const progressWidth = interpolate(frame, [30, fps * 4], [0, 100], {
    extrapolateRight: 'clamp',
  });

  // Day counter
  const dayCount = Math.min(7, Math.floor(interpolate(frame, [20, fps * 4], [0, 7], {
    extrapolateRight: 'clamp',
  })));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 50px',
      }}
    >
      {/* Background accent */}
      <div
        style={{
          position: 'absolute',
          bottom: -80,
          left: -80,
          width: 350,
          height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,181,165,0.12), transparent)',
        }}
      />

      {/* Lottie coin */}
      <LottieAnimation
        name="coin-spin"
        delay={0}
        size={140}
        style={{ position: 'absolute', top: 140, right: 50 }}
      />

      {/* Challenge card */}
      <div
        style={{
          transform: `scale(${cardScale})`,
          opacity: cardOpacity,
          backgroundColor: 'rgba(6,181,165,0.08)',
          borderRadius: 20,
          padding: '32px 28px',
          border: '2px solid rgba(6,181,165,0.3)',
          backdropFilter: 'blur(8px)',
          width: '100%',
          maxWidth: 900,
        }}
      >
        {/* Label */}
        <div
          style={{
            display: 'inline-block',
            padding: '6px 16px',
            borderRadius: 8,
            backgroundColor: 'rgba(6,181,165,0.15)',
            marginBottom: 16,
          }}
        >
          <span
            style={{
              color: '#06B5A5',
              fontSize: 18,
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 700,
            }}
          >
            TANTANGAN 7 HARI
          </span>
        </div>

        {/* Challenge text */}
        <p
          style={{
            color: 'white',
            fontSize: 32,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 600,
            lineHeight: 1.3,
            margin: '0 0 24px 0',
          }}
        >
          {challenge}
        </p>

        {/* Progress bar */}
        <div
          style={{
            width: '100%',
            height: 12,
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: 6,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressWidth}%`,
              height: '100%',
              backgroundColor: '#06B5A5',
              borderRadius: 6,
              transition: 'width 0.3s ease',
            }}
          />
        </div>

        {/* Day indicators */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 12,
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7].map((day) => (
            <div
              key={day}
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: day <= dayCount ? '#06B5A5' : 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  color: day <= dayCount ? 'white' : '#64748b',
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                }}
              >
                {day}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 3: Prize + CTA — Celebration
// ---------------------------------------------------------------------------

const ScenePrizeCTA = ({ prize }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prizeScale = spring({
    frame,
    fps,
    config: { damping: 8, mass: 0.3, stiffness: 80 },
  });

  const prizeOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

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
      {/* Lottie celebration */}
      <LottieAnimation
        name="congratulations"
        delay={0}
        size={280}
        style={{ marginBottom: 30 }}
      />

      {/* Prize label */}
      <div
        style={{
          transform: `scale(${prizeScale})`,
          opacity: prizeOpacity,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            color: '#FFD166',
            fontSize: 22,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 600,
            display: 'block',
            marginBottom: 8,
          }}
        >
          HADIAH
        </span>
        <h2
          style={{
            color: 'white',
            fontSize: 44,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            margin: 0,
          }}
        >
          {prize}
        </h2>
      </div>

      {/* CTA */}
      <div
        style={{
          marginTop: 40,
          opacity: ctaOpacity,
          textAlign: 'center',
        }}
      >
        <p
          style={{
            color: '#06B5A5',
            fontSize: 28,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 700,
          }}
        >
          Download MoneyQ & Ikuti Tantangannya!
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
// Main ChallengePro component
// ---------------------------------------------------------------------------

export const ChallengePro = ({
  hook = 'Ikuti Tantangan 7 Hari!',
  challenge = 'Catat semua pengeluaran harianmu',
  prize = 'E-wallet Rp50.000',
  steps = [],
  voText = '',
  pillar = 'challenge',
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
          <SceneChallenge challenge={challenge} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-bottom' })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        <TransitionSeries.Sequence durationInFrames={scene3Duration}>
          <ScenePrizeCTA prize={prize} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <AudioSystem pillar={pillar} templateName="Challenge" />
      <Subtitles voText={voText} videoDurationSec={15} segments={segments} />
    </AbsoluteFill>
  );
};
