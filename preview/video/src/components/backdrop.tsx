import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { colors } from "../theme";

/** Dark ground with a soft blue glow, vignette and moving film grain. */
export const Backdrop = ({ children }: { readonly children?: ReactNode }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 28% 25%, rgb(29 155 240 / 10%), transparent 70%)",
        }}
      />
      {children}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 45%, rgb(0 0 0 / 55%) 100%)",
          pointerEvents: "none",
        }}
      />
      <svg
        aria-hidden="true"
        height="100%"
        style={{
          inset: 0,
          mixBlendMode: "screen",
          opacity: 0.06,
          pointerEvents: "none",
          position: "absolute",
        }}
        width="100%"
      >
        <filter id="grain">
          <feTurbulence
            baseFrequency="0.85"
            numOctaves="2"
            seed={frame % 12}
            stitchTiles="stitch"
            type="fractalNoise"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect filter="url(#grain)" height="100%" width="100%" />
      </svg>
    </AbsoluteFill>
  );
};
