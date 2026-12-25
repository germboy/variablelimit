import { useEffect, useRef, useState } from "react";

import css from "./Light.module.scss";

// Editable look: change these, not the WebGL setup below.
const COLOR_LEFT: [number, number, number] = [1.0, 0.165, 0.427]; // #ff2a6d
const COLOR_MID: [number, number, number] = [0.694, 0.302, 1.0]; // #b14dff
const COLOR_RIGHT: [number, number, number] = [0.0, 0.898, 1.0]; // #00e5ff
const TUBE_Y = 3.5;
const CORE_RADIUS = 0.36;
const CORE_STRENGTH = 0.38;
const UNLIT_SHEATH_RADIUS = 2.35;
const UNLIT_SHEATH_STRENGTH = 0.4;
const BLOOM_RADIUS = 14;
const BLOOM_STRENGTH = 0.4;
const HALO_RADIUS = 78;
const HALO_STRENGTH = 0.34;
const GLOW_STRENGTH = 0.42;
const GLOW_FALLOFF = 170;
const GLOW_WIDTH = 170;
const FLICKER_START = 0.74;
const FLICKER_OFF = 0.08;
const FLICKER_EASE_MS = 14;
const SHIMMER_AMOUNT = 0.045;
const SHIMMER_TRAVEL = 0.08;
const BURST_GAP_MIN_MS = 3800;
const BURST_GAP_MAX_MS = 8600;
const BLINK_COUNT_MIN = 2;
const BLINK_COUNT_MAX = 5;
const CANVAS_HEIGHT = 420;
const MAX_DPR = 2;
const CONTENT_COLUMN_SELECTOR = "[data-light-column]";

const VERT_SRC = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform vec2 uResolution;
uniform vec2 uTube;
uniform float uTubeY;
uniform float uDpr;
uniform float uFlicker;
uniform float uShimmer;
uniform float uTime;
uniform vec3 uColorLeft;
uniform vec3 uColorMid;
uniform vec3 uColorRight;
uniform float uCoreRadius;
uniform float uCoreStrength;
uniform float uUnlitSheathRadius;
uniform float uUnlitSheathStrength;
uniform float uBloomRadius;
uniform float uBloomStrength;
uniform float uHaloRadius;
uniform float uHaloStrength;
uniform float uGlowStrength;
uniform float uGlowFalloff;
uniform float uGlowWidth;
uniform float uFlickerStart;
uniform float uShimmerTravel;

vec3 palette(float t) {
  t = clamp(t, 0.0, 1.0);
  if (t < 0.5) {
    return mix(uColorLeft, uColorMid, t * 2.0);
  }
  return mix(uColorMid, uColorRight, (t - 0.5) * 2.0);
}

float gauss(float dist, float radius) {
  float r = max(radius, 0.001);
  return exp(-(dist * dist) / (2.0 * r * r));
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) / uDpr;
  float tubeLeft = uTube.x;
  float tubeRight = uTube.y;
  float tubeWidth = max(tubeRight - tubeLeft, 1.0);

  float xOnTube = clamp(px.x, tubeLeft, tubeRight);
  vec2 delta = vec2(px.x - xOnTube, px.y - uTubeY);
  float dist = length(delta);

  float along = clamp((px.x - tubeLeft) / tubeWidth, 0.0, 1.0);
  vec3 neon = palette(along);
  if (px.x < tubeLeft) {
    neon = uColorLeft;
  } else if (px.x > tubeRight) {
    neon = uColorRight;
  }

  float travel = 0.5 + 0.5 * sin(along * 9.42477796 - uTime * 0.72);
  float idle = uShimmer * mix(1.0 - uShimmerTravel, 1.0 + uShimmerTravel, travel);
  float rightEnd = smoothstep(uFlickerStart, 0.97, along);
  float localEmit = mix(1.0, uFlicker, rightEnd) * idle;

  float core = gauss(dist, uCoreRadius);
  float tubeBody = gauss(dist, uUnlitSheathRadius);
  float localBloom = gauss(dist, uBloomRadius) * uBloomStrength * localEmit;
  float halo = gauss(dist, uHaloRadius) * uHaloStrength * idle;

  float spillY = max(px.y - uTubeY, 0.0);
  float gutterDist = 0.0;
  if (px.x < tubeLeft) {
    gutterDist = tubeLeft - px.x;
  } else if (px.x > tubeRight) {
    gutterDist = px.x - tubeRight;
  }
  float spill =
    exp(-spillY / uGlowFalloff) *
    exp(-gutterDist / uGlowWidth) *
    uGlowStrength *
    mix(1.0, idle, 0.65);

  float bodyStrength = mix(uUnlitSheathStrength, 1.05, localEmit);
  vec3 color = vec3(0.0);
  color += neon * tubeBody * bodyStrength;
  color += mix(neon, vec3(1.0), 0.45) * core * uCoreStrength * localEmit;
  color += neon * localBloom;
  color += neon * halo;
  color += neon * spill;

  float alpha = clamp(max(color.r, max(color.g, color.b)), 0.0, 1.0);
  gl_FragColor = vec4(color, alpha);
}
`;

const compileShader = (
  gl: WebGLRenderingContext,
  type: number,
  source: string,
) => {
  const shader = gl.createShader(type);
  if (!shader) {
    return null;
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const createProgram = (gl: WebGLRenderingContext) => {
  const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vert || !frag) {
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    return null;
  }
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
};

const randomBetween = (min: number, max: number) =>
  min + Math.random() * (max - min);

const createFlickerState = (now: number) => ({
  nextBurstAt: now + randomBetween(1400, 2600),
  blinks: [] as { start: number; end: number }[],
});

const scheduleBurst = (
  state: ReturnType<typeof createFlickerState>,
  now: number,
) => {
  const count = Math.round(randomBetween(BLINK_COUNT_MIN, BLINK_COUNT_MAX));
  let t = now;
  state.blinks = [];
  for (let i = 0; i < count; i += 1) {
    const offMs = randomBetween(38, 72);
    const onMs = randomBetween(42, 88);
    state.blinks.push({ start: t, end: t + offMs });
    t += offMs + onMs;
  }
  state.nextBurstAt = t + randomBetween(BURST_GAP_MIN_MS, BURST_GAP_MAX_MS);
};

const shimmerAt = (now: number) => {
  const t = now / 1000;
  const wave =
    Math.sin(t * 1.12) * 0.52 +
    Math.sin(t * 0.43 + 1.7) * 0.33 +
    Math.sin(t * 1.91 + 0.4) * 0.15;
  return 1 + wave * SHIMMER_AMOUNT;
};

const flickerAt = (
  state: ReturnType<typeof createFlickerState>,
  now: number,
) => {
  if (state.blinks.length === 0 && now >= state.nextBurstAt) {
    scheduleBurst(state, now);
  }
  for (const blink of state.blinks) {
    if (now >= blink.start && now < blink.end) {
      return FLICKER_OFF;
    }
  }
  if (
    state.blinks.length > 0 &&
    now >= state.blinks[state.blinks.length - 1].end
  ) {
    state.blinks = [];
  }
  return 1;
};

const Light = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
    });
    if (!gl) {
      setFallback(true);
      return;
    }

    const program = createProgram(gl);
    if (!program) {
      setFallback(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPosition = gl.getAttribLocation(program, "aPosition");
    const uniforms = {
      resolution: gl.getUniformLocation(program, "uResolution"),
      tube: gl.getUniformLocation(program, "uTube"),
      tubeY: gl.getUniformLocation(program, "uTubeY"),
      dpr: gl.getUniformLocation(program, "uDpr"),
      flicker: gl.getUniformLocation(program, "uFlicker"),
      shimmer: gl.getUniformLocation(program, "uShimmer"),
      time: gl.getUniformLocation(program, "uTime"),
      colorLeft: gl.getUniformLocation(program, "uColorLeft"),
      colorMid: gl.getUniformLocation(program, "uColorMid"),
      colorRight: gl.getUniformLocation(program, "uColorRight"),
      coreRadius: gl.getUniformLocation(program, "uCoreRadius"),
      coreStrength: gl.getUniformLocation(program, "uCoreStrength"),
      unlitSheathRadius: gl.getUniformLocation(program, "uUnlitSheathRadius"),
      unlitSheathStrength: gl.getUniformLocation(program, "uUnlitSheathStrength"),
      bloomRadius: gl.getUniformLocation(program, "uBloomRadius"),
      bloomStrength: gl.getUniformLocation(program, "uBloomStrength"),
      haloRadius: gl.getUniformLocation(program, "uHaloRadius"),
      haloStrength: gl.getUniformLocation(program, "uHaloStrength"),
      glowStrength: gl.getUniformLocation(program, "uGlowStrength"),
      glowFalloff: gl.getUniformLocation(program, "uGlowFalloff"),
      glowWidth: gl.getUniformLocation(program, "uGlowWidth"),
      flickerStart: gl.getUniformLocation(program, "uFlickerStart"),
      shimmerTravel: gl.getUniformLocation(program, "uShimmerTravel"),
    };

    gl.useProgram(program);
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.uniform3fv(uniforms.colorLeft, COLOR_LEFT);
    gl.uniform3fv(uniforms.colorMid, COLOR_MID);
    gl.uniform3fv(uniforms.colorRight, COLOR_RIGHT);
    gl.uniform1f(uniforms.coreRadius, CORE_RADIUS);
    gl.uniform1f(uniforms.coreStrength, CORE_STRENGTH);
    gl.uniform1f(uniforms.unlitSheathRadius, UNLIT_SHEATH_RADIUS);
    gl.uniform1f(uniforms.unlitSheathStrength, UNLIT_SHEATH_STRENGTH);
    gl.uniform1f(uniforms.bloomRadius, BLOOM_RADIUS);
    gl.uniform1f(uniforms.bloomStrength, BLOOM_STRENGTH);
    gl.uniform1f(uniforms.haloRadius, HALO_RADIUS);
    gl.uniform1f(uniforms.haloStrength, HALO_STRENGTH);
    gl.uniform1f(uniforms.glowStrength, GLOW_STRENGTH);
    gl.uniform1f(uniforms.glowFalloff, GLOW_FALLOFF);
    gl.uniform1f(uniforms.glowWidth, GLOW_WIDTH);
    gl.uniform1f(uniforms.flickerStart, FLICKER_START);
    gl.uniform1f(uniforms.shimmerTravel, SHIMMER_TRAVEL);
    gl.uniform1f(uniforms.tubeY, TUBE_Y);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const flickerState = createFlickerState(performance.now());
    let frameId = 0;
    let dpr = 1;
    let tubeLeft = 0;
    let tubeRight = 1;
    let flicker = 1;
    let lastNow = performance.now();

    const measure = () => {
      const parent = canvas.parentElement;
      const column = document.querySelector(CONTENT_COLUMN_SELECTOR);
      const cssWidth = parent?.clientWidth || window.innerWidth;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.max(1, Math.round(cssWidth * dpr));
      canvas.height = Math.max(1, Math.round(CANVAS_HEIGHT * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);

      const canvasRect = canvas.getBoundingClientRect();
      if (column) {
        const columnRect = column.getBoundingClientRect();
        tubeLeft = columnRect.left - canvasRect.left;
        tubeRight = columnRect.right - canvasRect.left;
      } else {
        tubeLeft = cssWidth * 0.2;
        tubeRight = cssWidth * 0.8;
      }
    };

    const draw = (now: number) => {
      const dt = Math.min(32, now - lastNow);
      lastNow = now;
      const reduceMotion = motionQuery.matches;
      const target = reduceMotion ? 1 : flickerAt(flickerState, now);
      const ease = 1 - Math.exp(-dt / FLICKER_EASE_MS);
      flicker += (target - flicker) * ease;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform2f(uniforms.tube, tubeLeft, tubeRight);
      gl.uniform1f(uniforms.dpr, dpr);
      gl.uniform1f(uniforms.flicker, flicker);
      gl.uniform1f(uniforms.shimmer, reduceMotion ? 1 : shimmerAt(now));
      gl.uniform1f(uniforms.shimmerTravel, reduceMotion ? 0 : SHIMMER_TRAVEL);
      gl.uniform1f(uniforms.time, reduceMotion ? 0 : now / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      frameId = requestAnimationFrame(draw);
    };

    const onResize = () => {
      measure();
    };

    measure();
    frameId = requestAnimationFrame(draw);
    window.addEventListener("resize", onResize);

    const column = document.querySelector(CONTENT_COLUMN_SELECTOR);
    const resizeObserver = new ResizeObserver(onResize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    if (column) {
      resizeObserver.observe(column);
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      resizeObserver.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  if (fallback) {
    return <div className={css.fallback} aria-hidden="true" />;
  }

  return <canvas ref={canvasRef} className={css.light} aria-hidden="true" />;
};

export default Light;
export { Light };
