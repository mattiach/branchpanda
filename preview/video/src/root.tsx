import { Composition, Folder } from "remotion";
import { Film } from "./film";
import { sceneList } from "./scene-list";
import { FPS, TOTAL_FRAMES } from "./timeline";

const size = { fps: FPS, height: 1080, width: 1920 } as const;

export const RemotionRoot = () => (
  <>
    <Composition
      component={Film}
      durationInFrames={TOTAL_FRAMES}
      id="BranchPanda"
      {...size}
    />
    <Folder name="Scenes">
      {sceneList.map(({ id, duration, Scene }) => (
        <Composition
          component={Scene}
          durationInFrames={duration}
          id={id}
          key={id}
          {...size}
        />
      ))}
    </Folder>
  </>
);
