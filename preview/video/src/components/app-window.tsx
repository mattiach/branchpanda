import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { clamp, colors, ease, easeInOut } from "../theme";

type Point = readonly [x: number, y: number];

const CANVAS_WIDTH = 1920;
const CANVAS_HEIGHT = 1080;
/** Percent of the window kept filled beyond the canvas edge. */
const RIGHT_MARGIN = 6;

interface Props {
  readonly delay?: number;
  /** Frames the camera move lasts; usually the scene's length. */
  readonly duration: number;
  /** Screenshot point (percent) centred in the visible window, start → end. */
  readonly focus: readonly [Point, Point];
  readonly left?: number;
  /** Screenshot height / width. */
  readonly ratio: number;
  /** File in public/screenshots. */
  readonly shot: string;
  readonly width?: number;
  /** Interior zoom, start → end. */
  readonly zoom: readonly [number, number];
}

const clampTo = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/**
 * A real screenshot in a floating window, entering in perspective while the
 * camera inside it moves toward a point of interest.
 */
export const AppWindow = ({
  shot,
  ratio,
  duration,
  zoom,
  focus,
  left = 840,
  width = 1520,
  delay = 0,
}: Props) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [delay, delay + 18], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const move = interpolate(frame, [delay, duration], [0, 1], {
    ...clamp,
    easing: easeInOut,
  });
  const lerp = (a: number, b: number) => a + (b - a) * move;

  const height = width * ratio;
  const scale = lerp(zoom[0], zoom[1]);
  const onScreen = Math.min(1, (CANVAS_WIDTH - left) / width);
  const visibleRight = Math.min(100, onScreen * 100 + RIGHT_MARGIN);
  const x = clampTo(
    (onScreen * 100) / 2 - lerp(focus[0][0], focus[1][0]) * scale,
    visibleRight - 100 * scale,
    0
  );
  const y = clampTo(
    50 - lerp(focus[0][1], focus[1][1]) * scale,
    100 - 100 * scale,
    0
  );

  return (
    <div
      style={{
        backgroundColor: colors.panel,
        border: `1px solid ${colors.line}`,
        borderRadius: 18,
        boxShadow:
          "0 40px 120px -20px rgb(0 0 0 / 80%), 0 0 160px -40px rgb(29 155 240 / 35%)",
        height,
        left,
        opacity: enter,
        overflow: "hidden",
        position: "absolute",
        top: (CANVAS_HEIGHT - height) / 2,
        transform: `translateY(${(1 - enter) * 120}px) scale(${0.94 + enter * 0.06})`,
        transformOrigin: "50% 100%",
        width,
      }}
    >
      <div
        style={{
          inset: 0,
          position: "absolute",
          scale,
          transformOrigin: "0 0",
          translate: `${x}% ${y}%`,
        }}
      >
        <Img
          src={staticFile(`screenshots/${shot}`)}
          style={{ height: "100%", width: "100%" }}
        />
      </div>
    </div>
  );
};
