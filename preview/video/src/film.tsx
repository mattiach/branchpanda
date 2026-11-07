import { Audio } from "@remotion/media";
import {
  linearTiming,
  type TransitionPresentation,
  TransitionSeries,
} from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { Fragment } from "react";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { sceneList } from "./scene-list";
import { clamp, easeInOut } from "./theme";
import { TOTAL_FRAMES, TRANSITION } from "./timeline";

const MUSIC_FADE_OUT = 45;
const MUSIC_LEVEL = 0.6;

const musicVolume = (f: number) =>
  MUSIC_LEVEL *
  interpolate(f, [TOTAL_FRAMES - MUSIC_FADE_OUT, TOTAL_FRAMES], [1, 0], clamp);

// Hard, directional cuts that land on the bar, cycling through these.
// biome-ignore lint/suspicious/noExplicitAny: slide and wipe have different prop types.
const presentations: TransitionPresentation<any>[] = [
  slide({ direction: "from-right" }),
  wipe({ direction: "from-left" }),
  slide({ direction: "from-bottom" }),
  wipe({ direction: "from-top-right" }),
];

export const Film = () => (
  <AbsoluteFill>
    <Audio src={staticFile("audio/music.wav")} volume={musicVolume} />
    <TransitionSeries>
      {sceneList.map(({ id, duration, Scene }, i) => (
        <Fragment key={id}>
          {i > 0 ? (
            <TransitionSeries.Transition
              presentation={presentations[(i - 1) % presentations.length]}
              timing={linearTiming({
                durationInFrames: TRANSITION,
                easing: easeInOut,
              })}
            />
          ) : null}
          <TransitionSeries.Sequence durationInFrames={duration} name={id}>
            <Scene />
          </TransitionSeries.Sequence>
        </Fragment>
      ))}
    </TransitionSeries>
  </AbsoluteFill>
);
