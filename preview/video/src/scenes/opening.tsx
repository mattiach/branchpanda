import { AbsoluteFill } from "remotion";
import { Backdrop } from "../components/backdrop";
import { Drift } from "../components/drift";
import { KineticText } from "../components/kinetic-text";
import { copy } from "../copy";
import { colors, fonts } from "../theme";
import { scenes } from "../timeline";

const line = {
  color: colors.ink,
  fontFamily: fonts.sans,
  fontSize: 92,
  fontWeight: 700,
  letterSpacing: "-0.035em",
  lineHeight: 1.2,
} as const;

export const Opening = () => (
  <Backdrop>
    <Drift duration={scenes.opening} from={1.02} to={1.07}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <KineticText
          delay={10}
          stagger={6}
          style={line}
          text={copy.opening.first}
        />
        <div style={{ ...line, color: colors.muted }}>
          <KineticText
            delay={62}
            stagger={6}
            text={`${copy.opening.second} `}
          />
          <KineticText delay={94} text={copy.opening.last} />
        </div>
      </AbsoluteFill>
    </Drift>
  </Backdrop>
);
