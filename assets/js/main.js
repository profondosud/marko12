(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Intro: South-Side Hustler che si scrive; riparte cliccando il logo ---------- */
  const tpl = $('#intro').outerHTML;
  let introTimer = null;
  const endIntro = () => {
    const intro = $('#intro');
    if (!intro || intro.classList.contains('out')) return;
    clearTimeout(introTimer);
    intro.classList.add('out');
    document.body.classList.remove('lock');
    try { sessionStorage.setItem('m12-intro', '1'); } catch (e) {}
  };
  const playIntro = () => {
    const fresh = document.createRange().createContextualFragment(tpl).firstElementChild;
    $('#intro').replaceWith(fresh);           /* new node = animations restart */
    document.body.classList.add('lock');
    fresh.querySelector('#skipIntro').addEventListener('click', endIntro);
    clearTimeout(introTimer); introTimer = setTimeout(endIntro, 3600);
  };
  addEventListener('keydown', e => { if (e.key === 'Escape') endIntro(); });
  let seen = false;
  try { seen = sessionStorage.getItem('m12-intro') === '1'; } catch (e) {}
  if (seen || reduce) $('#intro').classList.add('out'); else playIntro();
  window.M12Intro = { play: playIntro };

  /* ---------- Nav ---------- */
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = open => {
    burger.setAttribute('aria-expanded', open);
    menu.classList.toggle('open', open);
    document.body.classList.toggle('lock', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  $('.logo').addEventListener('click', e => { e.preventDefault(); setMenu(false); scrollTo({ top: 0 }); if (!reduce) playIntro(); });

  const links = $$('#menu ul a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach(s => spy.observe(s));

  /* ---------- Reveal ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(el => io.observe(el));
  } else $$('.rv').forEach(el => el.classList.add('in'));

  /* ---------- Gallery filters + lightbox ---------- */
  const items = $$('#grid button');
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
    items.forEach(i => { i.hidden = !(b.dataset.f === 'all' || i.dataset.cat === b.dataset.f); });
  }));
  const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let idx = 0, last = null;
  const visible = () => items.filter(i => !i.hidden);
  const show = i => {
    const list = visible(); idx = (i + list.length) % list.length;
    const it = list[idx], alt = $('img', it).alt;
    lbImg.src = it.dataset.full; lbImg.alt = alt; lbCap.textContent = alt + ' · ' + (idx + 1) + '/' + list.length;
  };
  const open = it => { last = it; show(visible().indexOf(it)); lb.classList.add('open'); document.body.classList.add('lock'); $('#lbX').focus(); };
  const close = () => { lb.classList.remove('open'); document.body.classList.remove('lock'); lbImg.removeAttribute('src'); last && last.focus(); };
  items.forEach(it => it.addEventListener('click', () => open(it)));
  $('#lbX').addEventListener('click', close);
  $('#lbP').addEventListener('click', () => show(idx - 1));
  $('#lbN').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'Tab') { /* keep focus inside */
      const f = $$('button', lb); const i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
  });

  /* ---------- i18n (IT default, EN, ES) ---------- */
  const T = {
    en: {
      skip: 'Skip to content', skipIntro: 'Skip intro',
      nProfile: 'Gagliano', nWins: 'Results', nCareer: 'The journey', n2027: '2027', nGallery: 'Gallery', nContact: 'Contact',
      heroEyebrow: 'Gagliano · Catanzaro · <b>88100</b>',
      heroClaim: 'From the deep South to the starting grid. Road racing and Flat Track, nothing handed to me.',
      ctaCareer: 'The journey', ctaContact: 'Contact',
      kProfile: 'Where I come from', hProfile2: 'Catanzaro · Deep South',
      profileLead: 'I was born in 2006 in Gagliano, a working-class neighbourhood of Catanzaro where money was tight and motorbikes were an expensive dream. At 7 I was already racing. I haven’t stopped since: today I live and train in Valencia.',
      quote: '“It’s a passion I was born with. I waited tables at night and worked as a mechanic in the morning just to race.”',
      f1: 'years old, first race', f2: 'race number', f3: 'years old, world debut',
      kWins: 'Results', hWins1: 'The numbers', hWins2: 'that matter', yrs: 'yrs',
      w1t: 'World Championship debut', w1p: 'FIM Flat Track World Championship in Boves: the youngest in the world to race in it.',
      w2t: 'Selected by Yamaha', w2p: 'Campus at Valentino Rossi’s Ranch: fastest rider and best in the physical test.',
      w3t: 'Pirelli Cup 600 SC3 Champion', w3p: 'Title sealed with two races to spare.',
      w4t: 'Alpe Adria round winner', w4p: 'With Gradara Corse, at the end of the season, after surgery on his right arm.',
      w5t: 'Yamaha R3 Cup, Mugello', w5p: 'Season start with pole, track record, podium and win.',
      w6t: 'Aprilia RS 660 Trophy', w6p: 'Podium and fastest lap at Mugello. Michelin tester at Vallelunga.',
      kCareer: 'The journey', hCareer1: 'From the neighbourhood', hCareer2: 'to the world stage',
      iq1: 'Waiter at night.', iq2: 'Mechanic in the morning.', iq3: 'Whatever it took to race.', iqc: '— Marco, from the 2026 brochure', p1t: "A minibike and my father", p1s: "First race at 7, with my father beside me in the pit box. Two years later I’m champion.", p1r0: "<em>2013</em> · First race, aged 7", p1r1: "<em>2014</em> · Three SSBK Junior ASI wins", p1r2: "<em>2015</em> · SSBK Junior ASI Champion, Lorenz School scholarship", p1r3: "<em>2016</em> · 3rd TT Racing Junior B Trophy", p2t: "Leaving the South", p2s: "To grow you have to leave: Vallelunga, the SIC, Europe. Always with the 12.", p2r0: "<em>2017</em> · CNV Ohvale Southern selection Champion, CIV debut in the Top 5", p2r1: "<em>2018</em> · SIC Day win, Top 8 Ohvale European, 5th CIV Junior Ohvale", p2r2: "<em>2019</em> · 4th Italia Cup MiniGP 12 inch", p3t: "Big bikes", p3s: "On the Yamaha R3 I’m in the leading group straight away. In 2021 I start with pole, record and a win, then a disputed disqualification and an injury stop everything.", p3r0: "<em>2020</em> · R3 Cup debut: fastest laps, podium narrowly missed several times", p3r1: "<em>2021</em> · Pole, track record, podium and win", p3r2: "<em>2021</em> · Season cut short by disqualification and injury", p4t: "The Ranch", p4s: "Yamaha picks me for Valentino Rossi’s Ranch. At 16 I become the youngest rider in the world to race in the Flat Track World Championship.", p4r0: "Ranch, <em>bLU cRU</em> campus: fastest and best in the physical test", p4r1: "<em>Flat Track World Championship</em> in Boves: the youngest in the world", p4r2: "Italian Flat Track Championship and Coppa Italia", p4r3: "R3 Cup with MMR: lots of potential, held back by technical problems", p5t: "The step up to 600", p5s: "A new class and hard SC3 tyres to understand in the heat. A year to adapt, and the title comes anyway.", p5r0: "<em>Pirelli Cup 600 SC3</em> Champion, with two races to spare", p6t: "The rebirth", p6s: "I sign with Gradara Corse in a top-level championship and learn from very strong teammates. I race with compartment syndrome in my right arm until surgery, then close the season with a win.", p6r0: "Aprilia RS 660 · <em>Gradara Corse</em>", p6r1: "Right-arm surgery mid-season", p6r2: "Win at <em>Alpe Adria</em>", p7t: "Back at the front", p7s: "I start fighting for the podium until the last corner. Then MMR gives my seat to a rider with more budget, and at Imola, with another team and without knowing the track, the bike lets me down while I’m fighting up front. At the end of the year Michelin calls: I win at Vallelunga and come close to the WorldSBK.", p7r0: "Podium and fastest lap at <em>Mugello</em> · Aprilia RS 660", p7r1: "Imola: P13 in qualifying, two retirements from the leading group", p7r2: "<em>Michelin</em> tester in the Coppa Italia, win at Vallelunga", p7r3: "One step from the <em>WorldSBK</em> Sportbike class, lost to budget", p8t: "Starting from zero", p8s: "Without the World Championship almost all my sponsors leave. I move to Spain and race ESBK with a team with limited means: two rounds, P8 at Estoril, then we part ways.", p8r0: "Move to <em>Spain</em> to train", p8r1: "<em>ESBK</em>: P8 at Estoril", k2027: '2027 Project', h2027a: 'Back to', h2027b: 'Flat Track',
      lead2027: '2027 starts again on dirt. Marco is preparing in Spain, training on tracks such as Rocco’s and Alcarràs.',
      g1: 'Target: Italian Flat Track Championship', g2: 'One or more World Championship wildcards', g3: 'Evaluating other national and European championships',
      note2027: 'Programme being defined: team, calendar and partners are not yet confirmed.', cta2027: 'Back the project',
      kGallery: 'Gallery', hGallery1: 'On track', hGallery2: 'and off', fAll: 'All', fSpeed: 'Road racing',
      kContact: 'Partnership & contact', hContact1: 'Race 2027', hContact2: 'with number 12',
      leadContact: 'Brands, teams and media: get in touch to be part of the 2027 Flat Track project.',
      credits: 'Photos: rider’s archive, photographer credits where shown.'
    },
    es: {
      skip: 'Ir al contenido', skipIntro: 'Saltar intro',
      nProfile: 'Gagliano', nWins: 'Palmarés', nCareer: 'El camino', n2027: '2027', nGallery: 'Galería', nContact: 'Contacto',
      heroEyebrow: 'Gagliano · Catanzaro · <b>88100</b>',
      heroClaim: 'Del sur profundo a la parrilla de salida. Velocidad y Flat Track, nada regalado.',
      ctaCareer: 'El camino', ctaContact: 'Contacto',
      kProfile: 'De dónde vengo', hProfile2: 'Catanzaro · Sur profundo',
      profileLead: 'Nací en 2006 en Gagliano, un barrio popular de Catanzaro donde el dinero escaseaba y las motos eran un sueño caro. Con 7 años ya competía. Desde entonces no he parado: hoy vivo y entreno en Valencia.',
      quote: '“Para mí es una pasión innata. Por la noche era camarero y por la mañana mecánico, con tal de poder correr.”',
      f1: 'años, primera carrera', f2: 'dorsal', f3: 'años, debut mundial',
      kWins: 'Palmarés', hWins1: 'Los números', hWins2: 'que cuentan', yrs: 'años',
      w1t: 'Debut mundial', w1p: 'FIM Flat Track World Championship en Boves: el más joven del mundo en correrlo.',
      w2t: 'Seleccionado por Yamaha', w2p: 'Campus en el Ranch de Valentino Rossi: el más rápido y el mejor en la prueba física.',
      w3t: 'Campeón Pirelli Cup 600 SC3', w3p: 'Título logrado a falta de dos carreras.',
      w4t: 'Victoria de etapa Alpe Adria', w4p: 'Con Gradara Corse, a final de temporada, tras la operación del brazo derecho.',
      w5t: 'Yamaha R3 Cup, Mugello', w5p: 'Inicio de temporada con pole, récord de la pista, podio y victoria.',
      w6t: 'Trofeo Aprilia RS 660', w6p: 'Podio y vuelta rápida en Mugello. Probador Michelin en Vallelunga.',
      kCareer: 'El camino', hCareer1: 'Del barrio', hCareer2: 'al mundial',
      iq1: 'Camarero por la noche.', iq2: 'Mecánico por la mañana.', iq3: 'Lo que hiciera falta para correr.', iqc: '— Marco, del dossier 2026', p1t: "Una minimoto y mi padre", p1s: "Primera carrera con 7 años, con mi padre a mi lado en el box. Dos años después soy campeón.", p1r0: "<em>2013</em> · Primera carrera, con 7 años", p1r1: "<em>2014</em> · Tres victorias SSBK Junior ASI", p1r2: "<em>2015</em> · Campeón SSBK Junior ASI, beca Lorenz School", p1r3: "<em>2016</em> · 3.º Trofeo TT Racing Junior B", p2t: "Salir del Sur", p2s: "Para crecer hay que irse: Vallelunga, el SIC, Europa. Siempre con el 12.", p2r0: "<em>2017</em> · Campeón CNV Ohvale selectiva Sur, debut CIV en el Top 5", p2r1: "<em>2018</em> · Victoria en el SIC Day, Top 8 Europeo Ohvale, 5.º CIV Junior Ohvale", p2r2: "<em>2019</em> · 4.º Italia Cup MiniGP 12 pulgadas", p3t: "Ruedas altas", p3s: "Con la Yamaha R3 estoy enseguida en el grupo de cabeza. En 2021 empiezo con pole, récord y victoria; luego una descalificación discutida y una lesión lo paran todo.", p3r0: "<em>2020</em> · Debut R3 Cup: vueltas rápidas, podio rozado varias veces", p3r1: "<em>2021</em> · Pole, récord de la pista, podio y victoria", p3r2: "<em>2021</em> · Temporada interrumpida por descalificación y lesión", p4t: "El Ranch", p4s: "Yamaha me elige para el Ranch de Valentino Rossi. Con 16 años me convierto en el más joven del mundo en correr el Mundial de Flat Track.", p4r0: "Ranch, campus <em>bLU cRU</em>: el más rápido y el mejor en la prueba física", p4r1: "<em>Mundial de Flat Track</em> en Boves: el más joven del mundo", p4r2: "Campeonato Italiano y Coppa Italia de Flat Track", p4r3: "R3 Cup con MMR: mucho potencial, frenado por problemas técnicos", p5t: "El salto a la 600", p5s: "Nueva categoría y neumáticos duros SC3 por entender con el calor. Un año para adaptarme, y el título llega igualmente.", p5r0: "Campeón <em>Pirelli Cup 600 SC3</em>, a falta de dos carreras", p6t: "El renacer", p6s: "Firmo con Gradara Corse en un campeonato de altísimo nivel y aprendo de compañeros muy fuertes. Corro con síndrome compartimental en el brazo derecho hasta la operación, y cierro ganando.", p6r0: "Aprilia RS 660 · <em>Gradara Corse</em>", p6r1: "Operación del brazo derecho con la temporada en marcha", p6r2: "Victoria en el <em>Alpe Adria</em>", p7t: "Otra vez delante", p7s: "Empiezo luchando por el podio hasta la última curva. Luego MMR da mi sitio a quien trae más presupuesto, y en Imola, con otro equipo y sin conocer la pista, la moto me falla mientras peleo delante. A final de año me llama Michelin: gano en Vallelunga y rozo el Mundial SBK.", p7r0: "Podio y vuelta rápida en <em>Mugello</em> · Aprilia RS 660", p7r1: "Imola: P13 en clasificación, dos abandonos desde el grupo de cabeza", p7r2: "Probador <em>Michelin</em> en la Coppa Italia, victoria en Vallelunga", p7r3: "A un paso del <em>Mundial SBK</em> Sportbike, perdido por presupuesto", p8t: "Empezar de cero", p8s: "Sin el Mundial casi todos los patrocinadores se van. Me mudo a España y corro el ESBK con un equipo de medios limitados: dos rondas, P8 en Estoril, y nos separamos.", p8r0: "Traslado a <em>España</em> para entrenar", p8r1: "<em>ESBK</em>: P8 en Estoril", k2027: 'Proyecto 2027', h2027a: 'Vuelta al', h2027b: 'Flat Track',
      lead2027: 'El 2027 vuelve a la tierra. Marco se prepara en España, entrenando también en pistas como Rocco’s y Alcarràs.',
      g1: 'Objetivo: Campeonato Italiano de Flat Track', g2: 'Una o más wildcards en el Mundial', g3: 'Valoración de otros campeonatos nacionales y europeos',
      note2027: 'Programa en definición: equipo, calendario y patrocinadores aún no confirmados.', cta2027: 'Apoya el proyecto',
      kGallery: 'Galería', hGallery1: 'En pista', hGallery2: 'y fuera', fAll: 'Todas', fSpeed: 'Velocidad',
      kContact: 'Patrocinio y contacto', hContact1: 'Corre el 2027', hContact2: 'con el 12',
      leadContact: 'Empresas, equipos y medios: escríbeme para colaborar en el proyecto Flat Track 2027.',
      credits: 'Fotos: archivo del piloto, créditos de los fotógrafos donde se indican.'
    }
  };
  const nodes = $$('[data-i18n]');
  nodes.forEach(n => { n.dataset.it = n.innerHTML; });
  const setLang = l => {
    if (!T[l] && l !== 'it') l = 'it';
    nodes.forEach(n => { const v = l === 'it' ? n.dataset.it : T[l][n.dataset.i18n]; if (v) n.innerHTML = v; });
    document.documentElement.lang = l;
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    store.set('m12-lang', l);
  };
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const saved = store.get('m12-lang');
  if (saved && saved !== 'it') setLang(saved);

  $('#yr').textContent = new Date().getFullYear();
})();
