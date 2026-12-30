/**
 * The colours and strengths of the scene's light, of its weather and of what is drawn over it, read from
 * the design tokens in the styles of the page (D-553). They come as numbers, so the code of the scene
 * holds no colour (D-43). A time of day gives the light and a weather changes it (D-620).
 */
import type { SceneTime, SceneWeather } from "../sim/data/landscape-words.js";

/**
 * A token of the look that is missing or cannot be read. It is an error of the scene's own code
 * (D-551), so no default stands in for the value.
 */
export class SceneLookError extends Error {
  constructor(readonly token: string) {
    super(`The token ${token} is missing or cannot be read.`);
    this.name = "SceneLookError";
  }
}

/** A light, with its colour as 0xRRGGBB. */
type Light = { colour: number; strength: number };

/** A colour laid over the scene. */
type Layer = { colour: number; opacity: number };

/** The two words by which a map names its light (D-620). */
export type SceneHour = { time: SceneTime; weather: SceneWeather };

/** What a time of day gives, under a clear sky. */
export type TimeLight = {
  sky: number;
  daylightAbove: Light;
  daylightSide: Light;
  shadowStrength: number;
  /**
   * The warmth of the full streak. Its strength is that of the hour, since a warm light hides the same
   * warmth and the cold one of the night turns grey under a weak one.
   */
  warmth: Layer;
};

/** What a weather makes of the light of any time of day; every number but `fogStrength` is a share. */
export type WeatherLight = {
  /** How much of the light from the side is lost. */
  dimming: number;
  /** How much of what is left of it comes from above instead. */
  spreading: number;
  /** The colour the sky is drawn toward, as it looks in full light, and how far. */
  sky: { colour: number; share: number };
  fogStrength: number;
  /** How much of the colour of the sky the far strips take. */
  haze: number;
  /** How much of the strength of the shadows is lost. */
  shadowWeakening: number;
};

/** What moves in a weather: its word, and the layers it is drawn with, null for one it lacks. */
export type MovingWeather = {
  weather: SceneWeather;
  /** The flakes of snow or the grains of dust. */
  grain: Layer | null;
  /** The soft bands that drift behind the props. */
  band: Layer | null;
};

export type Styles = Pick<CSSStyleDeclaration, "getPropertyValue">;

const COLOUR = /^#[0-9a-f]{6}$/i;
const NUMBER = /^(?:\d+|\d*\.\d+)$/;

/** The hour of a scene with no map, such as a drawing looked at alone. */
const CLEAR_NOON: SceneHour = { time: "noon", weather: "clear" };

/** How the names of the tokens of a time begin; those of noon are the scene's common ones. */
const TIME_TOKENS: Record<SceneTime, string> = {
  dawn: "--scene-dawn",
  morning: "--scene-morning",
  noon: "--scene",
  afternoon: "--scene-afternoon",
  sunset: "--scene-sunset",
  dusk: "--scene-dusk",
  night: "--scene-night",
};

/** How the names of the tokens of a weather begin, and the layers that move in it, null where none does. */
const WEATHER_TOKENS: Record<
  Exclude<SceneWeather, "clear">,
  { start: string; layers: readonly ("grain" | "band")[] | null }
> = {
  overcast: { start: "--scene-overcast", layers: null },
  fog: { start: "--scene-mist", layers: ["band"] },
  lightSnow: { start: "--scene-light-snow", layers: ["grain"] },
  heavySnow: { start: "--scene-heavy-snow", layers: ["grain"] },
  blizzard: { start: "--scene-blizzard", layers: ["grain", "band"] },
  dust: { start: "--scene-dust", layers: ["grain", "band"] },
  // The heat moves the landscape itself and lays nothing over it.
  heat: { start: "--scene-heat", layers: [] },
};

/** Where the red, the green and the blue stand in 0xRRGGBB. */
const CHANNELS = [16, 8, 0] as const;

/** A colour, each channel of it made from the same channel of two others. */
function channelsOf(
  a: number,
  b: number,
  made: (a: number, b: number) => number,
): number {
  return CHANNELS.reduce<number>((colour, shift) => {
    const channel = made((a >> shift) & 0xff, (b >> shift) & 0xff);
    return colour | (Math.round(channel) << shift);
  }, 0);
}

/** A channel of sRGB, from 0 to 255, as a share of the full light. */
function lightOf(channel: number): number {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

/** The channel of sRGB, from 0 to 255, that shows a share of the full light. */
function channelOf(light: number): number {
  return (
    255 *
    (light <= 0.0031308 ? light * 12.92 : 1.055 * light ** (1 / 2.4) - 0.055)
  );
}

/** One light that lights as two together. */
function lightsTogether(a: Light, b: Light): Light {
  if (b.strength === 0) return a;
  const strength = a.strength + b.strength;
  const colour = channelsOf(a.colour, b.colour, (one, other) =>
    channelOf(
      (lightOf(one) * a.strength + lightOf(other) * b.strength) / strength,
    ),
  );
  return { colour, strength };
}

/**
 * The sky drawn toward the colour of the weather. That colour is first made as dark as the sky, so that a
 * snowfall which pales the sky of noon does not light up that of the night.
 */
function skyUnder(sky: number, { colour, share }: WeatherLight["sky"]): number {
  const level = Math.max(...CHANNELS.map((shift) => (sky >> shift) & 0xff));
  return channelsOf(
    sky,
    colour,
    (own, drawn) => own + ((drawn * level) / 255 - own) * share,
  );
}

/** The light of a scene: that of its time of day, changed by its weather. */
export function joinedLight(time: TimeLight, weather: WeatherLight) {
  const { colour, strength } = time.daylightSide;
  const left = strength * (1 - weather.dimming);
  const spread = left * weather.spreading;
  return {
    /** The colour of the sky, which is also the colour of the fog. */
    sky: skyUnder(time.sky, weather.sky),
    daylightAbove: lightsTogether(time.daylightAbove, {
      colour,
      strength: spread,
    }),
    daylightSide: { colour, strength: left - spread },
    shadowStrength: time.shadowStrength * (1 - weather.shadowWeakening),
    fogStrength: weather.fogStrength,
    haze: weather.haze,
    warmth: time.warmth,
  };
}

/** Reads tokens from the styles, each in the one form its kind of value has. */
function tokenReader(styles: Styles) {
  const written = (token: string, form: RegExp) => {
    const value = styles.getPropertyValue(token).trim();
    if (!form.test(value)) throw new SceneLookError(token);
    return value;
  };
  const number = (token: string) => {
    const value = Number(written(token, NUMBER));
    if (!Number.isFinite(value)) throw new SceneLookError(token);
    return value;
  };
  return {
    /** The colour "#rrggbb" as the number 0xRRGGBB, the form three.js takes. */
    colour: (token: string) =>
      Number.parseInt(written(token, COLOUR).slice(1), 16),
    number,
    /** A number that is a part of a whole; over 1 it would turn a light into a negative one. */
    share(token: string) {
      const value = number(token);
      if (value > 1) throw new SceneLookError(token);
      return value;
    },
  };
}

type TokenReader = ReturnType<typeof tokenReader>;

function readTime(read: TokenReader, time: SceneTime): TimeLight {
  const start = TIME_TOKENS[time];
  const light = (name: string): Light => ({
    colour: read.colour(`${start}-${name}`),
    strength: read.number(`${start}-${name}-strength`),
  });
  return {
    sky: read.colour(`${start}-sky`),
    daylightAbove: light("daylight-above"),
    daylightSide: light("daylight-side"),
    shadowStrength: read.share(`${start}-shadow-strength`),
    warmth: {
      colour: read.colour("--scene-warmth"),
      opacity: read.share(`${start}-warmth-opacity`),
    },
  };
}

function readWeather(read: TokenReader, weather: SceneWeather): WeatherLight {
  if (weather === "clear")
    // Clear weather changes nothing, so the fog of clear air is all the tokens hold of it.
    return {
      dimming: 0,
      spreading: 0,
      sky: { colour: 0, share: 0 },
      fogStrength: read.number("--scene-fog-strength"),
      haze: 0,
      shadowWeakening: 0,
    };
  const { start } = WEATHER_TOKENS[weather];
  return {
    dimming: read.share(`${start}-dimming`),
    spreading: read.share(`${start}-spreading`),
    sky: {
      colour: read.colour(`${start}-sky`),
      share: read.share(`${start}-sky-share`),
    },
    fogStrength: read.number(`${start}-fog-strength`),
    haze: read.share(`${start}-haze`),
    shadowWeakening: read.share(`${start}-shadow-weakening`),
  };
}

/** What moves in a weather; null where nothing does. */
function readMoving(
  read: TokenReader,
  weather: SceneWeather,
): MovingWeather | null {
  if (weather === "clear") return null;
  const { start, layers } = WEATHER_TOKENS[weather];
  if (layers === null) return null;
  const layer = (name: "grain" | "band"): Layer | null =>
    layers.includes(name)
      ? {
          colour: read.colour(`${start}-${name}`),
          opacity: read.share(`${start}-${name}-opacity`),
        }
      : null;
  return { weather, grain: layer("grain"), band: layer("band") };
}

/** The look of a scene at an hour, that of a clear noon where none is given. */
export function readSceneLook(
  styles: Styles,
  { time, weather }: SceneHour = CLEAR_NOON,
) {
  const read = tokenReader(styles);
  const { colour, number } = read;
  return {
    ...joinedLight(readTime(read, time), readWeather(read, weather)),
    moving: readMoving(read, weather),
    /** The colour of the stars; null at every hour but a clear night (D-1300). */
    stars:
      time === "night" && weather === "clear"
        ? colour("--scene-night-star")
        : null,
    firelight: {
      colour: colour("--scene-firelight"),
      strength: number("--scene-firelight-strength"),
      smallShare: number("--scene-firelight-small-share"),
    },
    glowStrength: number("--scene-glow-strength"),
    blurStrength: number("--scene-blur-strength"),
    /** The full gold of a completion, the same at every hour (D-620). */
    gold: {
      colour: colour("--scene-gold"),
      opacity: read.share("--scene-gold-opacity"),
    },
    chill: {
      colour: colour("--scene-chill"),
      opacity: number("--scene-chill-opacity"),
    },
    frost: {
      fill: colour("--scene-frost-fill"),
      outline: colour("--scene-frost-outline"),
      crystal: colour("--scene-frost-crystal"),
    },
    specks: {
      light: colour("--scene-speck-light"),
      dark: colour("--scene-speck-dark"),
    },
    otulinaGlow: {
      colour: colour("--scene-otulina-glow"),
      coreOpacity: number("--scene-otulina-glow-core-opacity"),
      rimOpacity: number("--scene-otulina-glow-rim-opacity"),
    },
  };
}

export type SceneLook = ReturnType<typeof readSceneLook>;
