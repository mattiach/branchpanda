import { AppWindow } from "../components/app-window";
import { Backdrop } from "../components/backdrop";
import { FeatureLayout } from "../components/feature-layout";
import { copy } from "../copy";
import { scenes } from "../timeline";

/** The explorer over a repository (screenshot 1), the camera settling on the tree. */
export const Explorer = () => (
  <Backdrop>
    <FeatureLayout
      body={copy.explorer.body}
      eyebrow={copy.explorer.eyebrow}
      title={copy.explorer.title}
    >
      <AppWindow
        duration={scenes.explorer}
        focus={[
          [32, 50],
          [20, 34],
        ]}
        ratio={1185 / 2559}
        shot="1.png"
        width={1700}
        zoom={[1, 1.5]}
      />
    </FeatureLayout>
  </Backdrop>
);
