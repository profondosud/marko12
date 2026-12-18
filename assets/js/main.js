(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Intro: short, skippable, once per session ---------- */
  const intro = $('#intro');
  let seen = false;
  try { seen = sessionStorage.getItem('m12-intro') === '1'; } catch (e) {}
  const endIntro = () => {
    if (intro.classList.contains('out')) return;
    intro.classList.add('out');
    document.body.classList.remove('lock');
    try { sessionStorage.setItem('m12-intro', '1'); } catch (e) {}
  };
  if (seen || reduce) { intro.classList.add('out'); }
  else {
    document.body.classList.add('lock');
    setTimeout(endIntro, 2300);
    $('#skipIntro').addEventListener('click', endIntro);
    addEventListener('keydown', e => { if (e.key === 'Escape') endIntro(); }, { once: true });
  }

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
  $('.logo').addEventListener('click', () => setMenu(false));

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
      c1t: 'A minibike and my father', s1: 'First race at 7. My father beside me in the pit box, me learning what winning means.', c1a: '<em>2013</em> · First race, aged 7', c1b: '<em>2014</em> · Three wins in SSBK Junior ASI Minimoto',
      c1c: '<em>2015</em> · SSBK Junior ASI Champion, scholarship at Lorenz School, Como', c1d: '<em>2016</em> · 3rd TT Racing Junior B Trophy, 5th Coppa Italia in Rieti',
      c2t: 'Leaving the South', s2: 'To race you had to leave: Vallelunga, the SIC, the Ohvale European Trophy. Mile after mile, always with the 12.', c2a: '<em>2017</em> · CNV Ohvale Southern selection champion, CIV debut at Vallelunga in the Top 5, 4th SIC Day',
      c2b: '<em>2018</em> · SIC Day win, Top 8 in the Ohvale European, 5th CIV Junior Ohvale', c2c: '<em>2019</em> · 4th 12 Inch Italia Cup MiniGP Under',
      c3t: 'Big bikes', s3: 'From minibikes to the Yamaha R3. In the first year always in the leading group, with the podium slipping away several times because of the team’s technical limits. In 2021 I start flat out: pole, track record, podium and win. Then a disputed disqualification and an injury end my season.', c3a: '<em>2020</em> · Yamaha R3 Cup debut: fastest laps in races, always in the leading group, podium missed narrowly several times', c3b: '<em>2021</em> · Season start with pole, track record, podium and win. Then the season was cut short by a disputed disqualification and an injury',
      c4t: 'The Ranch', s4: 'Yamaha picks me for Valentino Rossi’s Ranch: fastest rider and best in the physical test. At 16 I become the youngest rider in the world to race in the Flat Track World Championship. On tarmac, with MMR, a lot of potential held back by constant technical problems.', c4d: '<em>Yamaha R3 Cup</em> with team MMR: a season with lots of potential but few results due to constant technical problems', iq1: 'Waiter at night.', iq2: 'Mechanic in the morning.', iq3: 'Whatever it took to race.', iqc: '— Marco, from the 2026 brochure', c4a: 'Selected by Yamaha for the <em>bLU cRU</em> campus at Valentino Rossi’s Ranch: fastest rider and best in the physical test',
      c4b: '<em>FIM Flat Track World Championship</em> debut in Boves, aged 16: the youngest rider in the world to race in it', c4c: 'Races in the <em>Italian Flat Track Championship</em> and Coppa Italia',
      c5t: 'The step up to 600', s5: 'The jump to 600 and hard SC3 tyres to understand in the heat: a year to adapt, closed with the Pirelli Cup title and two races to spare.', c5a: '<em>2023</em> · Step up to 600: a season adapting to the class, especially to the hard SC3 tyres in high temperatures. And the <em>Pirelli Cup 600 SC3</em> title comes, with two races to spare', c5b: '<em>2024</em> · Signs with <em>Gradara Corse</em> on the Aprilia RS 660, in a top-level championship',
      c5t2: 'The rebirth', s5b: 'I sign with Gradara Corse in a top-level championship. I learn a lot, starting from my teammates, but my right arm holds me back: compartment syndrome. After surgery I push again and close the season with a win at Alpe Adria.', c5c: 'Season limited by compartment syndrome in the right arm, until surgery', c5d: 'With the arm fixed, closes the season with a win at <em>Alpe Adria</em>', c6t: 'Back at the front', s6: 'Started 2025 at the top, fighting for the podium until the last corner of the last lap. Podium and fastest lap at Mugello on the Aprilia RS 660. Then my season with MMR ends: the seat goes to a rider with a bigger budget. At Imola I race with another team, with no practice and without knowing the track: P13 in qualifying and in the leading group fighting for the podium, until two technical problems stop me. At the end of the year, thanks to my speed, Michelin calls me up in the Coppa Italia to test its tyres on the Aprilia: I win the race at Vallelunga. The speed I showed in 2025 brings me one step from the WorldSBK, Sportbike class: the deal falls through, once again, because of budget.', c6z: 'Season start at the top, fighting for the podium until the last corner of the last lap', c6a: '3rd place and fastest lap at <em>Mugello</em> in the Aprilia RS 660 Trophy', c6m: 'Season with team MMR ended early: the seat went to a rider with a bigger budget', c6i: 'At <em>Imola</em> with another team, qualifying and races only, without knowing the track: P13 in qualifying, in the leading group fighting for the podium. Two retirements due to technical problems', c6b: 'At the end of the year, thanks to his speed, <em>Michelin</em> calls him up in the Coppa Italia to test its tyres on the Aprilia', c6c: 'Win in the <em>Vallelunga</em> race', c6w: 'Close to signing for the <em>WorldSBK</em> Sportbike class: the chance slipped away because of budget',
      c7t: 'Starting from zero', s7: 'At the end of 2025 I leave for Spain to train and arrive better prepared. But without the World Championship almost all my sponsors walk away. Offers come from several championships, and in the end I take the only road my remaining budget allows: ESBK, with a team with limited means. It lasts two races: too many technical problems to finish a full weekend. After Estoril, P8, we part ways.', c7a: 'Moves to <em>Spain</em> to train ahead of the season', c7b: 'Without the World Championship, most sponsors pull out', c7c: '<em>ESBK</em> with a low-budget team: two rounds, many technical problems', c7d: '<em>P8</em> at the Portuguese round in Estoril, then the split from the team', k2027: '2027 Project', h2027a: 'Back to', h2027b: 'Flat Track',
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
      c1t: 'Una minimoto y mi padre', s1: 'Primera carrera con 7 años. Mi padre a mi lado en el box, yo aprendiendo lo que significa ganar.', c1a: '<em>2013</em> · Primera carrera, con 7 años', c1b: '<em>2014</em> · Tres victorias SSBK Junior ASI Minimoto',
      c1c: '<em>2015</em> · Campeón SSBK Junior ASI, beca en la Lorenz School de Como', c1d: '<em>2016</em> · 3.º Trofeo TT Racing Junior B, 5.º Coppa Italia en Rieti',
      c2t: 'Salir del Sur', s2: 'Para correr había que irse: Vallelunga, el SIC, el Europeo Ohvale. Kilómetros y kilómetros, siempre con el 12.', c2a: '<em>2017</em> · Campeón CNV Ohvale selectiva Sur, debut CIV en Vallelunga en el Top 5, 4.º SIC Day',
      c2b: '<em>2018</em> · Victoria en el SIC Day, Top 8 en el Europeo Ohvale, 5.º CIV Junior Ohvale', c2c: '<em>2019</em> · 4.º Campeonato 12 Pulgadas Italia Cup MiniGP Under',
      c3t: 'Ruedas altas', s3: 'De la minimoto a la Yamaha R3. El primer año siempre en el grupo de cabeza, con el podio escapándose varias veces por los límites técnicos del equipo. En 2021 arranco a tope: pole, récord de la pista, podio y victoria. Luego una descalificación discutida y una lesión me paran la temporada.', c3a: '<em>2020</em> · Debut en la Yamaha R3 Cup: vueltas rápidas en carrera, siempre en el grupo de cabeza, podio rozado varias veces', c3b: '<em>2021</em> · Inicio de campeonato con pole, récord de la pista, podio y victoria. Luego la temporada se interrumpe por una descalificación discutida y una lesión',
      c4t: 'El Ranch', s4: 'Yamaha me elige para el Ranch de Valentino Rossi: el más rápido y el mejor en la prueba física. Con 16 años me convierto en el piloto más joven del mundo en correr el Mundial de Flat Track. En asfalto, con MMR, mucho potencial frenado por continuos problemas técnicos.', c4d: '<em>Yamaha R3 Cup</em> con el equipo MMR: una temporada con mucho potencial pero pocos resultados por continuos problemas técnicos', iq1: 'Camarero por la noche.', iq2: 'Mecánico por la mañana.', iq3: 'Lo que hiciera falta para correr.', iqc: '— Marco, del dossier 2026', c4a: 'Seleccionado por Yamaha para el campus <em>bLU cRU</em> en el Ranch de Valentino Rossi: el más rápido y el mejor en la prueba física',
      c4b: 'Debut en el <em>FIM Flat Track World Championship</em> en Boves, con 16 años: el piloto más joven del mundo en correrlo', c4c: 'Carreras en el <em>Campeonato Italiano de Flat Track</em> y en la Coppa Italia',
      c5t: 'El salto a la 600', s5: 'El salto a la 600 y los neumáticos duros SC3 por entender con el calor: un año para adaptarme, cerrado con el título Pirelli Cup a falta de dos carreras.', c5a: '<em>2023</em> · Salto a la 600: temporada de adaptación a la categoría, sobre todo a los neumáticos duros SC3 con altas temperaturas. Y llega el título <em>Pirelli Cup 600 SC3</em>, a falta de dos carreras', c5b: '<em>2024</em> · Firma con <em>Gradara Corse</em> en Aprilia RS 660, en un campeonato de altísimo nivel',
      c5t2: 'El renacer', s5b: 'Firmo con Gradara Corse en un campeonato de altísimo nivel. Aprendo muchísimo, empezando por mis compañeros de equipo, pero el brazo derecho me frena: síndrome compartimental. Tras la operación vuelvo a apretar y cierro la temporada ganando en el Alpe Adria.', c5c: 'Temporada limitada por el síndrome compartimental en el brazo derecho, hasta la operación', c5d: 'Resuelto el problema del brazo, cierra la temporada con la victoria en el <em>Alpe Adria</em>', c6t: 'Otra vez delante', s6: 'Empiezo el 2025 a tope, luchando por el podio hasta la última curva de la última vuelta. Podio y vuelta rápida en Mugello con la Aprilia RS 660. Luego mi temporada con MMR termina: el sitio va a un piloto con más presupuesto. En Imola corro con otro equipo, sin entrenamientos y sin conocer la pista: P13 en clasificación y en carrera en el grupo de cabeza jugándome el podio, hasta que dos problemas técnicos me paran. A final de año, gracias a mi velocidad, Michelin me llama a la Coppa Italia para probar sus neumáticos en la Aprilia: gano la carrera de Vallelunga. La velocidad que demostré en 2025 me deja a un paso del Mundial SBK, categoría Sportbike: la firma se escapa, otra vez, por el presupuesto.', c6z: 'Inicio de temporada a tope, luchando por el podio hasta la última curva de la última vuelta', c6a: '3.º y vuelta rápida en <em>Mugello</em> en el Trofeo Aprilia RS 660', c6m: 'Temporada con el equipo MMR terminada antes de tiempo: el sitio fue para un piloto con más presupuesto', c6i: 'En <em>Imola</em> con otro equipo, solo clasificación y carreras, sin conocer la pista: P13 en clasificación, en carrera en el grupo de cabeza jugándose el podio. Dos abandonos por problemas técnicos', c6b: 'A final de año, gracias a su velocidad, <em>Michelin</em> lo llama a la Coppa Italia para probar sus neumáticos en la Aprilia', c6c: 'Victoria en la carrera de <em>Vallelunga</em>', c6w: 'Cerca de firmar en el <em>Mundial SBK</em>, categoría Sportbike: oportunidad perdida por el presupuesto',
      c7t: 'Empezar de cero', s7: 'A finales de 2025 me voy a España para entrenar y llegar más preparado. Pero sin el Mundial casi todos los patrocinadores se van. Llegan propuestas de varios campeonatos y al final tomo el único camino que permite el presupuesto que queda: el ESBK, con un equipo de medios limitados. Dura dos carreras: demasiados problemas técnicos para completar un fin de semana entero. Tras Estoril, P8, nos separamos.', c7a: 'Traslado a <em>España</em> para entrenar de cara a la temporada', c7b: 'Sin el Mundial, la mayoría de los patrocinadores se retira', c7c: '<em>ESBK</em> con un equipo de presupuesto reducido: dos rondas, muchos problemas técnicos', c7d: '<em>P8</em> en la ronda portuguesa de Estoril, después la separación del equipo', k2027: 'Proyecto 2027', h2027a: 'Vuelta al', h2027b: 'Flat Track',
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
