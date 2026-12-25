import { currentTheme } from '@/lib/theme';

/**
 * Símbolo da VYRA em 3D, desenhado por raymarching num único shader (sem biblioteca 3D).
 * Só redesenha quando algo muda: parado, não gasta GPU nem bateria.
 */
export interface MarkState {
  /** Centro, em px CSS a partir do meio do canvas (y para baixo). */
  x: number;
  y: number;
  /** Metade da altura do símbolo, em px CSS. */
  size: number;
  /** Quanto cada par de peças se afasta do centro, em px CSS. */
  splitX: number;
  splitY: number;
  /** Rotação, em radianos. */
  rotateX: number;
  rotateY: number;
  /** Posição da luz principal, de -1 a 1. */
  lightX: number;
  lightY: number;
  /** Exposição: 0 apagado, 1 normal. */
  exposure: number;
}

const VERTEX = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes, uCenter, uSplit, uRot, uLight;
uniform float uPx, uSize, uTheme, uExposure;

const float H = .17;   // meia espessura
const float E = .07;   // raio do chanfro
const float D = 5.;    // distância da câmera

float box2(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
}

// Medidas tiradas do logo original (metade da altura = 1).
float map(vec3 p) {
  vec2 q = abs(p.xy);
  float bar = box2(q - vec2(0., .5689 + uSplit.y), vec2(.1442, .4311), .1218);
  vec2 c = q - vec2(.3077 + uSplit.x, 0.);
  vec2 a = vec2(c.x + c.y, c.x - c.y) * .70711;
  // Braço da seta: ponta arredondada no fim e junção redonda no vértice, sem emenda.
  vec2 e = vec2(a.x - .6702, abs(a.y) - .1442) + .1218;
  float arm = a.x < 0. ? length(c) - .1442
    : min(max(e.x, e.y), 0.) + length(max(e, 0.)) - .1218;
  float d = min(bar, arm) + E;
  vec2 w = vec2(d, abs(p.z) - H + E);
  return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - E;
}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(.0015, -.0015);
  return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx)
    + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx));
}

// Refletor retangular de estúdio, visto pela direção r.
float softbox(vec3 r, vec3 dir, vec2 size, float soft) {
  vec3 f = normalize(dir);
  vec3 s = normalize(cross(vec3(0., 1., 0.), f));
  vec3 u = cross(f, s);
  float k = dot(r, f);
  if (k <= 0.) return 0.;
  vec2 q = abs(vec2(dot(r, s), dot(r, u)) / k) - size;
  return 1. - smoothstep(-soft, soft, max(q.x, q.y));
}

mat3 rotation(vec2 a) {
  float cx = cos(a.x), sx = sin(a.x), cy = cos(a.y), sy = sin(a.y);
  return mat3(1., 0., 0., 0., cx, -sx, 0., sx, cx) * mat3(cy, 0., sy, 0., 1., 0., -sy, 0., cy);
}

void main() {
  vec2 px = (gl_FragCoord.xy - .5 * uRes) / uPx - uCenter;
  vec2 uv = px / uSize;
  mat3 R = rotation(uRot);
  vec3 ro = vec3(0., 0., D) * R;
  vec3 rd = normalize(vec3(uv, -D)) * R;

  // Descarta cedo os pixels fora da caixa do símbolo.
  vec3 b = vec3(.86 + uSplit.x, 1.02 + uSplit.y, H + .02);
  vec3 m = 1. / rd, n = m * ro, k = abs(m) * b;
  vec3 t1 = -n - k, t2 = -n + k;
  float tn = max(max(t1.x, t1.y), t1.z), tf = min(min(t2.x, t2.y), t2.z);
  if (tn > tf || tf < 0.) { gl_FragColor = vec4(0.); return; }

  float pixel = 1. / (uSize * uPx);
  float t = tn, near = 1e3, tNear = tn, d;
  for (int i = 0; i < 56; i++) {
    d = map(ro + rd * t);
    if (d < near) { near = d; tNear = t; }
    if (d < .0008 || t > tf) break;
    t += d;
  }
  float alpha = d < .0015 ? 1. : 1. - smoothstep(0., 1.6 * pixel, near);
  if (alpha <= 0.) { gl_FragColor = vec4(0.); return; }

  // No contorno, usa o ponto mais próximo da superfície para a cor não variar.
  vec3 p = ro + rd * tNear;
  vec3 N = normalAt(p);
  vec3 V = -rd;
  // Reflexos calculados no espaço da câmera: o estúdio fica parado, o objeto gira.
  vec3 rn = R * N, rv = R * V;
  vec3 r = reflect(-rv, rn);
  float fres = pow(1. - max(dot(rn, rv), 0.), 5.);

  // Luz ampla que varre as faces e acompanha o cursor, mais dois refletores laterais e um no alto.
  vec3 key = vec3(-.75 + uLight.x * .9, .55 + uLight.y * .9, 1.);
  float l = softbox(r, key, vec2(.14, .34), .75) * 2.3;
  l += softbox(r, vec3(-1.4, .35, -.1), vec2(.3, 1.2), .35) * 1.5;
  l += softbox(r, vec3(1.5, .1, .1), vec2(.25, 1.4), .3) * 1.8;
  l += softbox(r, vec3(.1, 1.6, .2), vec2(1.4, .25), .3) * 1.7;
  l *= smoothstep(.02, .4, dot(rn, rv)); // evita serrilhado na silhueta

  // Escuro: obsidiana polida. Claro: cerâmica acetinada.
  float dark = .016 + l * mix(.23, .5, fres) + .035 * max(rn.y, 0.) + .03 * max(-rn.x, 0.);
  float diffuse = .5 + .5 * dot(rn, normalize(vec3(uLight.x * .8 - .25, .7 + uLight.y * .5, .9)));
  float light = mix(.4, .96, pow(diffuse, 1.6)) + l * .03;
  light = min(light, 1.);

  float c = mix(1. - exp(-dark * 1.7), light, uTheme);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  c = c * mix(uExposure, 1., uTheme) + grain / 160.;
  alpha *= mix(1., uExposure, uTheme);
  gl_FragColor = vec4(vec3(clamp(c, 0., 1.)) * alpha, alpha);
}`;

const UNIFORMS = [
  'uRes',
  'uCenter',
  'uSplit',
  'uRot',
  'uLight',
  'uPx',
  'uSize',
  'uTheme',
  'uExposure',
] as const;

export interface MarkScene {
  /** Pede um novo quadro com o estado atual. */
  invalidate: () => void;
}

export function createMarkScene(canvas: HTMLCanvasElement, state: MarkState): MarkScene | null {
  const context = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  });
  if (!context) return null;
  const gl = context;

  const build = (): Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null> | null => {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
    return Object.fromEntries(
      UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
    ) as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;
  };

  let uniforms = build();
  if (!uniforms) return null;

  const small = matchMedia('(width < 900px)').matches;
  const maxPixels = small ? 700_000 : 2_300_000;
  let quality = 1;
  let ratio = 1;
  let onScreen = true;
  let queued = false;
  let last = 0;
  let slowFrames = 0;

  function resize(): void {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const limit = Math.sqrt(maxPixels / (width * height));
    ratio = Math.min(devicePixelRatio, 2, limit) * quality;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    invalidate();
  }

  function draw(now: number): void {
    queued = false;
    if (!uniforms || !onScreen) return;

    // Em aparelhos lentos, reduz a resolução em vez de travar a rolagem.
    const delta = now - last;
    last = now;
    if (delta < 200) slowFrames = delta > 26 ? slowFrames + 1 : Math.max(0, slowFrames - 0.5);
    if (slowFrames > 14 && quality > 0.5) {
      quality *= 0.8;
      slowFrames = 0;
      resize();
      return;
    }

    gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
    gl.uniform1f(uniforms.uPx, ratio);
    gl.uniform2f(uniforms.uCenter, state.x, -state.y);
    gl.uniform1f(uniforms.uSize, state.size);
    gl.uniform2f(uniforms.uSplit, state.splitX / state.size, state.splitY / state.size);
    gl.uniform2f(uniforms.uRot, state.rotateX, state.rotateY);
    gl.uniform2f(uniforms.uLight, state.lightX, state.lightY);
    gl.uniform1f(uniforms.uTheme, currentTheme() === 'light' ? 1 : 0);
    gl.uniform1f(uniforms.uExposure, state.exposure);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function invalidate(): void {
    if (queued || !onScreen) return;
    queued = true;
    requestAnimationFrame(draw);
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? true;
    invalidate();
  }).observe(canvas);
  document.addEventListener('vyra:theme', () => {
    // Desenha já, para o novo tema entrar no mesmo quadro da transição.
    if (onScreen) draw(performance.now());
  });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    uniforms = null;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    uniforms = build();
    resize();
  });

  resize();
  return { invalidate };
}
