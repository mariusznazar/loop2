/**
 * The colours and strengths of the scene's light and of what is drawn over it, read from the design
 * tokens in the styles of the page (D-553). They come as numbers, so the code of the scene holds no
 * colour (D-43).
 */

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

type Styles = Pick<CSSStyleDeclaration, "getPropertyValue">;

const COLOUR = /^#[0-9a-f]{6}$/i;
const NUMBER = /^(?:\d+|\d*\.\d+)$/;

export function readSceneLook(styles: Styles) {
  const written = (token: string, form: RegExp) => {
    const value = styles.getPropertyValue(token).trim();
    if (!form.test(value)) throw new SceneLookError(token);
    return value;
  };
  /** The colour "#rrggbb" as the number 0xRRGGBB, the form three.js takes. */
  const colour = (token: string) =>
    Number.parseInt(written(token, COLOUR).slice(1), 16);
  const number = (token: string) => {
    const value = Number(written(token, NUMBER));
    if (!Number.isFinite(value)) throw new SceneLookError(token);
    return value;
  };

  return {
    /** The colour of the sky in daylight, which is also the colour of the fog. */
    sky: colour("--scene-sky"),
    daylightAbove: {
      colour: colour("--scene-daylight-above"),
      strength: number("--scene-daylight-above-strength"),
    },
    daylightSide: {
      colour: colour("--scene-daylight-side"),
      strength: number("--scene-daylight-side-strength"),
    },
    firelight: {
      colour: colour("--scene-firelight"),
      strength: number("--scene-firelight-strength"),
      smallShare: number("--scene-firelight-small-share"),
    },
    fogStrength: number("--scene-fog-strength"),
    shadowStrength: number("--scene-shadow-strength"),
    glowStrength: number("--scene-glow-strength"),
    blurStrength: number("--scene-blur-strength"),
    tint: {
      cool: {
        colour: colour("--scene-tint-cool"),
        opacity: number("--scene-tint-cool-opacity"),
      },
      warm: {
        colour: colour("--scene-tint-warm"),
        opacity: number("--scene-tint-warm-opacity"),
      },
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
      bright: colour("--scene-speck-bright"),
      faint: colour("--scene-speck-faint"),
    },
    otulinaGlow: {
      colour: colour("--scene-otulina-glow"),
      coreOpacity: number("--scene-otulina-glow-core-opacity"),
      rimOpacity: number("--scene-otulina-glow-rim-opacity"),
    },
  };
}

export type SceneLook = ReturnType<typeof readSceneLook>;
