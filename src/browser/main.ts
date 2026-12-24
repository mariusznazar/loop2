import clearcutStill from "../../assets/sprites/clearcut-scene.png";
import deadZoneStill from "../../assets/sprites/dead-zone-scene.png";
import deepStill from "../../assets/sprites/deep-scene.png";
import denStill from "../../assets/sprites/den-scene.png";
import edgeStill from "../../assets/sprites/edge-scene.png";
import forestStill from "../../assets/sprites/forest-scene.png";
import lairStill from "../../assets/sprites/lair-scene.png";
import packStill from "../../assets/sprites/pack-scene.png";
import ravineStill from "../../assets/sprites/ravine-scene.png";
import ridgeStill from "../../assets/sprites/ridge-scene.png";
import slopeStill from "../../assets/sprites/slope-scene.png";
import wastelandStill from "../../assets/sprites/wasteland-scene.png";
import type { SceneStillFile } from "./sim/data/scene-landscape.js";
import { startApp } from "./view/app.js";

// The still pictures of the kinds of place come with the game's code, not by requests of their own,
// so they are there wherever the game is (D-552). Only this module imports them: the tests start
// from others.
const stillPictures: Readonly<Record<SceneStillFile, string>> = {
  "edge-scene.png": edgeStill,
  "forest-scene.png": forestStill,
  "deep-scene.png": deepStill,
  "pack-scene.png": packStill,
  "clearcut-scene.png": clearcutStill,
  "lair-scene.png": lairStill,
  "ravine-scene.png": ravineStill,
  "wasteland-scene.png": wastelandStill,
  "den-scene.png": denStill,
  "dead-zone-scene.png": deadZoneStill,
  "slope-scene.png": slopeStill,
  "ridge-scene.png": ridgeStill,
};
startApp(document.body, undefined, undefined, stillPictures);
