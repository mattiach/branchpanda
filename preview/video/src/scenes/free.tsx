import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Backdrop } from "../components/backdrop";
import { Drift } from "../components/drift";
import { KineticText } from "../components/kinetic-text";
import { copy } from "../copy";
import { clamp, colors, ease, fonts } from "../theme";
import { scenes } from "../timeline";

const FIRST_LINE = 8;
const LINE_GAP = 16;
const RULE_AT = FIRST_LINE + LINE_GAP * 3;

const AccentRule = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [RULE_AT, RULE_AT + 16], [0, 1], {
    ...clamp,
    easing: ease,
  });

  return (
    <div
      style={{
        backgroundColor: colors.accent,
        height: 2,
        margin: "56px auto 0",
        width: 260 * p,
      }}
    />
  );
};

/** No login, both browsers: the explorer blurred far behind (screenshot 1). */
export const Free = () => (
  <Backdrop>
    <Drift duration={scenes.free} from={1.12} to={1.2}>
      <Img
        src={staticFile("screenshots/1.png")}
        style={{
          filter: "blur(22px)",
          height: "100%",
          objectFit: "cover",
          opacity: 0.25,
          width: "100%",
        }}
      />
    </Drift>
    <Drift duration={scenes.free} from={1} to={1.04}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {copy.free.lines.map((line, i) => (
          <KineticText
            delay={FIRST_LINE + i * LINE_GAP}
            key={line}
            stagger={3}
            style={{
              color: i === 0 ? colors.ink : colors.accent,
              fontFamily: fonts.sans,
              fontSize: 116,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.15,
            }}
            text={line}
          />
        ))}
        <AccentRule />
      </AbsoluteFill>
    </Drift>
  </Backdrop>
);
