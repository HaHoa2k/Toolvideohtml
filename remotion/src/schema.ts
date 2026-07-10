import {z} from 'zod';

export const slideSchema = z.object({
  id: z.string(),
  chinese: z.string(),
  pinyin: z.string(),
  meaning: z.string(),
  audioSrc: z.string(),
  durationInFrames: z.number().int().positive(),
});

export const mainVideoSchema = z.object({
  slides: z.array(slideSchema),
});

export type SlideProps = z.infer<typeof slideSchema>;
export type MainVideoProps = z.infer<typeof mainVideoSchema>;
