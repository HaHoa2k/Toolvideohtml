import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const Slide: React.FC<{
  chinese: string;
  pinyin: string;
  meaning: string;
}> = ({chinese, pinyin, meaning}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const springAt = (delayFrames: number) =>
    spring({frame: frame - delayFrames, fps, config: {damping: 200}});

  const card = springAt(0);
  const chineseIn = springAt(4);
  const pinyinIn = springAt(10);
  const dividerIn = springAt(16);
  const meaningIn = springAt(20);

  return (
    <AbsoluteFill
      style={{
        fontFamily: '"Segoe UI", "Noto Sans SC", "Microsoft YaHei", sans-serif',
        background:
          'radial-gradient(circle at 50% 20%, rgba(88, 166, 255, 0.18), transparent 60%), #0d1117',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
          padding: '80px 64px',
          borderRadius: 40,
          background: 'rgba(22, 27, 34, 0.75)',
          border: '2px solid #30363d',
          boxShadow: '0 0 80px rgba(88, 166, 255, 0.12)',
          width: 880,
          opacity: interpolate(card, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(card, [0, 1], [40, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 220,
            fontWeight: 700,
            color: '#f0f6fc',
            lineHeight: 1.1,
            textAlign: 'center',
            opacity: interpolate(chineseIn, [0, 1], [0, 1]),
            transform: `scale(${interpolate(chineseIn, [0, 1], [0.85, 1])})`,
          }}
        >
          {chinese}
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 500,
            color: '#58a6ff',
            letterSpacing: 2,
            textAlign: 'center',
            opacity: interpolate(pinyinIn, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(pinyinIn, [0, 1], [20, 0])}px)`,
          }}
        >
          {pinyin}
        </div>
        <div
          style={{
            width: interpolate(dividerIn, [0, 1], [0, 160]),
            height: 6,
            borderRadius: 3,
            background: '#58a6ff',
          }}
        />
        <div
          style={{
            fontSize: 88,
            fontWeight: 600,
            color: '#e6edf3',
            textAlign: 'center',
            opacity: interpolate(meaningIn, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(meaningIn, [0, 1], [20, 0])}px)`,
          }}
        >
          {meaning}
        </div>
      </div>
    </AbsoluteFill>
  );
};
