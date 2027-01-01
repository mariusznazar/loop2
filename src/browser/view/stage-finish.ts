/**
 * The finish of the scene on the stage: what is done to the finished picture before it reaches the canvas.
 * Bright places glow, the top of the picture is blurred, the stars come in sharp, the warmth of the streak
 * or the gold of a completion colours it and the cold layer of a death of cold lies over it. Colours and
 * strengths come from the look (D-553); how far a glow reaches and where the blur begins are geometry and
 * stand here.
 */
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  HalfFloatType,
  LinearFilter,
  LinearSRGBColorSpace,
  Mesh,
  OrthographicCamera,
  SRGBColorSpace,
  ShaderMaterial,
  Vector2,
  WebGLRenderTarget,
} from "three";
import type { Camera, IUniform, Scene, WebGLRenderer } from "three";
import { SCENE } from "../sim/data/scene.js";
import { USUAL_VIEW, type ViewRect } from "./scene-closer-view.js";
import type { SceneLook } from "./scene-look.js";
import type { SceneShown } from "./scene-timeline.js";

/**
 * From what light on a place glows, where 1 is the most a channel of the screen shows. The brightest
 * channel of the snow has 0.8 by day and 1.1 at the full fire, and that of the whitest thing right at the
 * fire 2.2, so only what gives light of its own glows.
 */
const GLOW_FROM = 2.3;

/** How far a glow spreads: the standard deviation of its fall, in pixels of the scene. */
const GLOW_SPREAD = 6;

/** The line of the scene under which nothing is blurred; the tallest figure reaches line 72. */
const BLUR_LINE = 64;

/** How many places of the picture one place of the blur is made of. */
const BLUR_SAMPLES = 32;

const VERTEX = `
varying vec2 place;
void main() {
  place = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}`;

/** The light over `GLOW_FROM`, by the brightest channel, one place for each pixel of the scene. */
const BRIGHT = `
varying vec2 place;
uniform sampler2D picture;
void main() {
  vec3 light = sRGBTransferEOTF( texture2D( picture, place ) ).rgb;
  float brightest = max( light.r, max( light.g, light.b ) );
  float over = max( brightest - ${GLOW_FROM.toFixed(2)}, 0.0 );
  gl_FragColor = vec4( light * over / max( brightest, 1.0 ), 1.0 );
}`;

/** One of the two ways, across and down, in which the glow is spread. */
const SPREAD = `
varying vec2 place;
uniform sampler2D bright;
uniform vec2 way;
void main() {
  vec3 sum = vec3( 0.0 );
  float whole = 0.0;
  for ( int i = - ${3 * GLOW_SPREAD}; i <= ${3 * GLOW_SPREAD}; i ++ ) {
    float far = float( i ) / ${GLOW_SPREAD.toFixed(1)};
    float weight = exp( - 0.5 * far * far );
    sum += weight * texture2D( bright, place + float( i ) * way ).rgb;
    whole += weight;
  }
  gl_FragColor = vec4( sum / whole, 1.0 );
}`;

/**
 * The glow and the blur work on light; the hue of the warmth or the gold and the cold layer on the colours
 * the screen is given. Both layers lay their hue as `mix-blend-mode: color` of CSS does (`layered` is its
 * formula), which keeps a brightness of its own reckoning. The cold layer is that and no more. The warmth
 * and the gold then get back the exact WCAG luminance of the picture, so that neither the streak nor a
 * completion lights or darkens the scene and a night solved stays dark (D-620). A colour outside the
 * range of the screen is drawn toward the grey of its own brightness (`inRange`).
 */
const FINISH = `
varying vec2 place;
uniform sampler2D picture;
uniform sampler2D glow;
uniform float glowStrength;
uniform float blurStrength;
uniform vec3 star;
// The line of the scene at the upper edge of the picture, and how many of the scene's lines it holds.
uniform vec2 seenLines;
uniform vec3 hue;
uniform float hueOpacity;
uniform vec3 chill;
uniform float chillOpacity;
// How much of this picture covers the one that stands on the canvas.
uniform float cover;

// The level is named, as the pictures have only one: a read that picks its own inside the loop of the blur
// makes Direct3D warn in the console (X3595).
vec3 lightAt( const in vec2 at ) {
  return sRGBTransferEOTF( textureLod( picture, at, 0.0 ) ).rgb
    + glowStrength * textureLod( glow, at, 0.0 ).rgb;
}

// One way out: with an early one Direct3D warns in the console of a value it may not have (X4000).
vec3 blurred() {
  float line = seenLines.x + ( 1.0 - place.y ) * seenLines.y;
  float up = max( 1.0 - line / ${BLUR_LINE.toFixed(1)}, 0.0 );
  vec3 light = lightAt( place );
  if ( up > 0.0 ) {
    vec2 radius = blurStrength * up * up
      / vec2( ${SCENE.width.toFixed(1)}, ${SCENE.height.toFixed(1)} );
    vec3 sum = vec3( 0.0 );
    for ( int i = 0; i < ${BLUR_SAMPLES}; i ++ ) {
      // The golden angle spreads the places evenly over a disc.
      float turn = float( i ) * 2.39996;
      float away = sqrt( ( float( i ) + 0.5 ) / ${BLUR_SAMPLES.toFixed(1)} );
      sum += lightAt( place + away * radius * vec2( cos( turn ), sin( turn ) ) );
    }
    light = sum / ${BLUR_SAMPLES.toFixed(1)};
  }
  return light;
}

vec3 inRange( const in vec3 colour, const in float level ) {
  float low = min( colour.r, min( colour.g, colour.b ) );
  float high = max( colour.r, max( colour.g, colour.b ) );
  vec3 drawn = colour;
  if ( low < 0.0 ) drawn = level + ( drawn - level ) * level / ( level - low );
  if ( high > 1.0 )
    drawn = level + ( drawn - level ) * ( 1.0 - level ) / ( high - level );
  return drawn;
}

vec3 layered( const in vec3 under, const in vec3 layer, const in float opacity ) {
  const vec3 SHARES = vec3( 0.3, 0.59, 0.11 );
  float level = dot( under, SHARES );
  vec3 laid = inRange( layer + level - dot( layer, SHARES ), level );
  return mix( under, laid, opacity );
}

vec3 lightOf( const in vec3 written ) {
  return sRGBTransferEOTF( vec4( written, 1.0 ) ).rgb;
}

vec3 writtenOf( const in vec3 light ) {
  return sRGBTransferOETF( vec4( clamp( light, 0.0, 1.0 ), 1.0 ) ).rgb;
}

vec3 hued( const in vec3 written ) {
  float kept = luminance( lightOf( written ) );
  vec3 light = lightOf( layered( written, hue, hueOpacity ) );
  light *= kept / max( luminance( light ), 1e-6 );
  return writtenOf( inRange( light, kept ) );
}

// The picture is clear only where a star stands with nothing over it.
vec3 starred( const in vec3 written ) {
  return mix( star, written, clamp( textureLod( picture, place, 0.0 ).a, 0.0, 1.0 ) );
}

void main() {
  vec3 written = hued( starred( writtenOf( blurred() ) ) );
  gl_FragColor = vec4( layered( written, chill, chillOpacity ), cover );
}`;

/** The browser gives no picture the finish can work on, so nothing of the scene can be drawn. */
class StageFinishError extends Error {
  constructor() {
    super("The browser gives no picture for the finish of the scene.");
    this.name = "StageFinishError";
  }
}

export type StageFinish = {
  /** Fits the finish to the canvas; asked for after each change of its size and each regain of its context. */
  fit: () => void;
  /**
   * Draws the scene on the canvas as the finish leaves it; `view` is the part of the scene seen. With an
   * `opacity` under 1 it is laid over the picture that stands on the canvas.
   */
  draw: (
    scene: Scene,
    camera: Camera,
    strengths: SceneShown["strengths"],
    view?: ViewRect,
    opacity?: number,
  ) => void;
  /** Gives back all that is held of the graphics card. */
  release: () => void;
};

/** A colour as the screen is given it, which the layers of the finish count on, and not as light. */
const writtenColour = (hex: number) =>
  new Color().setHex(hex, LinearSRGBColorSpace);

/** One triangle that covers the whole canvas. */
function coverGeometry(): BufferGeometry {
  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3),
  );
  geometry.setAttribute(
    "uv",
    new Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2),
  );
  return geometry;
}

/** A picture on the graphics card in half-precision numbers, which hold light brighter than the screen's. */
function pictureOf(width: number, height: number): WebGLRenderTarget {
  return new WebGLRenderTarget(width, height, {
    type: HalfFloatType,
    minFilter: LinearFilter,
    magFilter: LinearFilter,
    depthBuffer: false,
  });
}

/**
 * The picture the scene is drawn on. The library mixes the fog and the glow of Otulina in the colours it
 * writes, and writes light to a picture but colours of the screen to the canvas. By the mark of a picture
 * for a headset it writes here as to the canvas, so both look the same with the finish as without it.
 */
function scenePicture(): WebGLRenderTarget {
  const picture = pictureOf(1, 1);
  picture.texture.colorSpace = SRGBColorSpace;
  return Object.assign(picture, { isXRRenderTarget: true });
}

function stepOf(
  fragmentShader: string,
  uniforms: Record<string, IUniform>,
): ShaderMaterial {
  return new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
  });
}

export function createFinish(
  renderer: WebGLRenderer,
  { sky, stars, glowStrength, blurStrength, warmth, gold, chill }: SceneLook,
): StageFinish {
  const { width, height } = SCENE;
  const picture = scenePicture();
  const bright = pictureOf(width, height);
  const across = pictureOf(width, height);
  const glow = pictureOf(width, height);
  const pictures = [picture, bright, across, glow];

  const warmthColour = writtenColour(warmth.colour);
  const goldColour = writtenColour(gold.colour);
  const uniforms = {
    picture: { value: picture.texture },
    glow: { value: glow.texture },
    glowStrength: { value: glowStrength },
    blurStrength: { value: blurStrength },
    star: { value: writtenColour(stars ?? sky) },
    seenLines: { value: new Vector2(USUAL_VIEW.y, USUAL_VIEW.height) },
    hue: { value: warmthColour },
    hueOpacity: { value: 0 },
    chill: { value: writtenColour(chill.colour) },
    chillOpacity: { value: 0 },
    cover: { value: 1 },
  };
  const brightStep = stepOf(BRIGHT, { picture: uniforms.picture });
  const acrossStep = stepOf(SPREAD, {
    bright: { value: bright.texture },
    way: { value: new Vector2(1 / width, 0) },
  });
  const downStep = stepOf(SPREAD, {
    bright: { value: across.texture },
    way: { value: new Vector2(0, 1 / height) },
  });
  const finishStep = stepOf(FINISH, uniforms);
  const steps = [brightStep, acrossStep, downStep, finishStep];

  const cover = new Mesh(coverGeometry());
  cover.frustumCulled = false;
  // The triangle needs no camera, but the library asks for one.
  const nowhere = new OrthographicCamera();

  function take(step: ShaderMaterial, onto: WebGLRenderTarget | null): void {
    cover.material = step;
    renderer.setRenderTarget(onto);
    renderer.render(cover, nowhere);
  }

  return {
    fit() {
      const context = renderer.getContext();
      const { width: wide, height: down } = renderer.domElement;
      picture.setSize(wide, down);
      for (const each of pictures) {
        renderer.setRenderTarget(each);
        const answer = context.checkFramebufferStatus(context.FRAMEBUFFER);
        if (answer !== context.FRAMEBUFFER_COMPLETE && !context.isContextLost())
          throw new StageFinishError();
      }
    },
    draw(scene, camera, strengths, view = USUAL_VIEW, opacity = 1) {
      uniforms.seenLines.value.set(view.y, view.height);
      // The gold takes the place of the warmth, so a completion looks the same after any streak.
      const solved = strengths.gold > 0;
      uniforms.hue.value = solved ? goldColour : warmthColour;
      uniforms.hueOpacity.value = solved
        ? gold.opacity * strengths.gold
        : warmth.opacity * strengths.warmth;
      uniforms.chillOpacity.value = chill.opacity * strengths.cold;
      renderer.setRenderTarget(picture);
      renderer.render(scene, camera);
      take(brightStep, bright);
      take(acrossStep, across);
      take(downStep, glow);
      const laidOver = opacity < 1;
      uniforms.cover.value = opacity;
      finishStep.transparent = laidOver;
      renderer.autoClear = !laidOver;
      take(finishStep, null);
      renderer.autoClear = true;
    },
    release() {
      for (const each of pictures) each.dispose();
      for (const step of steps) step.dispose();
      cover.geometry.dispose();
    },
  };
}
