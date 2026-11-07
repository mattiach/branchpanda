import { Closing } from "./scenes/closing";
import { Explorer } from "./scenes/explorer";
import { Features } from "./scenes/features";
import { Free } from "./scenes/free";
import { Home } from "./scenes/home";
import { Intro } from "./scenes/intro";
import { Opening } from "./scenes/opening";
import { Search } from "./scenes/search";
import { scenes } from "./timeline";

// Film order. Each entry is also registered alone under "Scenes" in Studio.
export const sceneList = [
  { id: "Opening", duration: scenes.opening, Scene: Opening },
  { id: "Logo", duration: scenes.intro, Scene: Intro },
  { id: "Explorer", duration: scenes.explorer, Scene: Explorer },
  { id: "Search", duration: scenes.search, Scene: Search },
  { id: "Home", duration: scenes.home, Scene: Home },
  { id: "Features", duration: scenes.features, Scene: Features },
  { id: "Free", duration: scenes.free, Scene: Free },
  { id: "Closing", duration: scenes.closing, Scene: Closing },
] as const;
