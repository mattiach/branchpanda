import { AbsoluteFill } from "remotion";
import { Backdrop } from "../components/backdrop";
import { Drift } from "../components/drift";
import { KineticText } from "../components/kinetic-text";
import { Logo } from "../components/logo";
import { copy } from "../copy";
import { colors, fonts } from "../theme";
import { scenes } from "../timeline";

export const Intro = () => (
  <Backdrop>
    <Drift duration={scenes.intro} from={1} to={1.05}>
      <AbsoluteFill
        style={{ alignItems: "center", gap: 64, justifyContent: "center" }}
      >
        <Logo delay={10} height={170} />
        <KineticText
          delay={66}
          stagger={3}
          style={{ color: colors.muted, fontFamily: fonts.sans, fontSize: 36 }}
          text={copy.intro.tagline}
        />
      </AbsoluteFill>
    </Drift>
  </Backdrop>
);
