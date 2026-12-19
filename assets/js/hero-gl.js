/* MARKO12 v2 — hero WebGL: la foto in piega si deforma con il mouse e con lo scroll */
(() => {
  const hero = document.querySelector('.hero'), canvas = document.getElementById('hero-gl');
  const img = hero && hero.querySelector('picture img');
  if (!canvas || !img || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  if (!gl) return;
  const SMALL = matchMedia('(max-width: 768px)').matches;

  const vs = `attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
  const fs = `precision highp float;
  varying vec2 v; uniform sampler2D t; uniform vec2 res, isz, m, mv; uniform float time, scr, pos;
  vec2 cover(vec2 uv){ float rs = res.x/res.y, ri = isz.x/isz.y; vec2 s = rs > ri ? vec2(1., ri/rs) : vec2(rs/ri, 1.);
    vec2 o = (1. - s) * vec2(pos, .45); return uv * s + o; }
  void main(){
    vec2 uv = vec2(v.x, 1. - v.y);
    vec2 a = vec2(res.x/res.y, 1.);
    float d = distance(uv * a, m * a);
    float f = smoothstep(.42, 0., d);
    vec2 dir = normalize(uv - m + 1e-4);
    uv -= dir * f * (.012 + min(length(mv) * 1.2, .03));
    uv.x += sin(uv.y * 10. + time * 1.3) * .006 * scr;
    uv.y += scr * .06;
    vec2 c = cover(uv);
    float sh = min(f * length(mv) * .35 + scr * .006, .012);
    vec3 col = vec3(texture2D(t, c + vec2(sh, 0.)).r, texture2D(t, c).g, texture2D(t, c - vec2(sh, 0.)).b);
    col *= 1. - scr * .55;
    gl_FragColor = vec4(col, 1.);
  }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n);
  const u = { res: U('res'), isz: U('isz'), m: U('m'), mv: U('mv'), time: U('time'), scr: U('scr'), pos: U('pos') };

  const start = () => {
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform2f(u.isz, img.naturalWidth, img.naturalHeight);
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, SMALL ? 1.5 : 2);
      canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.pos, innerWidth <= 700 ? .14 : .22);
    };
    addEventListener('resize', resize); resize();
    const m = { x: .5, y: 1.4 }, tg = { x: .5, y: 1.4 }, last = { x: .5, y: 1.4 };
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); tg.x = (e.clientX - r.left) / r.width; tg.y = (e.clientY - r.top) / r.height; });
    hero.addEventListener('pointerleave', () => { tg.x = .5; tg.y = 1.4; });
    let visible = true;
    new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(hero);
    const t0 = performance.now();
    hero.classList.add('gl-on');
    const loop = () => {
      requestAnimationFrame(loop);
      if (!visible) return;
      m.x += (tg.x - m.x) * .07; m.y += (tg.y - m.y) * .07;
      gl.uniform2f(u.m, m.x, m.y); gl.uniform2f(u.mv, m.x - last.x, m.y - last.y); last.x = m.x; last.y = m.y;
      gl.uniform1f(u.time, (performance.now() - t0) / 1000);
      gl.uniform1f(u.scr, Math.min(scrollY / innerHeight, 1));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    loop();
  };
  if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start, { once: true });
})();
