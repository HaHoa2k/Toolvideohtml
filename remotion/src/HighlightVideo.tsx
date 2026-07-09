import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { LINES } from "./data";
import { lineDurationInFrames, TRANSITION_FRAMES } from "./layout";
import { LineScene } from "./components/LineScene";

export const HighlightVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      <TransitionSeries>
        {LINES.flatMap((line, index) => {
          const scene = (
            <TransitionSeries.Sequence
              key={line.id}
              durationInFrames={lineDurationInFrames(line)}
            >
              <LineScene
                line={line}
                lineIndex={index}
                totalLines={LINES.length}
              />
            </TransitionSeries.Sequence>
          );

          if (index === LINES.length - 1) {
            return [scene];
          }

          return [
            scene,
            <TransitionSeries.Transition
              key={`${line.id}-transition`}
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
            />,
          ];
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
