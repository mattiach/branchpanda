import type { CSSProperties, ReactNode } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { clamp, ease } from "../theme";

interface Props {
  readonly children: ReactNode;
  readonly delay?: number;
  /** Pixels the block slides in from the left. */
  readonly distance?: number;
  readonly duration?: number;
  readonly style?: CSSProperties;
}

/** A block that snaps in from the left. */
export const Reveal = ({
  delay = 0,
  duration = 14,
  distance = 40,
  style,
  children,
}: Props) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + duration], [0, 1], {
    ...clamp,
    easing: ease,
  });

  return (
    <div
      style={{
        opacity: p,
        translate: `${(1 - p) * -distance}px 0`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
