/* MARKO12 v2 — movimento, configuratore sponsor, micro-interazioni */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lang = () => document.documentElement.lang || 'it';

  /* ---------- etichette dei bottoni (testo che scorre all'hover) ---------- */
  const labelBtns = () => $$('.btn-t>span').forEach(s => s.dataset.label = s.textContent.trim());
  labelBtns();

  /* ---------- configuratore sponsor ---------- */
  const C = {
    it: { lv1: 'Supporter', lv2: 'Partner', lv3: 'Official partner', lv4: 'Main sponsor', pTuta: 'Tuta', pMoto: 'Moto', pCasco: 'Casco', pSocial: 'Social', pPaddock: 'Paddock ed eventi', pPaddockS: 'Gare del calendario 2027', presence: 'Presenza del marchio', want: 'Voglio questo livello', cfgNote: 'Le proposte sono indicative: ogni pacchetto si costruisce insieme al partner.',
      tuta: ['Manica', 'Manica e gamba', 'Schiena', 'Schiena e spalle'], moto: ['Non inclusa', 'Fianchetto', 'Fianchetto e codone', 'Tabella portanumero e carena'], casco: ['Non incluso', 'Non incluso', 'Laterale', 'Frontale e laterale'],
      social: ['Ringraziamento a fine stagione', 'Un post a stagione', 'Un post al mese', 'Contenuti dedicati ogni mese'], paddock: ['Non incluso', 'Non incluso', 'Accesso a una gara', 'Accesso a tutte le gare'],
      mail: l => `Ciao Marco, mi interessa il livello ${l} per la stagione 2027.` },
    en: { lv1: 'Supporter', lv2: 'Partner', lv3: 'Official partner', lv4: 'Main sponsor', pTuta: 'Leathers', pMoto: 'Bike', pCasco: 'Helmet', pSocial: 'Social media', pPaddock: 'Paddock and events', pPaddockS: '2027 race calendar', presence: 'Brand presence', want: 'I want this level', cfgNote: 'Packages are indicative: each one is built together with the partner.',
      tuta: ['Sleeve', 'Sleeve and leg', 'Back', 'Back and shoulders'], moto: ['Not included', 'Side panel', 'Side panel and tail', 'Number plate and fairing'], casco: ['Not included', 'Not included', 'Side', 'Front and side'],
      social: ['End-of-season thank-you', 'One post per season', 'One post per month', 'Dedicated content every month'], paddock: ['Not included', 'Not included', 'Access to one race', 'Access to every race'],
      mail: l => `Hi Marco, I'm interested in the ${l} level for the 2027 season.` },
    es: { lv1: 'Supporter', lv2: 'Partner', lv3: 'Official partner', lv4: 'Main sponsor', pTuta: 'Mono', pMoto: 'Moto', pCasco: 'Casco', pSocial: 'Redes', pPaddock: 'Paddock y eventos', pPaddockS: 'Carreras del calendario 2027', presence: 'Presencia de la marca', want: 'Quiero este nivel', cfgNote: 'Las propuestas son orientativas: cada paquete se construye junto al patrocinador.',
      tuta: ['Manga', 'Manga y pierna', 'Espalda', 'Espalda y hombros'], moto: ['No incluida', 'Lateral', 'Lateral y colín', 'Placa portanúmero y carenado'], casco: ['No incluido', 'No incluido', 'Lateral', 'Frontal y lateral'],
      social: ['Agradecimiento a final de temporada', 'Un post por temporada', 'Un post al mes', 'Contenido dedicado cada mes'], paddock: ['No incluido', 'No incluido', 'Acceso a una carrera', 'Acceso a todas las carreras'],
      mail: l => `Hola Marco, me interesa el nivel ${l} para la temporada 2027.` }
  };
  const cfg = $('#cfg');
  let level = 4;
  const OFF = /^(Non |Not |No )/;
  const renderCfg = () => {
    if (!cfg) return;
    const D = C[lang()] || C.it;
    $$('[data-cfg]', cfg).forEach(n => { if (D[n.dataset.cfg]) n.textContent = D[n.dataset.cfg]; });
    $$('[data-place]', cfg).forEach(n => { const v = D[n.dataset.place][level - 1]; n.textContent = v; n.classList.toggle('off', OFF.test(v)); });
    $$('.hs', cfg).forEach(h => h.classList.toggle('on', +h.dataset.min <= level));
    $$('.cfg-tabs button', cfg).forEach(b => b.setAttribute('aria-selected', +b.dataset.l === level));
    $('.cfg-bar', cfg).style.transform = `translateX(${(level - 1) * 100}%)`;
    $('.cfg-pct', cfg).textContent = (level * 25) + '%';
    $$('.cfg-ph img', cfg).forEach((img, i) => img.style.filter = i < 2 || level >= 3 ? 'saturate(1) brightness(.92)' : '');
    labelBtns();
  };
  if (cfg) {
    $$('.cfg-tabs button', cfg).forEach(b => b.addEventListener('click', () => { level = +b.dataset.l; renderCfg(); }));
    $('#cfgCta').addEventListener('click', () => {
      const D = C[lang()] || C.it, ta = $('#f-m');
      if (ta && !ta.value) ta.value = D.mail(D['lv' + level]);
    });
    renderCfg();
  }
  new MutationObserver(() => { renderCfg(); labelBtns(); splitManifesto(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ---------- manifesto: parole che si accendono ---------- */
  let manTween;
  function splitManifesto() {
    const el = $('[data-manifesto]');
    if (!el || REDUCE || !window.gsap) return;
    if (manTween) { manTween.scrollTrigger && manTween.scrollTrigger.kill(); manTween.kill(); }
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="word">${w}</span>`).join(' ');
    manTween = gsap.fromTo($$('.word', el), { opacity: .16 }, { opacity: 1, stagger: .08, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: true } });
  }

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  /* contatori: funzionano anche senza animazioni */
  const counters = $$('.facts b, .champ b, .rcard b, .s-card .stats b').filter(b => /^\+?[\d.]+K?\+?$/.test(b.textContent.trim()));

  if (REDUCE) { $$('.marquee-track').forEach(t => t.style.animation = 'mq 60s linear infinite'); return; }

  /* ---------- smooth scroll ---------- */
  let lenis;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: .09, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.4 });
    }));
    const obs = new MutationObserver(() => document.body.classList.contains('lock') ? lenis.stop() : lenis.start());
    obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  const mm = gsap.matchMedia();
  mm.add({ desk: '(hover: hover) and (min-width: 861px)', any: '(min-width: 0px)' }, ctx => {
    const { desk } = ctx.conditions;

    /* hero: entrata */
    const tl = gsap.timeline({ delay: document.getElementById('intro')?.classList.contains('out') ? .2 : 3.1 });
    tl.from('.hero .h-ss', { yPercent: 30, opacity: 0, duration: 1.4, ease: 'expo.out' })
      .from('.hero .claim', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out' }, '-=1')
      .from('.hero .ctas .btn', { y: 30, opacity: 0, duration: 1, stagger: .1, ease: 'expo.out' }, '-=.85')
      .from('.hero-meta > *', { y: 16, opacity: 0, duration: .8, stagger: .08, ease: 'expo.out' }, '-=.7');
    /* hero: uscita in parallasse */
    gsap.to('.hero-in', { yPercent: -28, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    /* hero: zoom lento d'ingresso, parallasse morbida col mouse e con lo scroll */
    gsap.fromTo('.hero picture', { scale: 1.18 }, { scale: 1.06, duration: 2.8, ease: 'power3.out' });
    gsap.to('.hero picture', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    if (desk) {
      const hx = gsap.quickTo('.hero picture img', 'x', { duration: 1.6, ease: 'power3.out' }), hy = gsap.quickTo('.hero picture img', 'y', { duration: 1.6, ease: 'power3.out' });
      const lx = gsap.quickTo('.hero-in', 'x', { duration: 1.6, ease: 'power3.out' });
      $('.hero').addEventListener('mousemove', e => { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; hx(nx * -26); hy(ny * -16); lx(nx * 12); });
      $('.hero').addEventListener('mouseleave', () => { hx(0); hy(0); lx(0); });
    }

    /* marquee che segue la velocità */
    $$('.marquee-track').forEach(track => {
      const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ onUpdate: s => { const v = Math.abs(s.getVelocity()) / 250; gsap.to(loop, { timeScale: (s.direction || 1) * Math.max(1, Math.min(v, 6)), duration: .4, overwrite: true }); } });
    });

    /* titoli grandi: le righe salgono (senza toccare i testi tradotti) */
    $$('.h2, .t-year, .next h2').forEach(el => {
      const parts = [...el.children].filter(c => c.tagName !== 'BR');
      gsap.from(parts.length ? parts : el, { yPercent: 60, opacity: 0, rotate: 2, duration: 1.3, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });

    /* foto: tendina + parallasse interna */
    $$('.s-media figure, .s-trio figure, .g-photo, .early-ph figure, .cfg-ph').forEach(box => {
      const img = box.querySelector('img'); if (!img) return;
      gsap.fromTo(box, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: box, start: 'top 88%', once: true } });
      if (!box.classList.contains('cfg-ph')) gsap.fromTo(img, { yPercent: -3.5 }, { yPercent: 3.5, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* anni giganti e 88100 in parallasse */
    $$('.s-bgyr').forEach(y => gsap.fromTo(y, { yPercent: 25 }, { yPercent: -25, ease: 'none', scrollTrigger: { trigger: y.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.fromTo('.profile .zip', { yPercent: 20 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.profile .s-left', { y: 80 }, { y: -80, ease: 'none', scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.profile .s-right', { y: -40 }, { y: 100, ease: 'none', scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* sipario: si apre arrivando, la foto respira con lo scroll */
    gsap.fromTo('.t-bg img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.teaser27', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* telefono instagram */
    gsap.fromTo('.phone', { rotate: -6, y: 60 }, { rotate: 3, y: -40, ease: 'none', scrollTrigger: { trigger: '.social', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* navbar che si nasconde scendendo */
    const nav = $('#nav');
    ScrollTrigger.create({ start: 160, end: 'max', onUpdate: s => { if (!nav.classList.contains('menu-open')) nav.classList.toggle('hide', s.direction === 1); } });

    if (desk) {
      /* bottoni magnetici */
      $$('[data-magnetic]').forEach(b => {
        const xTo = gsap.quickTo(b, 'x', { duration: .7, ease: 'elastic.out(1,.45)' }), yTo = gsap.quickTo(b, 'y', { duration: .7, ease: 'elastic.out(1,.45)' });
        b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .25); yTo((e.clientY - r.top - r.height / 2) * .35); });
        b.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
      });
      /* cursore */
      const c = $('.cursor');
      if (c) {
        document.documentElement.classList.add('has-cursor');
        const cx = gsap.quickTo(c, 'x', { duration: .3, ease: 'power3' }), cy = gsap.quickTo(c, 'y', { duration: .3, ease: 'power3' });
        addEventListener('mousemove', e => { cx(e.clientX); cy(e.clientY); });
        $$('a, button, .cfg-ph').forEach(el => { el.addEventListener('mouseenter', () => gsap.to(c, { scale: 4.2, duration: .35 })); el.addEventListener('mouseleave', () => gsap.to(c, { scale: 1, duration: .35 })); });
      }
    }
    return () => {};
  });

  /* contatori */
  counters.forEach(b => {
    const raw = b.textContent.trim(), m = raw.match(/^(\+?)([\d.]+)(K?\+?)$/); if (!m) return;
    const end = parseFloat(m[2].replace(/\./g, '')), dots = m[2].includes('.'), o = { v: 0 };
    const fmt = v => m[1] + (dots ? String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : Math.round(v)) + m[3];
    b.textContent = fmt(0);
    gsap.to(o, { v: end, duration: 2, ease: 'power3.out', onUpdate: () => b.textContent = fmt(o.v), scrollTrigger: { trigger: b, start: 'top 90%', once: true } });
  });

  splitManifesto();
  addEventListener('load', () => ScrollTrigger.refresh());
})();
