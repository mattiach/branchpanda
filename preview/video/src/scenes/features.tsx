import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/backdrop";
import { Drift } from "../components/drift";
import { KineticText } from "../components/kinetic-text";
import { Reveal } from "../components/reveal";
import { copy } from "../copy";
import { clamp, colors, ease, fonts } from "../theme";
import { scenes } from "../timeline";

const FIRST_ITEM = 58;
const ITEM_GAP = 34;

const Rule = ({ delay }: { readonly delay: number }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + 34], [0, 1], {
    ...clamp,
    easing: ease,
  });

  return (
    <div
      style={{
        backgroundColor: colors.accent,
        height: 2,
        marginBottom: 32,
        width: `${p * 100}%`,
      }}
    />
  );
};

/** Highlighting, branches and quick actions, in type only. */
export const Features = () => (
  <Backdrop>
    <Drift duration={scenes.features} from={1} to={1.04}>
      <AbsoluteFill
        style={{ alignItems: "center", paddingTop: 210, textAlign: "center" }}
      >
        <Reveal delay={4} distance={12}>
          <div
            style={{
              color: colors.accent,
              fontFamily: fonts.sans,
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            {copy.features.eyebrow}
          </div>
        </Reveal>
        <KineticText
          delay={12}
          style={{
            color: colors.ink,
            fontFamily: fonts.sans,
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: "-0.035em",
            marginTop: 30,
          }}
          text={copy.features.headline}
        />
        <div
          style={{ display: "flex", gap: 96, marginTop: 130, textAlign: "left" }}
        >
          {copy.features.items.map((item, i) => {
            const delay = FIRST_ITEM + i * ITEM_GAP;
            return (
              <div key={item.title} style={{ width: 460 }}>
                <Rule delay={delay} />
                <Reveal delay={delay + 6}>
                  <div
                    style={{
                      color: colors.ink,
                      fontFamily: fonts.sans,
                      fontSize: 50,
                      fontWeight: 650,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {item.title}
                  </div>
                  <p
                    style={{
                      color: colors.muted,
                      fontFamily: fonts.sans,
                      fontSize: 28,
                      lineHeight: 1.5,
                      margin: "18px 0 0",
                    }}
                  >
                    {item.body}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Drift>
  </Backdrop>
);
