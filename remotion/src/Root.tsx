import React from 'react';
import {Composition} from 'remotion';
import {MainVideo} from './MainVideo';
import {mainVideoSchema, type MainVideoProps} from './schema';

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainVideo"
      component={MainVideo}
      schema={mainVideoSchema}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{slides: []} satisfies MainVideoProps}
      durationInFrames={1}
      calculateMetadata={async ({props}) => ({
        durationInFrames: Math.max(
          props.slides.reduce((sum, slide) => sum + slide.durationInFrames, 0),
          1
        ),
      })}
    />
  );
};
