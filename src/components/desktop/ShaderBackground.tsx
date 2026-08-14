import { useEffect, useRef } from "react";
import { useSystemStore } from "../../stores/systemStore";
import { glsl } from "../../styles/palette";

const VERTEX_SHADER = `
attribute vec4 aVertexPosition;
void main() {
  gl_Position = aVertexPosition;
}
`;

/**
 * Plasma-ribbon field over a deep purple -> electric violet ground. Groups of
 * warped, drifting lines are accumulated additively in violet/magenta tones,
 * one group per weight, so they read as luminous neon strands rather than a
 * single tinted band. uActivity is driven by the AI core state. No cyan/aqua
 * anywhere in this component — the identity is purple -> violet -> electric
 * purple.
 */
const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 iResolution;
uniform float iTime;
uniform float uActivity;

const float overallSpeed = 0.16;
const float gridSmoothWidth = 0.015;
const float scale = 5.0;
const float minLineWidth = 0.006;
const float maxLineWidth = 0.10;
const float lineSpeed = 1.0 * overallSpeed;
const float lineAmplitude = 1.0;
const float lineFrequency = 0.2;
const float warpSpeed = 0.2 * overallSpeed;
const float warpFrequency = 0.5;
const float warpAmplitude = 1.0;
const float offsetFrequency = 0.5;
const float offsetSpeed = 1.33 * overallSpeed;
const float minOffsetSpread = 0.6;
const float maxOffsetSpread = 2.0;
const int linesPerGroup = 10;

// luminous violet/purple ribbon tones, with a soft magenta highlight
const vec3 LINE_ELECTRIC = ${glsl("lineElectric")};
const vec3 LINE_VIOLET = ${glsl("lineViolet")};
const vec3 LINE_MAGENTA = ${glsl("lineMagenta")};

// deep purple -> electric violet ground
const vec3 BG_DEEP_PURPLE = ${glsl("bgDeepPurple")};
const vec3 BG_DARK_VIOLET = ${glsl("bgDarkViolet")};
const vec3 BG_ROYAL_PURPLE = ${glsl("bgRoyalPurple")};
const vec3 BG_VIBRANT_VIOLET = ${glsl("bgVibrantViolet")};
const vec3 BG_ELECTRIC_PURPLE = ${glsl("bgElectricPurple")};
const vec3 BG_SOFT_VIOLET = ${glsl("bgSoftViolet")};

#define drawCircle(pos, radius, coord) smoothstep(radius + gridSmoothWidth, radius, length(coord - (pos)))
#define drawSmoothLine(pos, halfWidth, t) smoothstep(halfWidth, 0.0, abs(pos - (t)))
#define drawCrispLine(pos, halfWidth, t) smoothstep(halfWidth + gridSmoothWidth, halfWidth, abs(pos - (t)))

float random(float t) {
  return (cos(t) + cos(t * 1.3 + 1.3) + cos(t * 1.4 + 1.4)) / 3.0;
}

float getPlasmaY(float x, float horizontalFade, float offset) {
  return random(x * lineFrequency + iTime * lineSpeed) * horizontalFade * lineAmplitude + offset;
}

vec3 drawGroup(vec2 space, float horizontalFade, float seed, vec3 color, float weight) {
  vec3 acc = vec3(0.0);
  for (int l = 0; l < linesPerGroup; l++) {
    float fl = float(l) + seed;
    float normalizedLineIndex = float(l) / float(linesPerGroup);
    float offsetTime = iTime * offsetSpeed;
    float offsetPosition = fl + space.x * offsetFrequency;
    float rand = random(offsetPosition + offsetTime) * 0.5 + 0.5;
    float halfWidth = mix(minLineWidth, maxLineWidth, rand * horizontalFade) / 2.0;
    float offset = random(offsetPosition + offsetTime * (1.0 + normalizedLineIndex))
                 * mix(minOffsetSpread, maxOffsetSpread, horizontalFade);
    float linePosition = getPlasmaY(space.x + seed, horizontalFade, offset);
    float line = drawSmoothLine(linePosition, halfWidth, space.y) / 2.0
               + drawCrispLine(linePosition, halfWidth * 0.15, space.y);

    // a lone travelling glint riding each ribbon
    float circleX = mod(fl + iTime * lineSpeed, 25.0) - 12.0;
    vec2 circlePosition = vec2(circleX, getPlasmaY(circleX + seed, horizontalFade, offset));
    float circle = drawCircle(circlePosition, 0.012, space) * 4.0;

    acc += (line + circle) * color * rand * weight;
  }
  return acc;
}

void main() {
  vec2 fragCoord = gl_FragCoord.xy;
  vec2 uv = fragCoord.xy / iResolution.xy;
  vec2 space = (fragCoord - iResolution.xy / 2.0) / iResolution.x * 2.0 * scale;

  float horizontalFade = 1.0 - (cos(uv.x * 6.28) * 0.5 + 0.5);
  // keep the ribbons alive edge-to-edge rather than pinching them out
  horizontalFade = mix(0.35, 1.0, horizontalFade);

  space.y += random(space.x * warpFrequency + iTime * warpSpeed) * warpAmplitude * (0.5 + horizontalFade);
  space.x += random(space.y * warpFrequency + iTime * warpSpeed + 2.0) * warpAmplitude * horizontalFade;

  // smooth 135deg multi-stop ground: deep purple -> dark violet -> royal
  // purple -> vibrant violet, diagonal across the viewport, dark at the
  // edges and brighter purple toward the centre
  vec2 centered = (uv - 0.5) * vec2(iResolution.x / iResolution.y, 1.0);
  float diag = clamp((uv.x + (1.0 - uv.y)) * 0.5, 0.0, 1.0);
  vec3 bg;
  if (diag < 0.30) {
    bg = mix(BG_DEEP_PURPLE, BG_DARK_VIOLET, diag / 0.30);
  } else if (diag < 0.60) {
    bg = mix(BG_DARK_VIOLET, BG_ROYAL_PURPLE, (diag - 0.30) / 0.30);
  } else {
    bg = mix(BG_ROYAL_PURPLE, BG_VIBRANT_VIOLET, (diag - 0.60) / 0.40);
  }

  // subtle radial violet illumination behind the shader waves, centred
  float radial = 1.0 - smoothstep(0.0, 0.9, length(centered));
  bg = mix(bg, BG_ELECTRIC_PURPLE, radial * 0.22);

  // soft violet accent tucked into the far corners only, for depth
  float cornerFactor = smoothstep(0.65, 1.25, length(centered));
  bg = mix(bg, BG_SOFT_VIOLET, cornerFactor * 0.06);

  float boost = 0.7 + uActivity * 0.55;
  vec3 lines = vec3(0.0);
  lines += drawGroup(space, horizontalFade, 0.0, LINE_ELECTRIC, 0.24);
  lines += drawGroup(space, horizontalFade, 7.3, LINE_VIOLET, 0.16);
  lines += drawGroup(space, horizontalFade, 13.9, LINE_MAGENTA, 0.10);

  // vignette so the spatial canvas falls off toward the corners — darker
  // edges, brighter purple centre, per the requested depth/contrast
  float vignette = 1.0 - smoothstep(0.55, 1.2, length(centered)) * 0.4;
  // and pull the ribbons back behind the AI core so it stays legible
  float coreClear = smoothstep(0.09, 0.30, length(centered));
  vec3 col = bg + lines * boost * vignette * mix(0.25, 1.0, coreClear);

  gl_FragColor = vec4(col, 1.0);
}
`;

const ACTIVITY: Record<string, number> = {
  idle: 0,
  listening: 0.3,
  thinking: 0.6,
  processing: 1,
  speaking: 0.75,
  error: 0.85,
};

function loadShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("Shader compile error:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function initShaderProgram(gl: WebGLRenderingContext) {
  const vertexShader = loadShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragmentShader = loadShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vertexShader || !fragmentShader) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Shader program link error:", gl.getProgramInfoLog(program));
    return null;
  }
  return program;
}

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activityRef = useRef(0);

  // read core state outside of React so the shader never triggers a re-render
  useEffect(() => {
    const apply = (state: string) => {
      activityRef.current = ACTIVITY[state] ?? 0;
    };
    apply(useSystemStore.getState().coreState);
    return useSystemStore.subscribe((s) => apply(s.coreState));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) {
      console.warn("WebGL not supported — falling back to the CSS gradient ground.");
      return;
    }

    const program = initShaderProgram(gl);
    if (!program) return;

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const vertexPosition = gl.getAttribLocation(program, "aVertexPosition");
    const uResolution = gl.getUniformLocation(program, "iResolution");
    const uTime = gl.getUniformLocation(program, "iTime");
    const uActivity = gl.getUniformLocation(program, "uActivity");

    // the ground is soft and blurry — rendering it at 1x is free quality
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let smoothed = 0;
    const start = performance.now();

    const render = () => {
      const time = (performance.now() - start) / 1000;
      // ease toward the target so state changes ripple in rather than snap
      smoothed += (activityRef.current - smoothed) * 0.03;

      gl.useProgram(program);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uActivity, smoothed);

      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.vertexAttribPointer(vertexPosition, 2, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(vertexPosition);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}
