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
    it: { gK: 'Gallery', gH1: 'In pista,', gH2: 'dal 2013 a oggi', g0: "Aprilia RS 660 in piega", g1: "Flat Track, bagarre in curva", g2: "Il logo Southside Hustler sul codone", g3: "MARKO e il 12 sulla tuta", g4: "#21, bagarre in ESBK", g5: "Mugello, il 12 in mezzo al gruppo", g6: "CIV 2025, festa con la squadra", g7: "Ranch VR46", g8: "Aprilia RS 660, piega laterale", g9: "La moto e il trofeo del Mugello", g10: "#21, piega ravvicinata", g11: "Un sorriso nel box", g12: "Flat Track, bandiera a scacchi", g13: "Bagarre sul rettilineo", g14: "Imola, frontale", g15: "Yamaha R3, casco e moto", g16: "Imola, pit lane", g17: "Flat Track, il 12 in bagarre", g18: "Gradara Corse, pit lane", g19: "SIC Supermoto Day 2018", g20: "12 pollici, Pomposa 2019", g21: "La prima gara, 2013", mCal: 'Calendario 2027', cK: 'Programma 2027', cH1: 'Tutto l’italiano,', cH2: 'l’assalto al mondiale', cL: 'Il 2027 è la stagione del ritorno al Flat Track: tutto il Campionato Italiano, una wildcard nel Mondiale FIM e, in valutazione, l’Europeo e altri campionati proposti nel corso dell’anno.', cP1: 'round nel Campionato Italiano Flat Track', cP1s: 'Obiettivo: tutta la stagione', cP2: 'wildcard nel Mondiale FIM Flat Track', cP2s: 'Obiettivo: Terenzano, 8 maggio', cP3: 'Europeo Flat Track', cP3s: 'In valutazione', cP4: 'altri campionati', cP4s: 'Su proposta, nel corso del 2027', cTba: 'Data e pista da annunciare', cCI: 'Campionato Italiano', cWild: 'Wildcard Mondiale · obiettivo', cAp: 'apr', cMa: 'mag', cGi: 'giu', cSe: 'set', cNote: 'Calendari ufficiali FMI e FIM pubblicati a dicembre 2026. Il programma di Marco è in definizione: squadra, wildcard e partecipazioni non sono ancora confermate.', rK: 'Campagna 2027', rT: 'Non solo un logo: un riscontro misurabile', rL: 'Ogni partner riceve strumenti per capire quanto rende la sua presenza: clienti che arrivano, codici usati, visualizzazioni reali.', r1t: 'Codice dedicato', r1s: 'Un codice sconto MARKO12 con il nome del partner, per contare vendite e clienti portati dalla community.', r2t: 'Link tracciato', r2s: 'Link personale in bio e nelle storie, con statistiche di clic sul sito del partner.', r3t: 'Contenuti in gara', r3s: 'Reel e storie con il prodotto in uso: in pista, nel box e in allenamento.', r4t: 'Report dopo ogni round', r4s: 'Risultati, foto, visualizzazioni, clic e codici usati, inviati al partner dopo ogni gara.', sK: 'Per tifosi e piccole attività', sT: 'Squadra 12: il tuo nome sulla moto', sL: 'Un contributo alla portata di tutti per entrare nel progetto 2027: il tuo nome o quello della tua attività sul codone della moto da Flat Track, una foto ricordo firmata e un ringraziamento sui social.', sC: 'Entra nella Squadra 12', squad: 'Ciao Marco, voglio entrare nella Squadra 12 per la stagione 2027.', lv1: 'Supporter', lv2: 'Partner', lv3: 'Official partner', lv4: 'Main sponsor', pTuta: 'Tuta', pMoto: 'Moto', pCasco: 'Casco', pSocial: 'Social', pPaddock: 'Paddock ed eventi', pPaddockS: 'Gare del calendario 2027', presence: 'Presenza del marchio', want: 'Voglio questo livello', cfgNote: 'Le proposte sono indicative: ogni pacchetto si costruisce insieme al partner.',
      tuta: ['Manica', 'Manica', 'Spalla', 'Spalla'], moto: ['Non inclusa', 'Fianchetto', 'Convogliatore', 'Tabella anteriore'], casco: ['Non incluso', 'Non incluso', 'Laterale', 'Frontale'],
      social: ['Ringraziamento a fine stagione', 'Un post a stagione', 'Un post al mese', 'Contenuti dedicati ogni mese'], paddock: ['Non incluso', 'Non incluso', 'Accesso a una gara', 'Accesso a tutte le gare'],
      mail: l => `Ciao Marco, mi interessa il livello ${l} per la stagione 2027.` },
    en: { gK: 'Gallery', gH1: 'On track,', gH2: 'from 2013 to today', g0: "Aprilia RS 660 at full lean", g1: "Flat Track, battle in the corner", g2: "The Southside Hustler logo on the tail", g3: "MARKO and the 12 on the leathers", g4: "#21, battle in ESBK", g5: "Mugello, the 12 in the pack", g6: "CIV 2025, celebrating with the team", g7: "VR46 Ranch", g8: "Aprilia RS 660, side lean", g9: "The bike and the Mugello trophy", g10: "#21, close-up lean", g11: "A smile in the box", g12: "Flat Track, chequered flag", g13: "Battle on the straight", g14: "Imola, head-on", g15: "Yamaha R3, helmet and bike", g16: "Imola, pit lane", g17: "Flat Track, the 12 in battle", g18: "Gradara Corse, pit lane", g19: "SIC Supermoto Day 2018", g20: "12-inch, Pomposa 2019", g21: "The first race, 2013", mCal: '2027 calendar', cK: '2027 programme', cH1: 'The full Italian series,', cH2: 'a shot at the world stage', cL: '2027 is the season of the return to Flat Track: the full Italian Championship, a wildcard in the FIM World Championship and, under evaluation, the European Championship and other series offered during the year.', cP1: 'rounds in the Italian Flat Track Championship', cP1s: 'Goal: the full season', cP2: 'wildcard in the FIM Flat Track World Championship', cP2s: 'Goal: Terenzano, 8 May', cP3: 'European Flat Track Championship', cP3s: 'Under evaluation', cP4: 'other championships', cP4s: 'On offer during 2027', cTba: 'Date and track to be announced', cCI: 'Italian Championship', cWild: 'World Championship wildcard · goal', cAp: 'apr', cMa: 'may', cGi: 'jun', cSe: 'sep', cNote: 'Official FMI and FIM calendars published in December 2026. Marco’s programme is being defined: team, wildcard and entries are not confirmed yet.', rK: '2027 campaign', rT: 'Not just a logo: measurable results', rL: 'Every partner gets tools to see what their presence delivers: customers coming in, codes redeemed, real views.', r1t: 'Dedicated code', r1s: 'A MARKO12 discount code with the partner’s name, to count the sales and customers brought by the community.', r2t: 'Tracked link', r2s: 'A personal link in bio and stories, with click statistics to the partner’s website.', r3t: 'Race content', r3s: 'Reels and stories with the product in use: on track, in the box and in training.', r4t: 'Report after every round', r4s: 'Results, photos, views, clicks and codes redeemed, sent to the partner after every race.', sK: 'For fans and small businesses', sT: 'Team 12: your name on the bike', sL: 'An affordable way to join the 2027 project: your name or your business on the tail of the Flat Track bike, a signed photo and a thank-you on social media.', sC: 'Join Team 12', squad: 'Hi Marco, I want to join Team 12 for the 2027 season.', lv1: 'Supporter', lv2: 'Partner', lv3: 'Official partner', lv4: 'Main sponsor', pTuta: 'Riding gear', pMoto: 'Bike', pCasco: 'Helmet', pSocial: 'Social media', pPaddock: 'Paddock and events', pPaddockS: '2027 race calendar', presence: 'Brand presence', want: 'I want this level', cfgNote: 'Packages are indicative: each one is built together with the partner.',
      tuta: ['Sleeve', 'Sleeve', 'Shoulder', 'Shoulder'], moto: ['Not included', 'Side panel', 'Radiator shroud', 'Front number plate'], casco: ['Not included', 'Not included', 'Side', 'Forehead'],
      social: ['End-of-season thank-you', 'One post per season', 'One post per month', 'Dedicated content every month'], paddock: ['Not included', 'Not included', 'Access to one race', 'Access to every race'],
      mail: l => `Hi Marco, I'm interested in the ${l} level for the 2027 season.` },
    es: { gK: 'Galería', gH1: 'En pista,', gH2: 'de 2013 a hoy', g0: "Aprilia RS 660 en plena inclinación", g1: "Flat Track, lucha en la curva", g2: "El logo Southside Hustler en el colín", g3: "MARKO y el 12 en el mono", g4: "#21, lucha en el ESBK", g5: "Mugello, el 12 en el grupo", g6: "CIV 2025, celebración con el equipo", g7: "Ranch VR46", g8: "Aprilia RS 660, inclinación lateral", g9: "La moto y el trofeo de Mugello", g10: "#21, inclinación de cerca", g11: "Una sonrisa en el box", g12: "Flat Track, bandera a cuadros", g13: "Lucha en la recta", g14: "Imola, de frente", g15: "Yamaha R3, casco y moto", g16: "Imola, pit lane", g17: "Flat Track, el 12 en lucha", g18: "Gradara Corse, pit lane", g19: "SIC Supermoto Day 2018", g20: "12 pulgadas, Pomposa 2019", g21: "La primera carrera, 2013", mCal: 'Calendario 2027', cK: 'Programa 2027', cH1: 'Todo el italiano,', cH2: 'el asalto al mundial', cL: '2027 es la temporada de la vuelta al Flat Track: todo el Campeonato Italiano, una wildcard en el Mundial FIM y, en estudio, el Europeo y otros campeonatos que se propongan durante el año.', cP1: 'rondas en el Campeonato Italiano de Flat Track', cP1s: 'Objetivo: toda la temporada', cP2: 'wildcard en el Mundial FIM de Flat Track', cP2s: 'Objetivo: Terenzano, 8 de mayo', cP3: 'Europeo de Flat Track', cP3s: 'En estudio', cP4: 'otros campeonatos', cP4s: 'Según propuestas, durante 2027', cTba: 'Fecha y circuito por anunciar', cCI: 'Campeonato Italiano', cWild: 'Wildcard Mundial · objetivo', cAp: 'abr', cMa: 'may', cGi: 'jun', cSe: 'sep', cNote: 'Calendarios oficiales FMI y FIM publicados en diciembre de 2026. El programa de Marco está en definición: equipo, wildcard y participaciones aún no confirmados.', rK: 'Campaña 2027', rT: 'No solo un logo: resultados medibles', rL: 'Cada patrocinador recibe herramientas para saber cuánto rinde su presencia: clientes que llegan, códigos usados, visualizaciones reales.', r1t: 'Código dedicado', r1s: 'Un código de descuento MARKO12 con el nombre del patrocinador, para contar ventas y clientes que llegan desde la comunidad.', r2t: 'Enlace con seguimiento', r2s: 'Enlace personal en la bio y en las stories, con estadísticas de clics a la web del patrocinador.', r3t: 'Contenido en carrera', r3s: 'Reels y stories con el producto en uso: en pista, en el box y entrenando.', r4t: 'Informe tras cada ronda', r4s: 'Resultados, fotos, visualizaciones, clics y códigos usados, enviados al patrocinador después de cada carrera.', sK: 'Para aficionados y pequeños negocios', sT: 'Equipo 12: tu nombre en la moto', sL: 'Una aportación al alcance de todos para entrar en el proyecto 2027: tu nombre o el de tu negocio en el colín de la moto de Flat Track, una foto firmada y un agradecimiento en redes.', sC: 'Únete al Equipo 12', squad: 'Hola Marco, quiero unirme al Equipo 12 para la temporada 2027.', lv1: 'Supporter', lv2: 'Partner', lv3: 'Official partner', lv4: 'Main sponsor', pTuta: 'Mono', pMoto: 'Moto', pCasco: 'Casco', pSocial: 'Redes', pPaddock: 'Paddock y eventos', pPaddockS: 'Carreras del calendario 2027', presence: 'Presencia de la marca', want: 'Quiero este nivel', cfgNote: 'Las propuestas son orientativas: cada paquete se construye junto al patrocinador.',
      tuta: ['Manga', 'Manga', 'Hombro', 'Hombro'], moto: ['No incluida', 'Panel lateral', 'Aleta del radiador', 'Placa frontal'], casco: ['No incluido', 'No incluido', 'Lateral', 'Frontal'],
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
    $$('[data-cap]').forEach(n => { if (D[n.dataset.cap]) n.alt = D[n.dataset.cap]; });
    $$('[data-place]', cfg).forEach(n => { const v = D[n.dataset.place][level - 1]; n.textContent = v; n.classList.toggle('off', OFF.test(v)); });
    // Each column uses one placement per tier. Zero means no placement.
    const placements = { tuta: [1,1,4,4], moto: [0,2,3,4], casco: [0,0,3,4] };
    cfg.querySelectorAll('.cfg-ph').forEach(card => {
      const key = $('[data-place]', card).dataset.place;
      const selected = placements[key][level - 1];
      card.querySelectorAll('.hs').forEach(h => h.classList.toggle('on', +h.dataset.min === selected));
    });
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


  /* ---------- gallery: lightbox ---------- */
  const lb = $('#lightbox');
  if (lb) {
    const items = $$('.g-item'), img = $('img', lb), cap = $('figcaption', lb);
    let cur = 0, last = null;
    const show = i => { cur = (i + items.length) % items.length; const a = items[cur], t = a.querySelector('img'); img.src = a.href; img.alt = t.alt; cap.textContent = t.alt; };
    const open = i => { last = document.activeElement; show(i); lb.hidden = false; requestAnimationFrame(() => lb.classList.add('on')); document.body.classList.add('lock'); $('.lb-close', lb).focus(); };
    const close = () => { lb.classList.remove('on'); setTimeout(() => lb.hidden = true, 300); document.body.classList.remove('lock'); last && last.focus(); };
    items.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); open(i); }));
    $('.lb-close', lb).addEventListener('click', close);
    $('.lb-prev', lb).addEventListener('click', () => show(cur - 1));
    $('.lb-next', lb).addEventListener('click', () => show(cur + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
    let sx = 0; lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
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
    tl.from('.hero .rider', { y: 22, opacity: 0, stagger: .08, duration: 1.05, ease: 'expo.out' })
      .from('.podium-bar .claim', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out' }, '-=1')
      .from('.podium-bar .ctas .btn', { y: 30, opacity: 0, duration: 1, stagger: .1, ease: 'expo.out' }, '-=.85');
    /* hero: uscita in parallasse */
    gsap.to('.hero-in', { yPercent: -14, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    /* marquee che segue la velocità */
    $$('.marquee-track').forEach(track => {
      const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1, force3D: true });
      let lastTs = 1;
      ScrollTrigger.create({ trigger: track.closest('.marquee') || track, start: 'top bottom', end: 'bottom top',
        onToggle: s => s.isActive ? loop.play() : loop.pause(),
        onUpdate: s => { const v = Math.abs(s.getVelocity()) / 250; const ts = Math.round((s.direction || 1) * Math.max(1, Math.min(v, 6)) * 2) / 2;
          if (ts !== lastTs) { lastTs = ts; gsap.to(loop, { timeScale: ts, duration: .4, overwrite: true }); } } });
    });

    /* titoli grandi: le righe salgono (senza toccare i testi tradotti) */
    $$('.h2, .t-year, .next h2').forEach(el => {
      const parts = [...el.children].filter(c => c.tagName !== 'BR');
      gsap.from(parts.length ? parts : el, { yPercent: 60, opacity: 0, rotate: 0, duration: .85, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });

    /* parallassi solo su desktop: su telefono e tablet restano solo le entrate */
    const FX = matchMedia('(min-width:901px) and (hover:hover)').matches;
    /* foto: tendina + parallasse interna */
    $$('.s-media figure, .s-trio figure, .g-photo, .early-ph figure, .cfg-ph').forEach(box => {
      const img = box.querySelector('img'); if (!img) return;
      gsap.fromTo(box, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .88, ease: 'power3.out', scrollTrigger: { trigger: box, start: 'top 88%', once: true } });
      if (FX && !box.closest('.s-media, .s-trio, .cfg-ph')) gsap.fromTo(img, { yPercent: -3.5 }, { yPercent: 3.5, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* anni giganti e 88100 in parallasse */
    if (FX) {
    $$('.s-bgyr').forEach(y => gsap.fromTo(y, { yPercent: 25 }, { yPercent: -25, ease: 'none', scrollTrigger: { trigger: y.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.fromTo('.profile .zip', { yPercent: 20 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.profile .s-left', { y: 12 }, { y: -12, ease: 'none', scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.profile .s-right', { y: -10 }, { y: 10, ease: 'none', scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* sipario: si apre arrivando, la foto respira con lo scroll */
    gsap.fromTo('.t-bg img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.teaser27', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* telefono instagram */
    gsap.fromTo('.phone', { rotate: -6, y: 60 }, { rotate: 3, y: -40, ease: 'none', scrollTrigger: { trigger: '.social', start: 'top bottom', end: 'bottom top', scrub: true } });
    }

    /* navbar che si nasconde scendendo */
    const nav = $('#nav');
    ScrollTrigger.create({ start: 160, end: 'max', onUpdate: s => { if (!nav.classList.contains('menu-open')) nav.classList.toggle('hide', s.direction === 1); } });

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
