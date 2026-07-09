import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { LineData } from "../data";
import { flattenLine, fontSizeForLine } from "../layout";
import { Word } from "./Word";
import { HighlightPill } from "./HighlightPill";

export const LineScene: React.FC<{
  line: LineData;
  lineIndex: number;
  totalLines: number;
}> = ({ line, lineIndex, totalLines }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = flattenLine(line);
  const fontSize = fontSizeForLine(line);

  // Đường viền góc trên/dưới khẽ trượt vào để tạo cảm giác "khung cảnh" mới,
  // tách bạch rõ ràng giữa các câu thoại.
  const frameIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontFamily:
          '"Segoe UI", "Noto Sans", "Helvetica Neue", Arial, sans-serif',
      }}
    >
      <div
        style={{
          width: 900,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          rowGap: 22,
          columnGap: 20,
          fontSize,
          lineHeight: 1.28,
          fontWeight: 700,
        }}
      >
        {items.map((item, index) =>
          item.type === "word" ? (
            <Word key={item.key} text={item.text} index={index} />
          ) : (
            <HighlightPill key={item.key} words={item.words} index={index} />
          )
        )}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 150,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 10,
          opacity: frameIn,
        }}
      >
        {Array.from({ length: totalLines }).map((_, i) => {
          const active = i === lineIndex;
          return (
            <div
              key={i}
              style={{
                width: active ? 26 : 8,
                height: 8,
                borderRadius: 4,
                background: active
                  ? "linear-gradient(135deg, #7ee0ff, #58a6ff)"
                  : "rgba(255,255,255,0.35)",
                boxShadow: active
                  ? "0 0 12px rgba(88,166,255,0.7)"
                  : "none",
                transition: "none",
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
