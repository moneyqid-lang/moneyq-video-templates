// DailyTipPro.jsx — Premium template with transitions, light leaks, effects
// Visual setara AI-generated video menggunakan Remotion advanced features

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
// Scene 1: Hook — Dramatic entrance with light leak
// ---------------------------------------------------------------------------

const SceneHook = ({ hook }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Dramatic spring entrance
  const hookScale = spring({
    frame,
    fps,
    config: { damping: 8, mass: 0.4, stiffness: 100 },
  });

  const hookOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Glow pulse effect
  const glowIntensity = interpolate(
    frame,
    [0, 30, 60],
    [0, 20, 10],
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
      {/* Animated gradient background */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at 50% 50%, rgba(34,197,94,0.15) 0%, transparent 70%)`,
          opacity: hookOpacity,
        }}
      />

      {/* Lottie celebration */}
      <LottieAnimation
        name="star-burst"
        delay={0.2}
        size={400}
        style={LottiePresets.behind}
      />

      {/* Hook text with glow */}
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
            fontSize: 56,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.2,
            textShadow: `0 0 ${glowIntensity}px rgba(34,197,94,0.8), 0 4px 8px rgba(0,0,0,0.5)`,
          }}
        >
          {hook}
        </h1>
      </div>

      {/* MoneyQ branding */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 40,
          fontSize: 24,
          color: '#22c55e',
          fontWeight: 700,
          opacity: interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        moneyq.id
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 2: Tips — Staggered reveal with slide animations
// ---------------------------------------------------------------------------

const SceneTips = ({ tip1, tip2, tip3 }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const tipDelay = fps * 1.5; //1.5 seconds between tips

  const tipAnimation = (index) => {
    const startFrame = index * tipDelay;
    const progress = Math.max(0, frame - startFrame);

    return {
      opacity: interpolate(progress, [0, 15], [0, 1], {
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      }),
      translateX: interpolate(progress, [0, 20], [width, 0], {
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

  const tips = [tip1, tip2, tip3];
  const emojis = ['💡', '💡', '💡'];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 60px',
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
          background: 'radial-gradient(circle, rgba(34,197,94,0.1), transparent)',
        }}
      />

      {/* Lottie coin animation */}
      <LottieAnimation
        name="coin-spin"
        delay={0}
        size={150}
        style={{ position: 'absolute', top: 100, right: 60 }}
      />

      {tips.map((tip, index) => {
        const { opacity, translateX, scale } = tipAnimation(index);
        return (
          <div
            key={index}
            style={{
              opacity,
              transform: `translateX(${translateX}px) scale(${scale})`,
              marginBottom: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <span style={{ fontSize: 36 }}>{emojis[index]}</span>
            <span
              style={{
                color: 'white',
                fontSize: 32,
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

      {/* Lottie success check (appears after all tips) */}
      {frame > tipDelay * 3 && (
        <LottieAnimation
          name="success-check"
          delay={0}
          size={120}
          style={{ position: 'absolute', bottom: 200, right: 60 }}
        />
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
        name="congratulations"
        delay={0}
        size={300}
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
            color: '#22c55e',
            fontSize: 42,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            marginBottom: 20,
          }}
        >
          Download Sekarang!
        </h2>
        <p
          style={{
            color: 'white',
            fontSize: 28,
            fontFamily: '"Inter", sans-serif',
            opacity: 0.9,
          }}
        >
          Gratis di Play Store & App Store
        </p>
      </div>

      {/* CTA bar at bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 100,
          backgroundColor: '#22c55e',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ color: 'white', fontSize: 32, fontWeight: 700 }}>
          📱 MoneyQ — Solusi Keuanganmu
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Main DailyTipPro component — combines scenes with transitions
// ---------------------------------------------------------------------------

export const DailyTipPro = ({
  hook,
  tip1,
  tip2,
  tip3,
  voText = '',
  pillar = 'tips_hemat',
  segments = null,
  durationInFrames = 450,
}) => {
  const { fps } = useVideoConfig();

  // Scene durations (in frames)
  const scene1Duration = Math.floor(fps * 4); //4 seconds - Hook
  const scene2Duration = Math.floor(fps * 7); //7 seconds - Tips
  const scene3Duration = Math.floor(fps * 4); //4 seconds - CTA
  const transitionDuration = Math.floor(fps * 0.5); //0.5 seconds transition

  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* Scene 1: Hook */}
        <TransitionSeries.Sequence durationInFrames={scene1Duration}>
          <SceneHook hook={hook} />
        </TransitionSeries.Sequence>

        {/* Transition: Fade */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 2: Tips */}
        <TransitionSeries.Sequence durationInFrames={scene2Duration}>
          <SceneTips tip1={tip1} tip2={tip2} tip3={tip3} />
        </TransitionSeries.Sequence>

        {/* Transition: Slide from right */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        {/* Scene 3: CTA */}
        <TransitionSeries.Sequence durationInFrames={scene3Duration}>
          <SceneCTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Audio: Background music + synced sound effects */}
      <AudioSystem pillar={pillar} templateName="DailyTipPro" />

      {/* Subtitles for muted viewers */}
      <Subtitles voText={voText} videoDurationSec={15} segments={segments} />
    </AbsoluteFill>
  );
};
