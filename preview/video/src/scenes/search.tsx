import { interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/backdrop";
import { FeatureLayout } from "../components/feature-layout";
import { Reveal } from "../components/reveal";
import { copy } from "../copy";
import { clamp, colors, ease, fonts } from "../theme";

const TYPE_FROM = 34;
const TYPE_TO = 70;

/** A search field being typed into, results arriving below. Drawn: there is no capture of it yet. */
const SearchBox = () => {
  const frame = useCurrentFrame();
  const { query, results } = copy.search;
  const enter = interpolate(frame, [8, 44], [0, 1], { ...clamp, easing: ease });
  const shown = Math.floor(
    interpolate(frame, [TYPE_FROM, TYPE_TO], [0, query.length], clamp)
  );
  const caretOn = frame % 30 < 15 || shown < query.length;

  return (
    <div
      style={{
        left: 920,
        opacity: enter,
        position: "absolute",
        top: 290,
        translate: `${(1 - enter) * 80}px 0`,
        width: 840,
      }}
    >
      <div
        style={{
          alignItems: "center",
          backgroundColor: colors.panel,
          border: `2px solid ${colors.accent}`,
          borderRadius: 16,
          boxShadow: "0 0 90px -20px rgb(29 155 240 / 55%)",
          color: colors.ink,
          display: "flex",
          fontFamily: fonts.mono,
          fontSize: 44,
          height: 104,
          padding: "0 36px",
        }}
      >
        {query.slice(0, shown)}
        <span
          style={{
            backgroundColor: colors.ink,
            height: 46,
            marginLeft: 3,
            opacity: caretOn ? 0.8 : 0,
            width: 3,
          }}
        />
      </div>
      {results.map((r, i) => (
        <Reveal delay={TYPE_TO + 6 + i * 8} distance={14} key={r}>
          <div
            style={{
              backgroundColor: i === 0 ? "rgb(29 155 240 / 14%)" : "transparent",
              borderRadius: 12,
              color: i === 0 ? colors.ink : colors.muted,
              fontFamily: fonts.mono,
              fontSize: 32,
              marginTop: i === 0 ? 24 : 6,
              padding: "18px 36px",
            }}
          >
            {r}
          </div>
        </Reveal>
      ))}
    </div>
  );
};

export const Search = () => (
  <Backdrop>
    <FeatureLayout
      body={copy.search.body}
      eyebrow={copy.search.eyebrow}
      title={copy.search.title}
    >
      <SearchBox />
    </FeatureLayout>
  </Backdrop>
);
