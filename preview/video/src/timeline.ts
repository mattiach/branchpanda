// Scene lengths in frames at 30 fps. The music is 120 BPM, so a bar is 60
// frames: every scene is a whole number of bars plus one transition, which
// puts every cut on a downbeat.
export const FPS = 30;
export const TRANSITION = 10;
const BAR = 60;
const bars = (n: number) => n * BAR + TRANSITION;

export const scenes = {
  opening: bars(3),
  intro: bars(2),
  explorer: bars(3),
  search: bars(2),
  home: bars(2),
  features: bars(3),
  free: bars(2),
  closing: bars(3),
} as const;

export const TOTAL_FRAMES =
  Object.values(scenes).reduce((sum, d) => sum + d, 0) -
  TRANSITION * (Object.keys(scenes).length - 1);
