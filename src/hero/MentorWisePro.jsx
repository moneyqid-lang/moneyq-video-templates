// MentorWisePro.jsx — Premium mentor/quote template with transitions, Lottie, effects
// 3 Scenes: Mentor Intro → Selling Points → CTA
// Upgraded from basic MentorWise with DailyTipPro-level quality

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
// Scene 1: Mentor Intro — Avatar + Name + Tagline
// ---------------------------------------------------------------------------

const SceneMentorIntro = ({ mentorName, tagline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const avatarScale = spring({
    frame,
    fps,
    config: { damping: 8, mass: 0.4, stiffness: 100 },
  });

  const nameOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const taglineOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const taglineSlide = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 14 },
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
      {/* Gradient background */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 30%, rgba(6,181,165,0.12) 0%, transparent 60%)',
        }}
      />

      {/* Lottie star-burst behind */}
      <LottieAnimation
        name="star-burst"
        delay={0.2}
        size={350}
        style={LottiePresets.behind}
      />

      {/* Avatar circle */}
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: '50%',
          backgroundColor: '#06B5A5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${avatarScale})`,
          marginBottom: 24,
          boxShadow: '0 0 40px rgba(6,181,165,0.3)',
        }}
      >
        <span style={{ color: 'white', fontSize: 44, fontWeight: 700, fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
          {mentorName.charAt(0)}
        </span>
      </div>

      {/* Mentor name */}
      <div style={{ opacity: nameOpacity, textAlign: 'center', marginBottom: 20 }}>
        <h1
          style={{
            color: 'white',
            fontSize: 48,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            margin: 0,
          }}
        >
          {mentorName}
        </h1>
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          transform: `translateY(${interpolate(taglineSlide, [0, 1], [30, 0])}px)`,
          textAlign: 'center',
          padding: '0 60px',
        }}
      >
        <span
          style={{
            color: '#94a3b8',
            fontSize: 24,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 400,
            fontStyle: 'italic',
            lineHeight: 1.4,
          }}
        >
          "{tagline}"
        </span>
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
// Scene 2: Selling Points — Staggered glass morphism cards
// ---------------------------------------------------------------------------

const SceneSellingPoints = ({ sellingPoint1, sellingPoint2, sellingPoint3 }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const spDelay = fps * 1.5;

  const spAnimation = (index) => {
    const startFrame = index * spDelay;
    const progress = Math.max(0, frame - startFrame);

    return {
      opacity: interpolate(progress, [0, 15], [0, 1], {
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      }),
      translateX: interpolate(progress, [0, 20], [width * 0.6, 0], {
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

  const points = [sellingPoint1, sellingPoint2, sellingPoint3];
  const icons = ['🎯', '⚡', '📈'];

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
          top: -80,
          right: -80,
          width: 350,
          height: 350,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,181,165,0.1), transparent)',
        }}
      />

      {/* Lottie wallet */}
      <LottieAnimation
        name="wallet-save"
        delay={0}
        size={160}
        style={{ position: 'absolute', top: 120, right: 50 }}
      />

      {points.map((point, index) => {
        const { opacity, translateX, scale } = spAnimation(index);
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
              border: '1px solid rgba(6,181,165,0.2)',
              backdropFilter: 'blur(8px)',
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
              {point}
            </span>
          </div>
        );
      })}

      {/* Lottie success check after all points */}
      {frame > spDelay * 3 && (
        <LottieAnimation
          name="success-check"
          delay={0}
          size={120}
          style={{ position: 'absolute', bottom: 180, right: 50 }}
        />
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 3: CTA — Download prompt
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
        style={{ marginBottom: 30 }}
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
            fontSize: 40,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            marginBottom: 16,
          }}
        >
          Mulai Perjalanan Finansialmu
        </h2>
        <p
          style={{
            color: 'white',
            fontSize: 26,
            fontFamily: 'Inter, sans-serif',
            opacity: 0.9,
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
// Main MentorWisePro component
// ---------------------------------------------------------------------------

export const MentorWisePro = ({
  mentorName = 'MoneyQ Mentor',
  tagline = 'Tips keuangan praktis untuk masa depanmu',
  sellingPoint1 = 'Tips keuangan praktis',
  sellingPoint2 = 'Panduan investasi pemula',
  sellingPoint3 = 'Strategi nabung otomatis',
  voText = '',
  pillar = 'mentor_wise',
  segments = null,
  durationInFrames = 480,
}) => {
  const { fps } = useVideoConfig();

  const scene1Duration = Math.floor(fps * 4.5);
  const scene2Duration = Math.floor(fps * 7);
  const scene3Duration = Math.floor(fps * 4.5);
  const transitionDuration = Math.floor(fps * 0.5);

  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scene1Duration}>
          <SceneMentorIntro mentorName={mentorName} tagline={tagline} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        <TransitionSeries.Sequence durationInFrames={scene2Duration}>
          <SceneSellingPoints
            sellingPoint1={sellingPoint1}
            sellingPoint2={sellingPoint2}
            sellingPoint3={sellingPoint3}
          />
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

      <AudioSystem pillar={pillar} templateName="MentorWise" />
      <Subtitles voText={voText} videoDurationSec={16} segments={segments} />
    </AbsoluteFill>
  );
};
