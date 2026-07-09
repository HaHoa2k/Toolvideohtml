import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { STAGGER_FRAMES } from "../layout";

export const Word: React.FC<{ text: string; index: number }> = ({
  text,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    delay: index * STAGGER_FRAMES,
    config: { damping: 16, mass: 0.55, stiffness: 170 },
  });

  const opacity = interpolate(enter, [0, 1], [0, 1]);
  const translateY = interpolate(enter, [0, 1], [34, 0]);
  const scale = interpolate(enter, [0, 1], [0.82, 1]);

  return (
    <span
      style={{
        display: "inline-block",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        color: "#f5f7fa",
        textShadow:
          "0 2px 10px rgba(0,0,0,0.55), 0 0 26px rgba(0,0,0,0.35)",
        whiteSpace: "pre",
      }}
    >
      {text}
    </span>
  );
};
