import { LineData } from "./data";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// Nhịp xuất hiện của từng "item" (từ thường hoặc cụm highlight).
export const STAGGER_FRAMES = 3;
export const ENTRANCE_FRAMES = 20;
// Tốc độ đọc giả định (từ/giây) để tính thời gian giữ hình đủ đọc.
const WORDS_PER_SECOND = 2.35;
const TAIL_HOLD_FRAMES = 18;
export const TRANSITION_FRAMES = 16;

export type Item =
  | { type: "word"; text: string; key: string }
  | { type: "pill"; words: string[]; key: string };

export const flattenLine = (line: LineData): Item[] => {
  const items: Item[] = [];
  line.segments.forEach((segment, segIndex) => {
    const words = segment.text.split(/\s+/).filter(Boolean);
    if (segment.highlight) {
      items.push({ type: "pill", words, key: `${line.id}-seg${segIndex}` });
    } else {
      words.forEach((word, wIndex) => {
        items.push({
          type: "word",
          text: word,
          key: `${line.id}-seg${segIndex}-w${wIndex}`,
        });
      });
    }
  });
  return items;
};

export const wordCount = (line: LineData): number =>
  line.segments.reduce(
    (sum, seg) => sum + seg.text.split(/\s+/).filter(Boolean).length,
    0
  );

export const lineDurationInFrames = (line: LineData): number => {
  const items = flattenLine(line);
  const entranceTotal =
    (items.length - 1) * STAGGER_FRAMES + ENTRANCE_FRAMES;
  const readingFrames = (wordCount(line) / WORDS_PER_SECOND) * FPS;
  return Math.round(Math.max(entranceTotal, readingFrames) + TAIL_HOLD_FRAMES);
};

const totalChars = (line: LineData): number =>
  line.segments.reduce((sum, seg) => sum + seg.text.length, 0);

export const fontSizeForLine = (line: LineData): number => {
  const chars = totalChars(line);
  if (chars <= 22) return 100;
  if (chars <= 45) return 82;
  if (chars <= 70) return 68;
  return 58;
};

export type TimedLine = LineData & {
  durationInFrames: number;
  from: number;
};

export const buildTimeline = (lines: LineData[]): TimedLine[] => {
  let cursor = 0;
  return lines.map((line) => {
    const durationInFrames = lineDurationInFrames(line);
    const timed: TimedLine = { ...line, durationInFrames, from: cursor };
    // Các cảnh nối tiếp bằng transition chồng lấn nên mốc "from" chỉ mang
    // tính tham khảo cho tổng thời lượng ước tính, TransitionSeries sẽ tự
    // tính lại offset thật khi ghép.
    cursor += durationInFrames - TRANSITION_FRAMES;
    return timed;
  });
};

export const totalDurationInFrames = (lines: LineData[]): number => {
  const timeline = buildTimeline(lines);
  const last = timeline[timeline.length - 1];
  return last.from + last.durationInFrames;
};
