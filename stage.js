// The one picture behind the whole site: a beach behind a hanging cloth, or a project filling the window.

const MEDIA = new URL('media/', import.meta.url).href; // next to this script, whatever page loads it

// ---------- things to play with ----------
const LOOK = {
  blur: 0.021,     // home: how frosted the cloth is
  dark: 0.70,      // home: brightness of the beach (lower = darker)
  cloth: 0.20,     // home: how thick / milky the cloth is
  folds: 2.1,      // home: depth of the folds
  bend: 0.026,     // home: how much the folds bend the beach
  textBend: 0.007, // home: how much the folds bend the words
  grain: 0.085,    // home: film grain
  touch: 1.0,      // home: how hard the mouse pushes the cloth
  shade: 1.0,      // work: how much the picture softens and darkens under the index
  tone: 0.11,      // one project: brightness of the plain colour
  paper: 0.06,     // one project: grain on the plain colour
  halo: 0.35,      // between pages: glow of the highlights while out of focus
  weight: 500,     // between pages: weight of the big title
  lift: 0.80,      // between pages: how white the title is before the next picture floods it
  ripple: 1.0,     // between pages: strength of the small waves in the spreading title
  dusk: 0.62,      // between pages: how far the old page darkens behind the title
};

const QUAD = `#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;

// the push of the mouse travels through the cloth as a wave. r = height, g = speed
const WAVE = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D prev; uniform vec2 texel; uniform float aspect;
uniform vec4 hand; // from xy, to zw
uniform float push;
void main(){
  vec2 s = texture(prev, uv).rg;
  float n = texture(prev, uv+vec2(0.,texel.y)).r + texture(prev, uv-vec2(0.,texel.y)).r
          + texture(prev, uv+vec2(texel.x,0.)).r + texture(prev, uv-vec2(texel.x,0.)).r;
  float v = (s.g + (n*.25 - s.r)*.55) * .975;
  float h = (s.r + v) * .992;
  vec2 k = vec2(aspect,1.), a = hand.xy*k, b = hand.zw*k, q = uv*k, ab = b-a;
  float t = clamp(dot(q-a,ab)/max(dot(ab,ab),1e-6),0.,1.);
  float d = length(q-a-ab*t);
  h += push * exp(-d*d/.0045);
  o = vec4(clamp(h,-1.5,1.5), v, 0., 1.);
}`;

const PICTURE = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D picA, picB, words, wave;
uniform vec4 fitA, fitB;        // where each picture sits: scale xy, offset zw
uniform vec2 lods;              // softness level of each picture
uniform float mixT;             // dissolve from A to B
uniform vec4 lookA, lookB;      // how each side looks, 0 to 1:
                                //   x behind the cloth (home)
                                //   y softened under the index (work)
                                //   z one still colour instead of a picture (one project)
                                //   w out of focus
uniform sampler2D card, field;  // the big title between pages, and the distance to its letters
uniform vec4 rise;              // title: how visible, how unfocused, how far it has flooded, how white
uniform float cardScale, dusk, ripple;
uniform vec2 even;              // 1 = the shade under the words covers the whole picture, which stays nearly sharp (about)
uniform vec3 toneA, toneB;      // that colour, taken from each picture
uniform float ink;              // strength of the words on the cloth
uniform float split;            // tall screens: height where the index ends, else 0
uniform vec2 res, waveTexel;
uniform float time, frame, px;
uniform float blur, dark, cloth, folds, bend, textBend, grain, paper, shade, halo;

float m;    // at this pixel: 0 = old page, 1 = new page
vec2 wob;   // small waves bending the new picture
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
}
float drape(vec2 p){
  float x = p.x + .34*noise(vec2(p.x*.9, p.y*.8 - time*.035)) + .05*sin(p.y*2.3 + time*.17);
  float loose = smoothstep(.25,.8, noise(p*vec2(1.1,.55)+vec2(time*.03,4.)));
  float f = sin(x*8.5 + 1.5*noise(p*1.4+time*.04)) * .55 + sin(x*21. + p.y*1.2 - time*.09) * .24
          + pow(.5+.5*sin(x*13. - p.y*.7 + 2.*noise(p*1.1-time*.03)), 6.) * .30; // narrow pleats
  return f * (.25 + .75*loose) * .055 * folds;
}
// soft: 0 = sharp, 1 = as soft as the cloth, more = softer
vec3 see(vec2 p, float soft){
  vec3 c = vec3(0.);
  if(m<1.){ vec2 q=p*fitA.xy+fitA.zw; c += (1.-m)*textureLod(picA, vec2(q.x,1.-q.y), soft*lods.x).rgb; }
  if(m>0.){ vec2 q=(p+wob)*fitB.xy+fitB.zw; c += m*textureLod(picB, vec2(q.x,1.-q.y), soft*lods.y).rgb; }
  return c;
}
vec3 blurred(vec2 at, float r, float soft, float asp){
  vec3 c = vec3(0.);
  float spin = hash(gl_FragCoord.xy + frame*17.)*6.2832;
  for(int i=0;i<10;i++){
    float fi = float(i)+.5, a = spin + fi*2.39996;
    c += see(at + sqrt(fi/10.)*r*vec2(cos(a)/asp, sin(a)), soft);
  }
  return c/10.;
}
void main(){
  float asp = res.x/res.y, steep = 0.;
  vec2 p = vec2(uv.x*asp, uv.y), slope = vec2(0.);
  vec3 home = vec3(0.), open = vec3(0.);

  // the next page is first seen only through the letters, then the letters spread like water
  float letters = 0., ink0 = 0., shore = 0., crest = 0.;
  wob = vec2(0.);
  if(rise.x>0.){
    vec2 q = (uv-.5)/cardScale + .5; q.y = 1.-q.y;
    letters = ink0 = textureLod(card, q, rise.y).a * rise.x;
    vec2 swim = vec2(noise(p*24.+time*1.3), noise(p*24.+41.-time*1.3)) - .5;
    wob = swim*.012*ink0*ripple;
    if(rise.z>0.){
      // ripples from large to very small, so the edge runs like ink in water
      vec2 drift = vec2(noise(p*2.6+time*.3), noise(p*2.6+17.-time*.3)) - .5;
      drift += .55*(vec2(noise(p*7.+drift*4.), noise(p*7.+31.+drift*4.)) - .5);
      drift += .30*(vec2(noise(p*19.+drift*9.), noise(p*19.+53.-drift*9.)) - .5);
      drift += .17*(vec2(noise(p*46.+drift*16.), noise(p*46.+71.-drift*16.)) - .5);
      drift += .09*(vec2(noise(p*105.+drift*24.), noise(p*105.+97.-drift*24.)) - .5);
      float d = textureLod(field, q + drift*min(rise.z*1.6,.42), 0.).r, soft = .008 + .26*rise.z;
      float wet = (1.-smoothstep(rise.z-soft, rise.z+soft*.4, d)) * smoothstep(0.,.03,rise.z);
      // rings of small waves running back from the edge
      vec2 e = vec2(.008, 0.), k = q + drift*.10;
      float d0 = textureLod(field, k, 0.).r + .03*swim.x, behind = max(rise.z - d0, 0.);
      vec2 away = vec2(textureLod(field, k+e.xy, 0.).r - d0, d0 - textureLod(field, k+e.yx, 0.).r);
      away /= length(away) + .002;
      float fade = wet*exp(-behind*4.5)*(1.-mixT)*ripple;
      crest = (sin(behind*210. + 5.*swim.y) + .6*sin(behind*465. + 9.*swim.x))*fade;
      wob += away*crest*.006;
      shore = wet*(1.-wet)*4.*(1.-ink0);
      letters = max(letters, wet);
    }
  }
  m = max(mixT, letters);
  vec4 look = mix(lookA, lookB, m);
  float veil = look.x, index = look.y, under = look.z, haze = look.w;

  if(veil>0.){
    float e = .004, h = drape(p);
    vec2 w = waveTexel*1.5;
    slope = vec2(drape(p+vec2(e,0.))-h, drape(p+vec2(0.,e))-h)/e
          + vec2(texture(wave,uv+vec2(w.x,0.)).r - texture(wave,uv-vec2(w.x,0.)).r,
                 texture(wave,uv+vec2(0.,w.y)).r - texture(wave,uv-vec2(0.,w.y)).r)*16.;
    steep = length(slope);
    float thick = 1. - pow(1.-cloth, 1. + 2.6*steep); // cloth seen edge-on has more thread in the way
    vec2 at = uv - slope*bend*vec2(1./asp,1.);
    vec3 c = pow(blurred(at, blur*(.75 + 1.1*thick + 1.5*haze), 1., asp), vec3(1.25))*dark*1.12;
    c = mix(vec3(dot(c, vec3(.3,.6,.1))), c, 1.28);
    vec3 glow = see(at, 3.);
    vec3 thread = mix(vec3(dot(glow,vec3(.333))), glow, .8)*.62 + .05;
    c = mix(c, thread, thick);
    c *= 1. + .20*clamp(slope.x,-1.6,1.6);              // folds turn toward or away from the light
    c += pow(clamp(slope.x*.7,0.,1.),3.)*.10*(.3+glow);  // and catch it on the edge
    c *= 1. - .30*smoothstep(.72,1.,uv.y);               // darker sky behind the logo
    vec2 t = (gl_FragCoord.xy/px + slope*7.)*2.0944;
    c *= 1. + .022*sin(t.x)*sin(t.y);
    home = c;
  }
  if(veil<1.){
    // depth: the picture falls out of focus and into shade where the words are
    float words = split>0. ? smoothstep(split-.10, split+.02, uv.y) : 1.-smoothstep(.34,.74,uv.x);
    float near = index*words, dim = index*(split>0. ? words : 1.-smoothstep(.58,.84,uv.x));
    float level = mix(even.x, even.y, m);
    dim = mix(dim, .78*index, level); near *= 1. - .85*level;
    float soft = clamp(max(haze, near*.8), 0., 1.);
    open = soft<.004 ? see(uv, 0.) : blurred(uv, .034*soft, soft*1.25, asp);
    float hold = max(dim, .8*index*smoothstep(.84,1.,uv.y)) * shade;
    open = mix(open, open*.74/(1.+1.5*dot(open, vec3(.3,.6,.1))), clamp(hold,0.,1.));
    vec3 g = see(uv, 3.);
    open += g*g*halo*haze;
    open = mix(open, mix(toneA, toneB, m), under);
  }
  vec3 c = mix(open, home, veil);
  if(rise.x>0.){
    c *= 1. - dusk*(1.-m);
    c *= 1. - .75*rise.w*(letters-ink0)*(1.-mixT); // keep bright pictures from swallowing the title
    c = 1. - (1.-c)*(1.-rise.w*ink0);
    c *= 1. + .25*crest*(1.-.4*ink0);
    c += max(crest,0.)*max(crest,0.)*.05 + shore*.55*see(uv, 2.5)*(1.-mixT);
  }

  if(ink>0.){
    vec2 tuv = uv - slope*textBend*min(asp,1.)*vec2(1./asp,1.);
    tuv.y = 1.-tuv.y;
    float a = texture(words, tuv).a*ink;
    c += textureLod(words, tuv, 4.5).a*.10*ink;
    c = mix(c, vec3(1.) - .10*clamp(steep,0.,1.), a);
  }
  // grain, bigger than one pixel so it reads as film
  vec2 g = floor(gl_FragCoord.xy/max(px,1.));
  float n = hash(g+frame*31.7) + hash(g*1.3+frame*11.1+7.) - 1.;
  c += n*grain*mix(.3*(1.-under),1.,veil);
  c += (hash(g+3.7) + hash(g*1.3+18.1) - 1.)*paper*under*(1.-veil); // one project: grain that holds still
  o = vec4(c,1.);
}`;

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(hover: none)').matches; // phones change the index picture by themselves: stills only there, videos would keep downloading
const clamp = x => Math.min(1, Math.max(0, x));
const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const SCENES = { // what each page asks of the picture
  home: { veil: 1, index: 0, under: 0, ink: 1 },
  work: { veil: 0, index: 1, under: 0, ink: 0 },
  about: { veil: 0, index: 1, under: 0, ink: 0, even: 1 }, // the lake, softened under the words
  project: { veil: 0, index: 0, under: 1, ink: 0 },
  away: { veil: 0, index: 0, under: 0, ink: 0 }, // on the way to another site
};

// one dark colour that stands for a picture: its lit parts averaged, brought down until white text reads easily
function toneOf(img) {
  const c = Object.assign(document.createElement('canvas'), { width: 32, height: 32 }), p = c.getContext('2d', { willReadFrequently: true });
  p.drawImage(img, 0, 0, 32, 32);
  const d = p.getImageData(0, 0, 32, 32).data, sum = [0, 0, 0];
  let all = 0;
  for (let i = 0; i < d.length; i += 4) {
    const hi = Math.max(d[i], d[i + 1], d[i + 2]), lo = Math.min(d[i], d[i + 1], d[i + 2]), w = hi * (.15 + (hi - lo) / (hi + 1));
    for (let k = 0; k < 3; k++) sum[k] += d[i + k] * w;
    all += w;
  }
  const rgb = sum.map(v => v / (all || 1) / 255), light = .3 * rgb[0] + .6 * rgb[1] + .1 * rgb[2];
  return rgb.map(v => Math.min(.32, v * LOOK.tone / Math.max(light, .02)));
}

// the same grain as a tile, for the blurred strip behind the name and for browsers without WebGL
export function grainTile() {
  const c = Object.assign(document.createElement('canvas'), { width: 256, height: 256 }), p = c.getContext('2d'), im = p.createImageData(256, 256);
  for (let i = 0; i < im.data.length; i += 4) {
    const n = Math.random() + Math.random() - 1;
    im.data.fill(n > 0 ? 255 : 0, i, i + 3);
    im.data[i + 3] = Math.abs(n) * LOOK.paper * 255 * (n > 0 ? 1.1 : 6);
  }
  p.putImageData(im, 0, 0);
  return `url(${c.toDataURL()})`;
}

// distance from every point to the nearest letter, in screen heights
function distances(alpha, w, h) {
  const far = 1e9, d = Float32Array.from({ length: w * h }, (_, i) => alpha[i * 4 + 3] > 90 ? 0 : far);
  const pass = (n, at) => { // exact squared distance along one line
    const f = Array.from({ length: n }, (_, i) => d[at(i)]), v = [0], z = [-Infinity, Infinity];
    let k = 0;
    for (let q = 1; q < n; q++) {
      let s;
      while ((s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k])) <= z[k]) k--;
      v[++k] = q; z[k] = s; z[k + 1] = Infinity;
    }
    for (let q = 0, j = 0; q < n; q++) { while (z[j + 1] < q) j++; d[at(q)] = (q - v[j]) ** 2 + f[v[j]]; }
  };
  for (let x = 0; x < w; x++) pass(h, y => y * w + x);
  for (let y = 0; y < h; y++) pass(w, x => y * w + x);
  return d.map(v => Math.min(4, Math.sqrt(v) / h));
}

async function start(gl, canvas, { pictures, hover, indexBottom }) {
  const program = fs => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, QUAD], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, 'p');
    gl.linkProgram(p);
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const { name } = gl.getActiveUniform(p, i);
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p, u };
  };
  const texture = min => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  const upload = (t, src) => {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.generateMipmap(gl.TEXTURE_2D);
  };

  gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  const wave = program(WAVE), picture = program(PICTURE);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // each picture: its first frame as a still, the video as soon as it plays
  const pics = pictures.map(info => {
    const pic = { ...info, keep: info.keep ?? [0, 0], tex: texture(gl.LINEAR_MIPMAP_LINEAR), w: 16, h: 9, shown: -1 };
    if (info.video) pic.video = Object.assign(document.createElement('video'), { src: MEDIA + info.name + '.mp4', muted: true, loop: true, playsInline: true, preload: 'none' });
    pic.tone = info.tone ?? [.07, .07, .07];
    pic.load = () => pic.ready ??= (async () => {
      const still = new Image();
      still.src = MEDIA + info.name + '.jpg';
      await still.decode();
      pic.tone = info.tone ?? toneOf(still);
      if (pic.shown < 0) { upload(pic.tex, still); pic.w = still.naturalWidth; pic.h = still.naturalHeight; }
    })().catch(console.error);
    return pic;
  });

  // words: copy the text marked data-cloth, at its real position, into a texture
  const words = texture(gl.LINEAR_MIPMAP_LINEAR);
  upload(words, new ImageData(1, 1)); // clear until printed: an empty texture reads as solid white
  const sheet = document.createElement('canvas'), pen = sheet.getContext('2d');
  function print() {
    const root = document.querySelector('[data-cloth]');
    if (root.hidden) return;
    sheet.width = canvas.width; sheet.height = canvas.height;
    const k = canvas.width / innerWidth;
    pen.scale(k, k);
    pen.fillStyle = '#fff';
    const range = document.createRange(), walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const node = walk.currentNode, css = getComputedStyle(node.parentElement);
      if (!node.data.trim()) continue;
      pen.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
      for (const m of node.data.matchAll(/\S+/g)) {
        range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
        const b = range.getBoundingClientRect(), f = pen.measureText(m[0]);
        pen.fillText(m[0], b.left, b.top + (b.height - f.fontBoundingBoxAscent - f.fontBoundingBoxDescent) / 2 + f.fontBoundingBoxAscent);
      }
      if (node.parentElement.closest('a')?.matches(':hover')) {
        range.selectNodeContents(node);
        const b = range.getBoundingClientRect();
        pen.fillRect(b.left, b.bottom, b.width, 1.5);
      }
    }
    upload(words, sheet);
  }

  // the big title between pages, always on one line
  const card = texture(gl.LINEAR_MIPMAP_LINEAR), field = texture(gl.LINEAR);
  const board = document.createElement('canvas'), brush = board.getContext('2d');
  const small = document.createElement('canvas'), tiny = small.getContext('2d', { willReadFrequently: true });
  function letter(text) {
    const k = Math.min(1, 1600 / Math.max(canvas.width, canvas.height)), w = board.width = Math.round(canvas.width * k), h = board.height = Math.round(canvas.height * k);
    const font = size => `${LOOK.weight} ${size}px ${getComputedStyle(document.body).fontFamily}`;
    brush.font = font(100);
    brush.font = font(Math.min(.90 * w / brush.measureText(text).width * 100, .56 * h)); brush.fillStyle = '#fff'; brush.textAlign = 'center';
    brush.fillText(text, w / 2, (h + brush.measureText(text).actualBoundingBoxAscent) / 2);
    upload(card, board);
    small.width = 160; small.height = Math.round(160 * h / w);
    tiny.drawImage(board, 0, 0, small.width, small.height);
    gl.bindTexture(gl.TEXTURE_2D, field);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, small.width, small.height, 0, gl.RED, gl.FLOAT, distances(tiny.getImageData(0, 0, small.width, small.height).data, small.width, small.height));
  }

  const W = 256, H = 160;
  const pair = [0, 1].map(() => {
    const t = texture(gl.LINEAR), f = gl.createFramebuffer();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, W, H, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f };
  });
  const waves = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;

  let px = 1, tall = false, split = 0;
  function resize() {
    // cap the work on very large screens
    px = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2, Math.sqrt(3.2e6 / (innerWidth * innerHeight)));
    canvas.width = Math.round(innerWidth * px);
    canvas.height = Math.round(innerHeight * px);
    tall = innerWidth / innerHeight <= .9;
    print();
  }

  // cover the free area with the picture, never cropping more than keep allows. zoom > 1 = closer
  function fit({ pic: i, scene }, zoom) {
    const pic = pics[i];
    let box = [0, 0, 1, 1];
    if (scene === 'work') box = tall ? [0, 0, 1, Math.max(.3, 1 - split)] : pic.place === 'side' ? [.44, 0, 1, 1] : box;
    const bw = box[2] - box[0], bh = box[3] - box[1];
    const a = bw * innerWidth / (bh * innerHeight), va = pic.w / pic.h;
    let x = Math.min(a / va, 1), y = Math.min(va / a, 1);
    const more = Math.max(1, pic.keep[0] / x, pic.keep[1] / y) * (pic.home ? .96 : 1) / zoom;
    x *= more / bw; y *= more / bh;
    return [x, y, .5 - (box[0] + bw / 2) * x, .5 - (box[1] + bh / 2) * y];
  }

  const now = { x: .5, y: .5 }, was = { x: .5, y: .5 };
  let seen = false;
  const point = e => { now.x = e.clientX / innerWidth; now.y = 1 - e.clientY / innerHeight; };
  addEventListener('pointermove', e => { point(e); if (!seen) { was.x = now.x; was.y = now.y; seen = true; } }, { passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { point(e); was.x = now.x; was.y = now.y; } }, { passive: true });
  for (const a of document.querySelectorAll('[data-cloth] a')) for (const ev of ['mouseenter', 'mouseleave']) a.addEventListener(ev, print);
  addEventListener('resize', resize);
  document.fonts.addEventListener('loadingdone', resize);

  // a = the picture on screen, b = the one coming
  let a = { pic: 0, scene: 'home' }, b = null, mixT = 0, want = null, trip = null;
  const wake = (i, scene) => { pics[i].load(); if (!calm && scene !== 'project' && !(touch && scene === 'work')) pics[i].video?.play().catch(() => {}); };
  const rest = () => pics.forEach((p, i) => { if (i !== a.pic && i !== b?.pic && i !== want?.pic) p.video?.pause(); });
  const settle = () => { if (b) { a = b; b = null; mixT = 0; rest(); if (a.scene === 'project') pics[a.pic].video?.pause(); } };

  let flip = 0, last = performance.now(), owed = 0;
  function draw(ms) {
    const dt = Math.min(Math.max(ms - last, 0) / 1000, .1); last = ms;
    let zoomA = 1, zoomB = 1, land = 1, ink = SCENES[a.scene].ink, rise = [0, 0, 0, 0], cardScale = 1, dusk = 0;
    const sides = s => [s.veil, s.index, s.under, 0];
    let lookA = sides(SCENES[a.scene]), lookB = lookA;
    split = tall ? indexBottom() : 0;

    if (trip) {
      const t = ms - trip.start, { leave, title, open, arrive } = trip.times, ramp = ([from, to]) => smooth((t - from) / (to - from));
      if (!trip.turned && t >= title[0]) { settle(); trip.turned = true; b = trip.to; wake(b.pic, b.scene); }
      else if (b && !trip.turned) { mixT += dt * 8; if (mixT >= 1) settle(); }
      const from = SCENES[trip.from], to = SCENES[trip.to.scene];
      const up = ramp(title), flood = clamp((t - open[0]) / (open[1] - open[0]));
      land = ramp(arrive);
      lookA = sides(from); lookA[3] = smooth(t / leave[1]);
      lookB = trip.turned ? [to.veil, to.index * land, to.under * land, 0] : lookA;
      if (trip.turned) mixT = ramp([open[1] - 160, open[1]]);
      rise = [up, 5.5 * (1 - up), 1.1 * flood ** 2.2, LOOK.lift * (1 - smooth(flood * 1.15))];
      dusk = LOOK.dusk * smooth(t / title[1]);
      cardScale = .95 + .09 * clamp((t - title[0]) / (open[1] - title[0]));
      zoomA = 1 + .07 * clamp(t / open[1]) ** 2;
      zoomB = 1 + .08 * (1 - clamp((t - title[0]) / (arrive[1] - title[0]))) ** 2;
      ink = from.ink * (1 - smooth(t / leave[1])) + to.ink * land;
      if (t >= Math.max(open[1], arrive[1])) { settle(); trip = null; lookA = lookB = sides(to); ink = to.ink; rise = [0, 0, 0, 0]; dusk = 0; land = zoomA = zoomB = 1; }
    } else if (b) {
      mixT += dt * 1000 / hover * (want && want.pic !== b.pic ? 3 : 1); // hurry if the mouse has already moved on
      if (mixT >= 1) settle();
    }
    if (!trip && !b && want && want.pic !== a.pic) { b = want; mixT = 0; wake(b.pic, b.scene); }

    if (waves && !calm && (lookA[0] > 0 || lookB[0] > 0)) {
      gl.useProgram(wave.p);
      gl.viewport(0, 0, W, H);
      gl.uniform2f(wave.u.texel, 1 / W, 1 / H);
      gl.uniform1f(wave.u.aspect, innerWidth / innerHeight);
      owed = Math.min(owed + dt * 60, 4);
      for (let first = true; owed >= 1; owed--) {
        const go = Math.hypot(now.x - was.x, now.y - was.y);
        gl.uniform4f(wave.u.hand, was.x, was.y, now.x, now.y);
        gl.uniform1f(wave.u.push, first ? Math.min(go * 3, .22) * LOOK.touch : 0);
        if (first) { was.x = now.x; was.y = now.y; first = false; }
        gl.bindFramebuffer(gl.FRAMEBUFFER, pair[1 - flip].f);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, pair[flip].t);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        flip = 1 - flip;
      }
    }

    gl.activeTexture(gl.TEXTURE0);
    const B = b || a;
    for (const pic of new Set([pics[a.pic], pics[B.pic]])) {
      const v = pic.video;
      if (v && !calm && !pic.broken && v.readyState >= 2 && v.currentTime !== pic.shown) {
        // if the browser refuses a video, keep showing its still instead of stopping the page
        try { upload(pic.tex, v); pic.shown = v.currentTime; pic.w = v.videoWidth; pic.h = v.videoHeight; }
        catch (e) { pic.broken = true; console.warn(e); }
      }
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(picture.p);
    [pics[a.pic].tex, pics[B.pic].tex, words, pair[flip].t, card, field].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
    const u = picture.u, lod = p => Math.max(1, 2 + Math.log2(p.h / 540));
    gl.uniform1i(u.picA, 0); gl.uniform1i(u.picB, 1); gl.uniform1i(u.words, 2); gl.uniform1i(u.wave, 3); gl.uniform1i(u.card, 4); gl.uniform1i(u.field, 5);
    const whole = fit({ pic: B.pic, scene: 'card' }, zoomB); // seen through the title, the picture fills the window; then it moves to its place
    gl.uniform4f(u.fitA, ...fit(a, zoomA)); gl.uniform4f(u.fitB, ...fit(B, zoomB).map((v, i) => whole[i] + (v - whole[i]) * land));
    gl.uniform2f(u.lods, lod(pics[a.pic]), lod(pics[B.pic]));
    gl.uniform1f(u.mixT, b ? smooth(mixT) : 0);
    gl.uniform3f(u.toneA, ...pics[a.pic].tone); gl.uniform3f(u.toneB, ...pics[B.pic].tone);
    gl.uniform4f(u.lookA, ...lookA); gl.uniform4f(u.lookB, ...lookB); gl.uniform4f(u.rise, ...rise);
    gl.uniform2f(u.even, SCENES[a.scene].even ?? 0, SCENES[B.scene].even ?? 0);
    gl.uniform1f(u.cardScale, cardScale); gl.uniform1f(u.dusk, dusk); gl.uniform1f(u.ripple, LOOK.ripple); gl.uniform1f(u.ink, ink);
    gl.uniform1f(u.split, tall ? 1 - split : 0);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.waveTexel, 1 / W, 1 / H);
    gl.uniform1f(u.time, calm ? 20 : ms / 1000 + 20);
    gl.uniform1f(u.frame, calm ? 0 : Math.floor(ms / 1000 * 14) % 97);
    gl.uniform1f(u.px, px);
    for (const k of ['blur', 'dark', 'cloth', 'folds', 'bend', 'textBend', 'grain', 'paper', 'shade', 'halo']) gl.uniform1f(u[k], LOOK[k]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(draw);
  }

  document.documentElement.classList.add('gl');
  return {
    print, titles: true,
    tone: async i => { await pics[i].load(); return pics[i].tone; },
    async place(scene, i) { // first page, no transition
      a = { pic: i, scene }; b = null; want = null;
      wake(i, scene);
      await Promise.all([pics[i].ready, document.fonts.ready]);
      resize();
      requestAnimationFrame(draw);
      pics.forEach(p => p.later || p.load());
    },
    dissolve(i) { want = { pic: i, scene: 'work' }; if (!trip) pics[i].load(); },
    back(scene, i) { // returned from another site: straight to the page, no transition
      a = { pic: i, scene }; b = want = trip = null; mixT = 0;
      wake(i, scene); rest(); print();
    },
    travel(scene, i, times, text) {
      want = null;
      const to = { pic: i, scene };
      if (!times) { a = to; b = null; wake(i, scene); rest(); return; }
      if (trip) settle();
      letter(text);
      trip = { start: performance.now(), from: a.scene, to, times };
      pics[i].load();
    },
  };
}

// without WebGL the site still works: the picture is a plain darkened background
function plain({ pictures }) {
  const still = i => MEDIA + pictures[i].name + '.jpg';
  const show = i => { document.body.style.backgroundImage = `linear-gradient(#0008,#0008), url(${still(i)})`; };
  const go = (scene, i) => { if (scene === 'project') document.body.style.background = 'var(--grain) fixed, var(--tone)'; else { document.body.style.background = ''; show(i); } };
  return { print() {}, place: go, dissolve: show, travel: go, async tone(i) { const m = new Image(); m.src = still(i); await m.decode(); return pictures[i].tone ?? toneOf(m); } };
}

export async function createStage(options) {
  const canvas = document.getElementById('stage');
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (gl) try { return await start(gl, canvas, options); } catch (e) { console.error(e); }
  document.documentElement.classList.remove('gl');
  return plain(options);
}
