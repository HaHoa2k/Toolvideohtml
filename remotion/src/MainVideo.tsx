import React from 'react';
import {AbsoluteFill, Audio, Series, staticFile} from 'remotion';
import {Slide} from './Slide';
import type {MainVideoProps} from './schema';

export const MainVideo: React.FC<MainVideoProps> = ({slides}) => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0d1117'}}>
      <Series>
        {slides.map((slide) => (
          <Series.Sequence key={slide.id} durationInFrames={slide.durationInFrames}>
            <Slide chinese={slide.chinese} pinyin={slide.pinyin} meaning={slide.meaning} />
            <Audio src={staticFile(slide.audioSrc)} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
