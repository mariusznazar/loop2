/**
 * The finish of the scene on the stage: what is done to the finished picture before it reaches the canvas.
 * Bright places glow, the top of the picture is blurred, a tint of the streak's warmth or of the gold of
 * a completion colours it and the cold layer of a death of cold lies over it. Colours and strengths come
 * from the look (D-553); how far a glow reaches and where the blur begins are geometry and stand here.
 */
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  HalfFloatType,
  LinearFilter,
  LinearSRGBColorSpace,
  Matrix3,
  Mesh,
  OrthographicCamera,
  SRGBColorSpace,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderTarget,
} from "three";
import type { Camera, IUniform, Scene, WebGLRenderer } from "three";
import { SCENE, SCENE_TINT } from "../sim/data/scene.js";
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

/** The line under which nothing is blurred; the tallest figure reaches line 72. */
const BLUR_LINE = 64;

/** How many places of the picture one place of the blur is made of. */
const BLUR_SAMPLES = 32;

/** From the light of the channels of sRGB to that of the three kinds of cones that OKLab counts with. */
const CONES = new Matrix3(
  ...[0.4122214708, 0.5363325363, 0.0514459929],
  ...[0.2119034982, 0.6806995451, 0.1073969566],
  ...[0.0883024619, 0.2817188376, 0.6299787005],
);

/** From the cube roots of the cones to the lightness and the two axes of colour of OKLab. */
const OKLAB = new Matrix3(
  ...[0.2104542553, 0.793617785, -0.0040720468],
  ...[1.9779984951, -2.428592205, 0.4505937099],
  ...[0.0259040371, 0.7827717662, -0.808675766],
);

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
 * The glow and the blur work on light; the tint and the cold layer on the colours the screen is given. Both
 * layers lay their hue as `mix-blend-mode: color` of CSS does (`layered` is its formula), which keeps a
 * brightness of its own reckoning. The cold layer is that and no more. The tint then gets back the exact
 * WCAG luminance of the picture, so that the streak never lights or darkens the scene. A colour outside the
 * range of the screen is drawn toward the grey of its own brightness (`inRange`).
 */
const FINISH = `
varying vec2 place;
uniform sampler2D picture;
uniform sampler2D glow;
uniform float glowStrength;
uniform float blurStrength;
uniform vec3 tint;
uniform float tintOpacity;
uniform vec3 chill;
uniform float chillOpacity;

// The level is named, as the pictures have only one: a read that picks its own inside the loop of the blur
// makes Direct3D warn in the console (X3595).
vec3 lightAt( const in vec2 at ) {
  return sRGBTransferEOTF( textureLod( picture, at, 0.0 ) ).rgb
    + glowStrength * textureLod( glow, at, 0.0 ).rgb;
}

// One way out: with an early one Direct3D warns in the console of a value it may not have (X4000).
vec3 blurred() {
  float line = ( 1.0 - place.y ) * ${SCENE.height.toFixed(1)};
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

vec3 tinted( const in vec3 written ) {
  float kept = luminance( lightOf( written ) );
  vec3 light = lightOf( layered( written, tint, tintOpacity ) );
  light *= kept / max( luminance( light ), 1e-6 );
  return writtenOf( inRange( light, kept ) );
}

void main() {
  vec3 written = tinted( writtenOf( blurred() ) );
  gl_FragColor = vec4( layered( written, chill, chillOpacity ), 1.0 );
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
  /** Draws the scene on the canvas as the finish leaves it. */
  draw: (
    scene: Scene,
    camera: Camera,
    strengths: SceneShown["strengths"],
  ) => void;
  /** Gives back all that is held of the graphics card. */
  release: () => void;
};

/** A colour as the screen is given it, which the tint and the cold layer count on, and not as light. */
const writtenColour = (hex: number) =>
  new Color().setHex(hex, LinearSRGBColorSpace);

/** A colour in OKLCH: its lightness, its strength and the angle of its hue. */
function oklchOf(hex: number): { l: number; c: number; h: number } {
  const { r, g, b } = new Color(hex);
  const cones = new Vector3(r, g, b).applyMatrix3(CONES).toArray();
  const [l, x, y] = new Vector3(...cones.map(Math.cbrt))
    .applyMatrix3(OKLAB)
    .toArray();
  return { l, c: Math.hypot(x, y), h: Math.atan2(y, x) };
}

/**
 * The way from the cool tint to the warm one: the colour goes through OKLCH, by the shorter way round the
 * hues, as `color-mix` of CSS goes, and the opacity evenly.
 */
function tintWay({ cool, warm }: SceneLook["tint"]) {
  const from = oklchOf(cool.colour);
  const to = oklchOf(warm.colour);
  const turn = Math.PI * 2;
  const round = to.h - from.h - turn * Math.round((to.h - from.h) / turn);
  const roots = OKLAB.clone().invert();
  const channels = CONES.clone().invert();

  return (share: number): { colour: Color; opacity: number } => {
    const mixed = (a: number, b: number) => a + (b - a) * share;
    const c = mixed(from.c, to.c);
    const h = from.h + round * share;
    const cones = new Vector3(
      mixed(from.l, to.l),
      c * Math.cos(h),
      c * Math.sin(h),
    ).applyMatrix3(roots);
    const light = cones.multiply(cones.clone().multiply(cones));
    const { x, y, z } = light.applyMatrix3(channels).clampScalar(0, 1);
    return {
      colour: new Color(x, y, z).convertLinearToSRGB(),
      opacity: mixed(cool.opacity, warm.opacity),
    };
  };
}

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
  { glowStrength, blurStrength, tint, chill }: SceneLook,
): StageFinish {
  const { width, height } = SCENE;
  const picture = scenePicture();
  const bright = pictureOf(width, height);
  const across = pictureOf(width, height);
  const glow = pictureOf(width, height);
  const pictures = [picture, bright, across, glow];

  const tintAt = tintWay(tint);
  const uniforms = {
    picture: { value: picture.texture },
    glow: { value: glow.texture },
    glowStrength: { value: glowStrength },
    blurStrength: { value: blurStrength },
    tint: { value: new Color() },
    tintOpacity: { value: 0 },
    chill: { value: writtenColour(chill.colour) },
    chillOpacity: { value: 0 },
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
    draw(scene, camera, strengths) {
      const { warmth, gold } = strengths;
      const { colour, opacity } = tintAt(
        gold === 1 ? 1 : SCENE_TINT.requiredShare * warmth,
      );
      uniforms.tint.value = colour;
      uniforms.tintOpacity.value = opacity;
      uniforms.chillOpacity.value = chill.opacity * strengths.cold;
      renderer.setRenderTarget(picture);
      renderer.render(scene, camera);
      take(brightStep, bright);
      take(acrossStep, across);
      take(downStep, glow);
      take(finishStep, null);
    },
    release() {
      for (const each of pictures) each.dispose();
      for (const step of steps) step.dispose();
      cover.geometry.dispose();
    },
  };
}
