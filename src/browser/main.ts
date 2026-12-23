import stillPicture from "../../assets/sprites/forest-scene.png";
import { startApp } from "./view/app.js";

// The still picture of the forest comes with the game's code, not by a request of its own, so it is
// there wherever the game is (D-552). Only this module imports it: the tests start from others.
startApp(document.body, undefined, undefined, stillPicture);
