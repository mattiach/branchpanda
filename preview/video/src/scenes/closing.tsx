import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/backdrop";
import { Drift } from "../components/drift";
import { KineticText } from "../components/kinetic-text";
import { Logo } from "../components/logo";
import { Reveal } from "../components/reveal";
import { copy } from "../copy";
import { clamp, colors, easeInOut, fonts } from "../theme";
import { scenes } from "../timeline";

const FIRST_PHRASE = 64;
const PHRASE_GAP = 16;
const FADE_OUT = 30;

const Content = () => {
  const frame = useCurrentFrame();
  const out = interpolate(
    frame,
    [scenes.closing - FADE_OUT, scenes.closing],
    [1, 0],
    { ...clamp, easing: easeInOut }
  );
  const last = copy.closing.phrases.length - 1;

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        gap: 60,
        justifyContent: "center",
        opacity: out,
      }}
    >
      <Logo delay={8} height={150} />
      <div style={{ display: "flex", gap: 28 }}>
        {copy.closing.phrases.map((phrase, i) => (
          <KineticText
            delay={FIRST_PHRASE + i * PHRASE_GAP}
            key={phrase}
            style={{
              color: i === last ? colors.accent : colors.ink,
              fontFamily: fonts.sans,
              fontSize: 56,
              fontWeight: 600,
              letterSpacing: "-0.03em",
            }}
            text={phrase}
          />
        ))}
      </div>
      <Reveal delay={FIRST_PHRASE + PHRASE_GAP * 3 + 10}>
        <div
          style={{
            color: colors.muted,
            fontFamily: fonts.sans,
            fontSize: 26,
            whiteSpace: "pre",
          }}
        >
          {copy.closing.stores}
        </div>
      </Reveal>
    </AbsoluteFill>
  );
};

export const Closing = () => (
  <Backdrop>
    <Drift duration={scenes.closing} from={1.04} to={1}>
      <Content />
    </Drift>
  </Backdrop>
);
