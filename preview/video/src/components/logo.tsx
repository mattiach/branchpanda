import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { clamp, colors, ease, easeInOut, fonts } from "../theme";

// public/logo.svg is src/assets/app/branchpanda-icon.svg (474×465).
const ICON_RATIO = 474 / 465;

interface Props {
  readonly delay?: number;
  readonly height: number;
}

/** The panda drops in, then the wordmark is written on beside it. */
export const Logo = ({ height, delay = 0 }: Props) => {
  const frame = useCurrentFrame();
  const icon = interpolate(frame, [delay, delay + 26], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const write = interpolate(frame, [delay + 16, delay + 56], [0, 1], {
    ...clamp,
    easing: easeInOut,
  });

  return (
    <div style={{ alignItems: "center", display: "flex", gap: height * 0.28 }}>
      <Img
        src={staticFile("logo.svg")}
        style={{
          filter: `blur(${(1 - icon) * 8}px)`,
          height,
          opacity: icon,
          scale: interpolate(icon, [0, 1], [0.6, 1]),
          translate: `0 ${(1 - icon) * -height * 0.3}px`,
          width: height * ICON_RATIO,
        }}
      />
      <div
        style={{
          clipPath: `inset(-20% ${(1 - write) * 100}% -20% 0)`,
          color: colors.ink,
          filter: `blur(${(1 - write) * 4}px)`,
          fontFamily: fonts.sans,
          fontSize: height * 0.62,
          fontWeight: 700,
          letterSpacing: "-0.03em",
        }}
      >
        BranchPanda
      </div>
    </div>
  );
};
