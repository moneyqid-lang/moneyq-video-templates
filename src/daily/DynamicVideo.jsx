// DynamicVideo.jsx — Hybrid template: Pexels stock footage + Remotion overlays
//
// Video background dari Pexels (dinamis, bergerak) dengan layered:
//   - Dark overlay untuk text readability
//   - Animated text (hook, tips, CTA) dengan spring animations
//   - Lottie accents (coin, star, check)
//   - Subtle noise grain untuk cinematic feel
//   - Subtitles synced dengan VO
//   - MoneyQ branding watermark
//
// 3 visual styles: cinematic, energetic, minimal

import React from 'react';
import {
  AbsoluteFill,
  Video,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Sequence,
  Loop,
  delayRender,
  continueRender,
} from 'remotion';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { AudioSystem } from '../components/AudioSystem.jsx';
import { Subtitles } from '../components/Subtitles.jsx';
import { LottieAnimation, LottiePresets } from '../components/LottieAnimation.jsx';

// ---------------------------------------------------------------------------
// Style presets
// ---------------------------------------------------------------------------

const STYLES = {
  cinematic: {
    overlayOpacity: 0.55,
    accentColor: '#e2e8f0',
    glowColor: 'rgba(226,232,240,0.6)',
    textShadow: '0 4px 12px rgba(0,0,0,0.8)',
    grainOpacity: 0.08,
    overlayGradient: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(15,23,42,0.7) 50%, rgba(0,0,0,0.5) 100%)',
  },
  energetic: {
    overlayOpacity: 0.35,
    accentColor: '#22c55e',
    glowColor: 'rgba(34,197,94,0.6)',
    textShadow: '0 3px 8px rgba(0,0,0,0.7), 0 0 20px rgba(34,197,94,0.3)',
    grainOpacity: 0.04,
    overlayGradient: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(15,23,42,0.5) 60%, rgba(0,0,0,0.4) 100%)',
  },
  minimal: {
    overlayOpacity: 0.45,
    accentColor: '#ffffff',
    glowColor: 'rgba(255,255,255,0.4)',
    textShadow: '0 2px 8px rgba(0,0,0,0.6)',
    grainOpacity: 0.03,
    overlayGradient: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(15,23,42,0.6) 50%, rgba(0,0,0,0.3) 100%)',
  },
};

// ---------------------------------------------------------------------------
// Shared: Video background with error handling + Ken Burns
// ---------------------------------------------------------------------------

const VideoBackground = ({ src, scale = 1, translateX = 0 }) => {
  const [hasError, setHasError] = React.useState(false);

  if (!src || hasError) return null;

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <Video
        src={src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateX(${translateX}px)`,
        }}
        loop
        muted
        onError={() => setHasError(true)}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// Scene 1: Hook — Video background + dramatic text entrance
// ---------------------------------------------------------------------------

const SceneHook = ({ hook, videoUrl, style }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const s = STYLES[style] || STYLES.energetic;

  // Text animations
  const hookScale = spring({
    frame,
    fps,
    config: { damping: 8, mass: 0.4, stiffness: 100 },
  });

  const hookOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Ken Burns effect — slow zoom on video
  const videoScale = interpolate(frame, [0, fps * 5], [1.0, 1.15], {
    extrapolateRight: 'clamp',
  });

  const videoX = interpolate(frame, [0, fps * 5], [0, -20], {
    extrapolateRight: 'clamp',
  });

  // Glow pulse
  const glowIntensity = interpolate(
    frame,
    [0, 30, 60],
    [0, 20, 10],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill>
      {/* Video background with Ken Burns */}
      <VideoBackground src={videoUrl} scale={videoScale} translateX={videoX} />

      {/* Dark overlay gradient */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: s.overlayGradient,
        }}
      />

      {/* Noise grain (cinematic texture) */}
      <NoiseGrain opacity={s.grainOpacity} />

      {/* Lottie celebration */}
      <LottieAnimation
        name="star-burst"
        delay={0.2}
        size={350}
        style={{ ...LottiePresets.behind, opacity: 0.6 }}
      />

      {/* Hook text */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          padding: '0 50px',
          transform: `scale(${hookScale})`,
          opacity: hookOpacity,
        }}
      >
        <h1
          style={{
            color: 'white',
            fontSize: 52,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 800,
            lineHeight: 1.2,
            textAlign: 'center',
            textShadow: `${s.textShadow}, 0 0 ${glowIntensity}px ${s.glowColor}`,
            letterSpacing: '-0.5px',
          }}
        >
          {hook}
        </h1>
      </div>

      {/* Branding */}
      <Branding frame={frame} accentColor={s.accentColor} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 2: Tips — Animated tip cards over video
// ---------------------------------------------------------------------------

const SceneTips = ({ tips, videoUrl, style }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const s = STYLES[style] || STYLES.energetic;

  const tipDelay = fps * 1.5;

  // Ken Burns — different direction from hook
  const videoScale = interpolate(frame, [0, fps * 8], [1.1, 1.0], {
    extrapolateRight: 'clamp',
  });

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

  const emojis = ['💡', '💰', '🎯'];

  return (
    <AbsoluteFill>
      {/* Video background */}
      <VideoBackground src={videoUrl} scale={videoScale} />

      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: s.overlayGradient,
        }}
      />

      {/* Noise grain */}
      <NoiseGrain opacity={s.grainOpacity} />

      {/* Lottie accent */}
      <LottieAnimation
        name="coin-spin"
        delay={0}
        size={130}
        style={{ position: 'absolute', top: 80, right: 50, opacity: 0.7 }}
      />

      {/* Tip cards */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          padding: '0 50px',
        }}
      >
        {tips.map((tip, index) => {
          if (!tip) return null;
          const { opacity, translateX, scale } = tipAnimation(index);
          return (
            <div
              key={index}
              style={{
                opacity,
                transform: `translateX(${translateX}px) scale(${scale})`,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderRadius: 20,
                padding: '18px 28px',
                backdropFilter: 'blur(10px)',
                border: `1px solid ${s.accentColor}33`,
              }}
            >
              <span style={{ fontSize: 32 }}>{emojis[index] || '💡'}</span>
              <span
                style={{
                  color: 'white',
                  fontSize: 28,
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

      {/* Success check after all tips */}
      {frame > tipDelay * tips.length && (
        <LottieAnimation
          name="success-check"
          delay={0}
          size={100}
          style={{ position: 'absolute', bottom: 180, right: 50 }}
        />
      )}

      {/* Branding */}
      <Branding frame={frame} accentColor={s.accentColor} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 3: CTA — Call to action with video background
// ---------------------------------------------------------------------------

const SceneCTA = ({ cta, videoUrl, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = STYLES[style] || STYLES.energetic;

  const ctaScale = spring({
    frame,
    fps,
    config: { damping: 10, mass: 0.3, stiffness: 80 },
  });

  const ctaOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Pulse effect on CTA
  const pulse = interpolate(
    frame % (fps * 1.5),
    [0, fps * 0.75, fps * 1.5],
    [1, 1.05, 1],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill>
      {/* Video background */}
      <VideoBackground src={videoUrl} />

      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: s.overlayGradient,
        }}
      />

      {/* Noise grain */}
      <NoiseGrain opacity={s.grainOpacity} />

      {/* CTA content */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 100,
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
          style={{ marginBottom: 30, opacity: 0.8 }}
        />

        {/* CTA text */}
        <div
          style={{
            transform: `scale(${ctaScale * pulse})`,
            opacity: ctaOpacity,
            textAlign: 'center',
            padding: '0 50px',
          }}
        >
          <h2
            style={{
              color: s.accentColor,
              fontSize: 40,
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 800,
              marginBottom: 16,
              textShadow: s.textShadow,
            }}
          >
            {cta || 'Download Sekarang!'}
          </h2>
          <p
            style={{
              color: 'white',
              fontSize: 24,
              fontFamily: '"Inter", sans-serif',
              opacity: 0.9,
              textShadow: '0 2px 4px rgba(0,0,0,0.5)',
            }}
          >
            Gratis di Play Store & App Store
          </p>
        </div>
      </div>

      {/* CTA bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 90,
          backgroundColor: s.accentColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: ctaOpacity,
        }}
      >
        <span
          style={{
            color: style === 'minimal' ? '#0f172a' : 'white',
            fontSize: 28,
            fontWeight: 700,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
          }}
        >
          📱 MoneyQ — Solusi Keuanganmu
        </span>
      </div>

      {/* Branding */}
      <Branding frame={frame} accentColor={s.accentColor} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Shared: Noise grain overlay (subtle film texture)
// ---------------------------------------------------------------------------

const NoiseGrain = ({ opacity = 0.05 }) => {
  const frame = useCurrentFrame();

  // Simple CSS noise using repeating gradients (lightweight, no WebGL needed)
  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        opacity,
        mixBlendMode: 'overlay',
        pointerEvents: 'none',
        background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundSize: '200px 200px',
        transform: `translate(${(frame * 3) % 100}px, ${(frame * 2) % 100}px)`,
      }}
    />
  );
};

// ---------------------------------------------------------------------------
// Shared: MoneyQ branding watermark
// ---------------------------------------------------------------------------

const Branding = ({ frame, accentColor = '#22c55e' }) => {
  const opacity = interpolate(frame, [0, 30], [0, 0.9], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 30,
        left: 40,
        fontSize: 22,
        color: accentColor,
        fontWeight: 700,
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        opacity,
        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
        letterSpacing: '0.5px',
      }}
    >
      moneyq.id
    </div>
  );
};

// ---------------------------------------------------------------------------
// Main DynamicVideo component — combines scenes with transitions
// ---------------------------------------------------------------------------

export const DynamicVideo = ({
  videoUrl = '',
  hook = 'Tips Hemat Hari Ini',
  tips = ['Mulai catat pengeluaran', 'Kurangi jajan di luar', 'Gunakan MoneyQ'],
  cta = 'Download Sekarang!',
  voText = '',
  style = 'energetic',
  durationInFrames = 450,
}) => {
  const { fps } = useVideoConfig();

  // Type guard: tips might arrive as JSON string from env
  const tipsArray = Array.isArray(tips)
    ? tips
    : typeof tips === 'string'
      ? (() => { try { return JSON.parse(tips); } catch { return [tips]; } })()
      : ['Mulai catat pengeluaran', 'Kurangi jajan di luar', 'Gunakan MoneyQ'];

  // Scene durations
  const scene1Duration = Math.floor(fps * 4);  // 4s Hook
  const scene2Duration = Math.floor(fps * 7);  // 7s Tips
  const scene3Duration = Math.floor(fps * 4);  // 4s CTA
  const transitionDuration = Math.floor(fps * 0.5);  // 0.5s transition

  // Build video URL — expects HTTP URL (served by render-cli.js local server)
  const videoSrc = videoUrl && videoUrl.startsWith('http') ? videoUrl : '';

  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* Scene 1: Hook */}
        <TransitionSeries.Sequence durationInFrames={scene1Duration}>
          <SceneHook hook={hook} videoUrl={videoSrc} style={style} />
        </TransitionSeries.Sequence>

        {/* Transition: Fade */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 2: Tips */}
        <TransitionSeries.Sequence durationInFrames={scene2Duration}>
          <SceneTips tips={tipsArray} videoUrl={videoSrc} style={style} />
        </TransitionSeries.Sequence>

        {/* Transition: Slide */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: transitionDuration,
          })}
        />

        {/* Scene 3: CTA */}
        <TransitionSeries.Sequence durationInFrames={scene3Duration}>
          <SceneCTA cta={cta} videoUrl={videoSrc} style={style} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Audio: BGM + SFX */}
      <AudioSystem pillar="tips_hemat" templateName="DynamicVideo" />

      {/* Subtitles synced with VO */}
      <Subtitles voText={voText} videoDurationSec={15} />
    </AbsoluteFill>
  );
};
