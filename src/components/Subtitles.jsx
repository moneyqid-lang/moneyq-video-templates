// Subtitles.jsx — Large word-by-word subtitles synced with voiceover
//
// Shows 3-4 words at a time, perfectly synced with VO timing
// Large font for readability, especially on mobile/TikTok/Shorts

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

// ---------------------------------------------------------------------------
// Split text into word groups of 3-4 words
// ---------------------------------------------------------------------------

function splitIntoWordGroups(text, maxWords = 4) {
  const words = text.split(/\s+/).filter(Boolean);
  const groups = [];
  let i = 0;

  while (i < words.length) {
    // Take 3 or 4 words — prefer 4, but use 3 if remaining < 4
    const remaining = words.length - i;
    const groupSize = remaining <= 3 ? remaining : (remaining % 3 === 1 ? 3 : Math.min(maxWords, remaining));
    groups.push(words.slice(i, i + groupSize).join(' '));
    i += groupSize;
  }

  return groups;
}

// ---------------------------------------------------------------------------
// Build timed subtitle segments from VO script
// ---------------------------------------------------------------------------

function buildTimedSegments(voText, videoDurationSec, fps) {
  if (!voText) return [];

  const groups = splitIntoWordGroups(voText, 4);
  const totalWords = voText.split(/\s+/).filter(Boolean).length;

  // Distribute time proportionally by word count
  const totalFrames = Math.floor(videoDurationSec * fps);
  const framesPerWord = totalFrames / totalWords;

  const segments = [];
  let currentFrame = 0;

  for (const group of groups) {
    const wordCount = group.split(/\s+/).length;
    const durationFrames = Math.max(Math.floor(wordCount * framesPerWord), Math.floor(fps * 0.5)); // min 0.5s

    segments.push({
      text: group,
      startFrame: currentFrame,
      endFrame: currentFrame + durationFrames,
    });

    currentFrame += durationFrames;
  }

  return segments;
}

// ---------------------------------------------------------------------------
// Main Subtitle component — supports segment timing for VO sync
// ---------------------------------------------------------------------------

export const Subtitles = ({ voText = '', videoDurationSec = 15, segments = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let subtitleSegments;

  if (segments && segments.length > 0) {
    // Use VO segments timing — split each segment into word groups
    subtitleSegments = [];
    segments.forEach(seg => {
      const groups = splitIntoWordGroups(seg.text, 4);
      const segDurationFrames = Math.round((seg.endSec - seg.startSec) * fps);
      const startFrame = Math.round(seg.startSec * fps);
      const framesPerGroup = Math.max(Math.floor(segDurationFrames / groups.length), Math.floor(fps * 0.3));

      groups.forEach((group, i) => {
        subtitleSegments.push({
          text: group,
          startFrame: startFrame + i * framesPerGroup,
          endFrame: startFrame + (i + 1) * framesPerGroup,
        });
      });
    });
  } else {
    // Fallback: distribute evenly
    subtitleSegments = buildTimedSegments(voText, videoDurationSec, fps);
  }

  // Find current segment
  let currentSegment = null;

  for (let i = 0; i < subtitleSegments.length; i++) {
    const seg = subtitleSegments[i];
    if (frame >= seg.startFrame && frame < seg.endFrame) {
      currentSegment = seg;
      break;
    }
  }

  if (!currentSegment) return null;

  // Animation: pop in, stay, pop out
  const { startFrame, endFrame } = currentSegment;

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 4, endFrame - 4, endFrame],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const scale = interpolate(
    frame,
    [startFrame, startFrame + 6],
    [0.8, 1],
    { extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 110,
        left: 30,
        right: 30,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 100,
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <SubtitleWord text={currentSegment.text} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// SubtitleWord — LARGE text with dark pill background
// ---------------------------------------------------------------------------

const SubtitleWord = ({ text }) => {
  // Adjust font size based on text length
  const len = text.length;
  let fontSize = 48; // Base large size

  if (len > 25) fontSize = 40;
  else if (len > 18) fontSize = 44;
  else if (len > 12) fontSize = 46;

  return (
    <div
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        borderRadius: 16,
        padding: '14px 28px',
        backdropFilter: 'blur(12px)',
        border: '2px solid rgba(34, 197, 94, 0.4)', // MoneyQ green accent
        maxWidth: '100%',
      }}
    >
      <p
        style={{
          color: 'white',
          fontSize,
          fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
          fontWeight: 800,
          lineHeight: 1.2,
          textAlign: 'center',
          margin: 0,
          textShadow: '0 3px 6px rgba(0,0,0,0.7)',
          letterSpacing: '0.5px',
          wordBreak: 'break-word',
        }}
      >
        {text}
      </p>
    </div>
  );
};
