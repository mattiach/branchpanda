import { AppWindow } from "../components/app-window";
import { Backdrop } from "../components/backdrop";
import { FeatureLayout } from "../components/feature-layout";
import { copy } from "../copy";
import { scenes } from "../timeline";

/** The home screen (screenshot 2), the camera settling on the repository field. */
export const Home = () => (
  <Backdrop>
    <FeatureLayout
      body={copy.home.body}
      eyebrow={copy.home.eyebrow}
      title={copy.home.title}
    >
      <AppWindow
        duration={scenes.home}
        focus={[
          [50, 48],
          [50, 55],
        ]}
        left={960}
        ratio={1188 / 1348}
        shot="2.png"
        width={860}
        zoom={[1.2, 1.4]}
      />
    </FeatureLayout>
  </Backdrop>
);
