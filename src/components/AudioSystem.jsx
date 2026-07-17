// AudioSystem.jsx — Background music + synced sound effects for Remotion
//
// Features:
// - Background music (low volume, looped)
// - Sound effects synced to visual animations
// - Auto-selects BGM based on content pillar

import React from 'react';
import { Audio, useCurrentFrame, useVideoConfig, Sequence, staticFile } from 'remotion';

// ---------------------------------------------------------------------------
// Background music tracks (Mixkit royalty-free, no attribution)
// ---------------------------------------------------------------------------

const BGM_TRACKS = {
  tips_hemat: 'audio/bgm-fun-1.mp3',          // Fun, upbeat — Gen Z vibe
  fakta_finansial: 'audio/bgm-electronic-1.mp3', // Electronic, modern
  challenge: 'audio/bgm-trap-1.mp3',           // Trap beat, energetic
  mentor_wise: 'audio/bgm-groove-1.mp3',       // Groove, smooth
  feature_deep_dive: 'audio/bgm-pop-1.mp3',    // Pop, catchy
};

// ---------------------------------------------------------------------------
// Sound effect timings (frame-based, synced to visual animations)
// Varied SFX: whoosh, pop, slide, reveal, tick, chime, sparkle
// ---------------------------------------------------------------------------

const SFX_TIMINGS = {
  // CinematicEngine & KineticTypography — minimal, synced to VO beats
  CinematicEngine: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },       // Hook entrance
    { frame: 90, sfx: 'sfx-pop.mp3', volume: 0.18 },         // Tips card 1
    { frame: 120, sfx: 'sfx-slide.mp3', volume: 0.15 },      // Tips card 2
    { frame: 150, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Tips card 3
    { frame: 240, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // CTA entrance
  ],
  KineticTypography: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },       // Hook entrance
    { frame: 90, sfx: 'sfx-pop.mp3', volume: 0.18 },         // Tips card 1
    { frame: 120, sfx: 'sfx-slide.mp3', volume: 0.15 },      // Tips card 2
    { frame: 150, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Tips card 3
    { frame: 240, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // CTA entrance
  ],
  DynamicVideo: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },       // Hook entrance
    { frame: 120, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Tip 1
    { frame: 180, sfx: 'sfx-slide.mp3', volume: 0.15 },      // Tip 2
    { frame: 240, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Tip 3
    { frame: 360, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // CTA
  ],
  DailyTip: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },       // Hook entrance
    { frame: 75, sfx: 'sfx-pop.mp3', volume: 0.18 },         // Tip 1
    { frame: 135, sfx: 'sfx-slide.mp3', volume: 0.15 },      // Tip 2
    { frame: 195, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Tip 3
    { frame: 350, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // CTA
  ],
  FactBomb: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },
    { frame: 45, sfx: 'sfx-pop.mp3', volume: 0.18 },         // Fact 1
    { frame: 90, sfx: 'sfx-slide.mp3', volume: 0.15 },       // Fact 2
    { frame: 135, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Fact 3
    { frame: 220, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // Source
  ],
  Challenge: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },
    { frame: 60, sfx: 'sfx-slide.mp3', volume: 0.18 },       // Challenge slide-in
    { frame: 120, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Challenge text
    { frame: 180, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // Prize reveal
  ],
  MentorWise: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },
    { frame: 54, sfx: 'sfx-slide.mp3', volume: 0.18 },       // Tagline
    { frame: 105, sfx: 'sfx-pop.mp3', volume: 0.18 },        // SP1
    { frame: 150, sfx: 'sfx-slide.mp3', volume: 0.15 },      // SP2
    { frame: 195, sfx: 'sfx-pop.mp3', volume: 0.18 },        // SP3
  ],
  FeatureDeepDive: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },
    { frame: 60, sfx: 'sfx-slide.mp3', volume: 0.18 },       // Benefit 1
    { frame: 105, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Benefit 2
    { frame: 150, sfx: 'sfx-slide.mp3', volume: 0.15 },      // Benefit 3
    { frame: 195, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // Stat reveal
  ],
  // Pro templates — synced to scene transitions (15s @30fps = 450 frames)
  DailyTipPro: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },        // Hook entrance
    { frame: 120, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Tip 1
    { frame: 165, sfx: 'sfx-slide.mp3', volume: 0.15 },      // Tip 2
    { frame: 210, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Tip 3
    { frame: 330, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // CTA entrance
  ],
  FactBombPro: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },        // Hook entrance
    { frame: 120, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Fact 1
    { frame: 165, sfx: 'sfx-slide.mp3', volume: 0.15 },      // Fact 2
    { frame: 210, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Fact 3
    { frame: 330, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // CTA entrance
  ],
  ChallengePro: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },        // Hook entrance
    { frame: 120, sfx: 'sfx-slide.mp3', volume: 0.18 },      // Challenge card
    { frame: 210, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Progress
    { frame: 330, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // Prize reveal
  ],
  MentorWisePro: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },        // Avatar entrance
    { frame: 60, sfx: 'sfx-slide.mp3', volume: 0.18 },       // Tagline
    { frame: 135, sfx: 'sfx-pop.mp3', volume: 0.18 },        // SP1
    { frame: 180, sfx: 'sfx-slide.mp3', volume: 0.15 },      // SP2
    { frame: 225, sfx: 'sfx-pop.mp3', volume: 0.18 },        // SP3
    { frame: 360, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // CTA
  ],
  FeatureDeepDivePro: [
    { frame: 0, sfx: 'sfx-whoosh.mp3', volume: 0.2 },        // Feature intro
    { frame: 120, sfx: 'sfx-slide.mp3', volume: 0.18 },      // Benefit 1
    { frame: 165, sfx: 'sfx-pop.mp3', volume: 0.18 },        // Benefit 2
    { frame: 210, sfx: 'sfx-slide.mp3', volume: 0.15 },      // Benefit 3
    { frame: 330, sfx: 'sfx-reveal.mp3', volume: 0.2 },      // Stat reveal
  ],
};

// ---------------------------------------------------------------------------
// BackgroundMusic component — low volume, loops if needed
// ---------------------------------------------------------------------------

export const BackgroundMusic = ({ pillar = 'tips_hemat', volume = 0.9 }) => {
  const track = BGM_TRACKS[pillar] || BGM_TRACKS.tips_hemat;

  return (
    <Audio
      src={staticFile(track)}
      volume={volume}
      startFrom={0}
      loop
    />
  );
};

// ---------------------------------------------------------------------------
// SoundEffects component — plays SFX at specific frame timings
// ---------------------------------------------------------------------------

export const SoundEffects = ({ templateName = 'DailyTip' }) => {
  const sfxList = SFX_TIMINGS[templateName] || [];

  return (
    <>
      {sfxList.map((sfx, index) => (
        <Sequence key={index} from={sfx.frame} durationInFrames={30}>
          <Audio
            src={staticFile(`audio/${sfx.sfx}`)}
            volume={sfx.volume}
            startFrom={0}
          />
        </Sequence>
      ))}
    </>
  );
};

// ---------------------------------------------------------------------------
// Full Audio System — combines BGM + SFX
// ---------------------------------------------------------------------------

export const AudioSystem = ({ pillar = 'tips_hemat', templateName = 'DailyTip' }) => {
  return (
    <>
      <BackgroundMusic pillar={pillar} volume={0.08} />
      <SoundEffects templateName={templateName} />
    </>
  );
};
