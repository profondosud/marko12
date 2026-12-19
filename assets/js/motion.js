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
    it: { mCal: 'Calendario 2027', cK: 'Programma 2027', cH1: 'Tutto l’italiano,', cH2: 'l’assalto al mondiale', cL: 'Il 2027 è la stagione del ritorno al Flat Track: tutto il Campionato Italiano, una wildcard nel Mondiale FIM e, in valutazione, l’Europeo e altri campionati proposti nel corso dell’anno.', cP1: 'round nel Campionato Italiano Flat Track', cP1s: 'Obiettivo: tutta la stagione', cP2: 'wildcard nel Mondiale FIM Flat Track', cP2s: 'Obiettivo: Terenzano, 8 maggio', cP3: 'Europeo Flat Track', cP3s: 'In valutazione', cP4: 'altri campionati', cP4s: 'Su proposta, nel corso del 2027', cTba: 'Data e pista da annunciare', cCI: 'Campionato Italiano', cWild: 'Wildcard Mondiale · obiettivo', cAp: 'apr', cMa: 'mag', cGi: 'giu', cSe: 'set', cNote: 'Calendari ufficiali FMI e FIM pubblicati a dicembre 2026. Il programma di Marco è in definizione: squadra, wildcard e partecipazioni non sono ancora confermate.', rK: 'Campagna 2027', rT: 'Non solo un logo: un riscontro misurabile', rL: 'Ogni partner riceve strumenti per capire quanto rende la sua presenza: clienti che arrivano, codici usati, visualizzazioni reali.', r1t: 'Codice dedicato', r1s: 'Un codice sconto MARKO12 con il nome del partner, per contare vendite e clienti portati dalla community.', r2t: 'Link tracciato', r2s: 'Link personale in bio e nelle storie, con statistiche di clic sul sito del partner.', r3t: 'Contenuti in gara', r3s: 'Reel e storie con il prodotto in uso: in pista, nel box e in allenamento.', r4t: 'Report dopo ogni round', r4s: 'Risultati, foto, visualizzazioni, clic e codici usati, inviati al partner dopo ogni gara.', sK: 'Per tifosi e piccole attività', sT: 'Squadra 12: il tuo nome sulla moto', sL: 'Un contributo alla portata di tutti per entrare nel progetto 2027: il tuo nome o quello della tua attività sul codone della moto da Flat Track, una foto ricordo firmata e un ringraziamento sui social.', sC: 'Entra nella Squadra 12', squad: 'Ciao Marco, voglio entrare nella Squadra 12 per la stagione 2027.', lv1: 'Supporter', lv2: 'Partner', lv3: 'Official partner', lv4: 'Main sponsor', pTuta: 'Tuta', pMoto: 'Moto', pCasco: 'Casco', pSocial: 'Social', pPaddock: 'Paddock ed eventi', pPaddockS: 'Gare del calendario 2027', presence: 'Presenza del marchio', want: 'Voglio questo livello', cfgNote: 'Le proposte sono indicative: ogni pacchetto si costruisce insieme al partner.',
      tuta: ['Manica', 'Manica e gamba', 'Schiena', 'Schiena e spalle'], moto: ['Non inclusa', 'Fianchetto', 'Fianchetto e codone', 'Tabella portanumero e carena'], casco: ['Non incluso', 'Non incluso', 'Laterale', 'Frontale e laterale'],
      social: ['Ringraziamento a fine stagione', 'Un post a stagione', 'Un post al mese', 'Contenuti dedicati ogni mese'], paddock: ['Non incluso', 'Non incluso', 'Accesso a una gara', 'Accesso a tutte le gare'],
      mail: l => `Ciao Marco, mi interessa il livello ${l} per la stagione 2027.` },
    en: { mCal: '2027 calendar', cK: '2027 programme', cH1: 'The full Italian series,', cH2: 'a shot at the world stage', cL: '2027 is the season of the return to Flat Track: the full Italian Championship, a wildcard in the FIM World Championship and, under evaluation, the European Championship and other series offered during the year.', cP1: 'rounds in the Italian Flat Track Championship', cP1s: 'Goal: the full season', cP2: 'wildcard in the FIM Flat Track World Championship', cP2s: 'Goal: Terenzano, 8 May', cP3: 'European Flat Track Championship', cP3s: 'Under evaluation', cP4: 'other championships', cP4s: 'On offer during 2027', cTba: 'Date and track to be announced', cCI: 'Italian Championship', cWild: 'World Championship wildcard · goal', cAp: 'apr', cMa: 'may', cGi: 'jun', cSe: 'sep', cNote: 'Official FMI and FIM calendars published in December 2026. Marco’s programme is being defined: team, wildcard and entries are not confirmed yet.', rK: '2027 campaign', rT: 'Not just a logo: measurable results', rL: 'Every partner gets tools to see what their presence delivers: customers coming in, codes redeemed, real views.', r1t: 'Dedicated code', r1s: 'A MARKO12 discount code with the partner’s name, to count the sales and customers brought by the community.', r2t: 'Tracked link', r2s: 'A personal link in bio and stories, with click statistics to the partner’s website.', r3t: 'Race content', r3s: 'Reels and stories with the product in use: on track, in the box and in training.', r4t: 'Report after every round', r4s: 'Results, photos, views, clicks and codes redeemed, sent to the partner after every race.', sK: 'For fans and small businesses', sT: 'Team 12: your name on the bike', sL: 'An affordable way to join the 2027 project: your name or your business on the tail of the Flat Track bike, a signed photo and a thank-you on social media.', sC: 'Join Team 12', squad: 'Hi Marco, I want to join Team 12 for the 2027 season.', lv1: 'Supporter', lv2: 'Partner', lv3: 'Official partner', lv4: 'Main sponsor', pTuta: 'Leathers', pMoto: 'Bike', pCasco: 'Helmet', pSocial: 'Social media', pPaddock: 'Paddock and events', pPaddockS: '2027 race calendar', presence: 'Brand presence', want: 'I want this level', cfgNote: 'Packages are indicative: each one is built together with the partner.',
      tuta: ['Sleeve', 'Sleeve and leg', 'Back', 'Back and shoulders'], moto: ['Not included', 'Side panel', 'Side panel and tail', 'Number plate and fairing'], casco: ['Not included', 'Not included', 'Side', 'Front and side'],
      social: ['End-of-season thank-you', 'One post per season', 'One post per month', 'Dedicated content every month'], paddock: ['Not included', 'Not included', 'Access to one race', 'Access to every race'],
      mail: l => `Hi Marco, I'm interested in the ${l} level for the 2027 season.` },
    es: { mCal: 'Calendario 2027', cK: 'Programa 2027', cH1: 'Todo el italiano,', cH2: 'el asalto al mundial', cL: '2027 es la temporada de la vuelta al Flat Track: todo el Campeonato Italiano, una wildcard en el Mundial FIM y, en estudio, el Europeo y otros campeonatos que se propongan durante el año.', cP1: 'rondas en el Campeonato Italiano de Flat Track', cP1s: 'Objetivo: toda la temporada', cP2: 'wildcard en el Mundial FIM de Flat Track', cP2s: 'Objetivo: Terenzano, 8 de mayo', cP3: 'Europeo de Flat Track', cP3s: 'En estudio', cP4: 'otros campeonatos', cP4s: 'Según propuestas, durante 2027', cTba: 'Fecha y circuito por anunciar', cCI: 'Campeonato Italiano', cWild: 'Wildcard Mundial · objetivo', cAp: 'abr', cMa: 'may', cGi: 'jun', cSe: 'sep', cNote: 'Calendarios oficiales FMI y FIM publicados en diciembre de 2026. El programa de Marco está en definición: equipo, wildcard y participaciones aún no confirmados.', rK: 'Campaña 2027', rT: 'No solo un logo: resultados medibles', rL: 'Cada patrocinador recibe herramientas para saber cuánto rinde su presencia: clientes que llegan, códigos usados, visualizaciones reales.', r1t: 'Código dedicado', r1s: 'Un código de descuento MARKO12 con el nombre del patrocinador, para contar ventas y clientes que llegan desde la comunidad.', r2t: 'Enlace con seguimiento', r2s: 'Enlace personal en la bio y en las stories, con estadísticas de clics a la web del patrocinador.', r3t: 'Contenido en carrera', r3s: 'Reels y stories con el producto en uso: en pista, en el box y entrenando.', r4t: 'Informe tras cada ronda', r4s: 'Resultados, fotos, visualizaciones, clics y códigos usados, enviados al patrocinador después de cada carrera.', sK: 'Para aficionados y pequeños negocios', sT: 'Equipo 12: tu nombre en la moto', sL: 'Una aportación al alcance de todos para entrar en el proyecto 2027: tu nombre o el de tu negocio en el colín de la moto de Flat Track, una foto firmada y un agradecimiento en redes.', sC: 'Únete al Equipo 12', squad: 'Hola Marco, quiero unirme al Equipo 12 para la temporada 2027.', lv1: 'Supporter', lv2: 'Partner', lv3: 'Official partner', lv4: 'Main sponsor', pTuta: 'Mono', pMoto: 'Moto', pCasco: 'Casco', pSocial: 'Redes', pPaddock: 'Paddock y eventos', pPaddockS: 'Carreras del calendario 2027', presence: 'Presencia de la marca', want: 'Quiero este nivel', cfgNote: 'Las propuestas son orientativas: cada paquete se construye junto al patrocinador.',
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
    $$('[data-cfg]').forEach(n => { if (D[n.dataset.cfg]) n.textContent = D[n.dataset.cfg]; });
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
    const sq = $('#squadCta'); if (sq) sq.addEventListener('click', () => { const D = C[lang()] || C.it, ta = $('#f-m'); if (ta && !ta.value) ta.value = D.squad; });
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
      const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: .95 });
    }));
    const obs = new MutationObserver(() => document.body.classList.contains('lock') ? lenis.stop() : lenis.start());
    obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  const mm = gsap.matchMedia();
  mm.add({ desk: '(hover: hover) and (min-width: 861px)', any: '(min-width: 0px)' }, ctx => {
    const { desk } = ctx.conditions;

    /* hero: entrata */
    const tl = gsap.timeline({ delay: document.getElementById('intro')?.classList.contains('out') ? .2 : 3.1 });
    tl.from('.hero .h-ss, .hero .rider', { y: 22, opacity: 0, stagger: .08, duration: 1.05, ease: 'expo.out' })
      .from('.hero .claim', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out' }, '-=1')
      .from('.hero .ctas .btn', { y: 30, opacity: 0, duration: 1, stagger: .1, ease: 'expo.out' }, '-=.85')
      .from('.hero-meta > *', { y: 16, opacity: 0, duration: .8, stagger: .08, ease: 'expo.out' }, '-=.7');
    /* hero: uscita in parallasse */
    gsap.to('.hero-in', { yPercent: -14, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    /* hero: zoom lento d'ingresso, parallasse morbida col mouse e con lo scroll */
    gsap.fromTo('.hero picture', { scale: 1.10 }, { scale: 1.06, duration: 2.8, ease: 'power3.out' });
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
      gsap.from(parts.length ? parts : el, { yPercent: 60, opacity: 0, rotate: 0, duration: .85, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });

    /* foto: tendina + parallasse interna */
    $$('.s-media figure, .s-trio figure, .g-photo, .early-ph figure, .cfg-ph').forEach(box => {
      const img = box.querySelector('img'); if (!img) return;
      gsap.fromTo(box, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .88, ease: 'power3.out', scrollTrigger: { trigger: box, start: 'top 88%', once: true } });
      if (!box.closest('.s-media, .s-trio, .cfg-ph')) gsap.fromTo(img, { yPercent: -3.5 }, { yPercent: 3.5, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* anni giganti e 88100 in parallasse */
    $$('.s-bgyr').forEach(y => gsap.fromTo(y, { yPercent: 25 }, { yPercent: -25, ease: 'none', scrollTrigger: { trigger: y.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.fromTo('.profile .zip', { yPercent: 20 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.profile .s-left', { y: 12 }, { y: -12, ease: 'none', scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.profile .s-right', { y: -10 }, { y: 10, ease: 'none', scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true } });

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
