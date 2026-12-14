import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  const subtitleOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 25, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f766e 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 60,
        opacity: fadeOut,
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          transform: `scale(${titleScale})`,
          color: '#ffffff',
          fontSize: 72,
          fontWeight: 700,
          textAlign: 'center',
          lineHeight: 1.25,
          marginBottom: 24,
        }}
      >
        আমার Remotion ভিডিও
      </div>
      <div
        style={{
          opacity: subtitleOpacity,
          color: '#cbd5e1',
          fontSize: 38,
          textAlign: 'center',
          maxWidth: 1200,
          lineHeight: 1.4,
        }}
      >
        ধাপে ধাপে কোড দিয়ে তৈরি প্রথম সিন
      </div>
    </AbsoluteFill>
  );
};
