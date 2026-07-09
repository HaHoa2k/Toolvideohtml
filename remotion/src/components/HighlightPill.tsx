import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { STAGGER_FRAMES } from "../layout";

const SWEEP_DELAY = 8;
const SWEEP_DURATION = 16;

export const HighlightPill: React.FC<{ words: string[]; index: number }> = ({
  words,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const baseDelay = index * STAGGER_FRAMES;

  // Chữ bật vào với hiệu ứng nảy nhẹ (overshoot) để tạo điểm nhấn.
  const pop = spring({
    frame,
    fps,
    delay: baseDelay,
    config: { damping: 9, mass: 0.6, stiffness: 170 },
  });
  const opacity = interpolate(pop, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(pop, [0, 1], [30, 0], {
    extrapolateRight: "clamp",
  });
  const scale = interpolate(pop, [0, 1], [0.7, 1]);

  // Thanh highlight quét từ trái sang phải, xuất hiện ngay sau khi chữ bật vào,
  // giống động tác dùng bút dạ quang tô lên ý chính.
  const sweep = spring({
    frame,
    fps,
    delay: baseDelay + SWEEP_DELAY,
    durationInFrames: SWEEP_DURATION,
    config: { damping: 200, mass: 0.7, stiffness: 120 },
  });

  const glow = interpolate(sweep, [0, 1], [0, 0.55], {
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        display: "inline-block",
        verticalAlign: "middle",
        maxWidth: 860,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        borderRadius: 22,
        boxShadow: `0 10px 34px rgba(88,166,255,${glow})`,
      }}
    >
      <span
        style={{
          position: "relative",
          display: "inline-block",
          overflow: "hidden",
          borderRadius: 22,
          padding: "6px 26px",
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            position: "absolute",
            inset: 0,
            transformOrigin: "left center",
            transform: `scaleX(${sweep})`,
            background:
              "linear-gradient(135deg, #7ee0ff 0%, #58a6ff 48%, #a371f7 100%)",
          }}
        />
        <span
          style={{
            position: "relative",
            fontWeight: 800,
            color: "#0b1220",
            whiteSpace: "normal",
            wordBreak: "keep-all",
          }}
        >
          {words.join(" ")}
        </span>
      </span>
    </span>
  );
};
