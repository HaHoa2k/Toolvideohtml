import React from "react";
import { Composition } from "remotion";
import { HighlightVideo } from "./HighlightVideo";
import { LINES } from "./data";
import { FPS, HEIGHT, WIDTH, totalDurationInFrames } from "./layout";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HighlightVideo"
      component={HighlightVideo}
      durationInFrames={totalDurationInFrames(LINES)}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
