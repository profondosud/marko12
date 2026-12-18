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
      iq1: 'Waiter at night.', iq2: 'Mechanic in the morning.', iq3: 'Whatever it took to race.', iqc: '— Marco, from the 2026 brochure', z1g: "ESBK", z1t: "Starting from zero", z1m0: "Spain", z1m1: "Low budget", z1l: "<em>P8 at Estoril</em> with what little was left.", z1c: "Without the World Championship almost all my sponsors leave. I move to Spain and race ESBK with a team with limited means: two rounds, too many technical problems, then we part ways.", z1d0: "Championship", z1v0: "ESBK", z1d1: "Base", z1v1: "Valencia", z1d2: "Result", z1v2: "P8 · Estoril", z1s0: "Estoril", z1s1: "Rounds", z2g: "Aprilia RS 660 Trophy", z2t: "Back at the front", z2m0: "MMR", z2m1: "Aprilia RS 660", z2m2: "Michelin", z2l: "<em>Podium at Mugello,</em> win at Vallelunga.", z2c: "I start fighting for the podium until the last corner. Then MMR gives my seat to a rider with more budget; at Imola, with another team and without knowing the track, I fight up front until the bike lets me down. At the end of the year Michelin calls me up in the Coppa Italia: I win at Vallelunga and come close to the WorldSBK Sportbike class.", z2d0: "Championship", z2v0: "Aprilia RS 660 Trophy · Coppa Italia", z2d1: "Team", z2v1: "MMR", z2d2: "Bike", z2v2: "Aprilia RS 660 · #12", z2d3: "Imola", z2v3: "P13 in qualifying, two retirements from the leading group", z2s0: "Mugello", z2s1: "Fastest lap", z2s2: "Vallelunga", z3g: "Alpe Adria", z3t: "The rebirth", z3m0: "Gradara Corse", z3m1: "Aprilia RS 660", z3l: "<em>Alpe Adria win</em> after surgery.", z3c: "I sign with Gradara Corse in a top-level championship and learn from very strong teammates. I race with compartment syndrome in my right arm until surgery, then close the season with a win.", z3d0: "Team", z3v0: "Gradara Corse", z3d1: "Bike", z3v1: "Aprilia RS 660", z3d2: "Setback", z3v2: "Compartment syndrome, right arm", z3d3: "Result", z3v3: "Alpe Adria win", z3s0: "Alpe Adria", z4g: "Pirelli Cup 600 SC3", z4t: "The step up to 600", z4m0: "600 cc", z4m1: "SC3 tyres", z4l: "<em>Champion</em> with two races to spare.", z4c: "A new class and hard SC3 tyres to understand in the heat. A year to adapt, and the title comes anyway.", z4d0: "Championship", z4v0: "Pirelli Cup 600 SC3", z4d1: "Result", z4v1: "Champion", z4s0: "Championship", z4s1: "Races to spare", z5g: "Flat Track World Championship", z5t: "The Ranch and the World Championship", z5m0: "Yamaha bLU cRU", z5m1: "R3 Cup · MMR", z5l: "<em>Aged 16:</em> the youngest in the world in the Flat Track World Championship.", z5c: "Yamaha picks me for Valentino Rossi’s Ranch: fastest and best in the physical test. I debut in the World Championship at Boves and race the Italian Flat Track Championship and Coppa Italia. On tarmac, in the R3 Cup with MMR, lots of potential held back by technical problems.", z5d0: "Ranch", z5v0: "Fastest, best physical test", z5d1: "World Ch.", z5v1: "Boves, aged 16", z5d2: "Italy", z5v2: "Italian Championship and Coppa Italia FT", z5d3: "Tarmac", z5v3: "Yamaha R3 Cup · MMR", z5s0: "Years old", z5s1: "Ranch", z6g: "Yamaha R3 Cup", z6t: "A flying start", z6m0: "Yamaha R3", z6l: "<em>Pole, record, podium and win</em> at the start of the season.", z6c: "I start flat out: pole, track record, podium and win. Then a disputed disqualification and an injury end my season.", z6d0: "Championship", z6v0: "Yamaha R3 Cup", z6d1: "Start", z6v1: "Pole, track record, podium, win", z6d2: "Stop", z6v2: "Disputed disqualification and injury", z6s0: "Pole", z6s1: "Track", z6s2: "Win", z7g: "Yamaha R3 Cup", z7t: "Big bikes", z7m0: "Debut", z7l: "<em>Straight into the leading group.</em>", z7c: "From minibikes to the Yamaha R3: fastest laps in races and the podium narrowly missed several times, lost to the team’s technical limits.", z7d0: "Championship", z7v0: "Yamaha R3 Cup", z7d1: "Races", z7v1: "Fastest laps, leading group", z7s0: "Fastest laps", zet: "The beginnings", zel: "Gagliano, a minibike and my father beside me in the pit box.", zer0: "First race, aged 7", zer1: "Three SSBK Junior ASI wins", zer2: "SSBK Junior ASI Champion, Lorenz School scholarship", zer3: "3rd TT Racing Junior B Trophy", zer4: "CNV Ohvale Southern selection Champion, CIV debut in the Top 5", zer5: "SIC Day win, Top 8 Ohvale European, 5th CIV Junior Ohvale", zer6: "4th Italia Cup MiniGP 12 inch", careerLead: "Season by season, from the latest back to the beginning. Nothing was handed to me.", k2027: '2027 Project', h2027a: 'Back to', h2027b: 'Flat Track',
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
      iq1: 'Camarero por la noche.', iq2: 'Mecánico por la mañana.', iq3: 'Lo que hiciera falta para correr.', iqc: '— Marco, del dossier 2026', z1g: "ESBK", z1t: "Empezar de cero", z1m0: "España", z1m1: "Presupuesto reducido", z1l: "<em>P8 en Estoril</em> con lo poco que quedaba.", z1c: "Sin el Mundial casi todos los patrocinadores se van. Me mudo a España y corro el ESBK con un equipo de medios limitados: dos rondas, demasiados problemas técnicos, y nos separamos.", z1d0: "Campeonato", z1v0: "ESBK", z1d1: "Base", z1v1: "Valencia", z1d2: "Resultado", z1v2: "P8 · Estoril", z1s0: "Estoril", z1s1: "Rondas", z2g: "Trofeo Aprilia RS 660", z2t: "Otra vez delante", z2m0: "MMR", z2m1: "Aprilia RS 660", z2m2: "Michelin", z2l: "<em>Podio en Mugello,</em> victoria en Vallelunga.", z2c: "Empiezo luchando por el podio hasta la última curva. Luego MMR da mi sitio a quien trae más presupuesto; en Imola, con otro equipo y sin conocer la pista, peleo delante hasta que la moto me falla. A final de año Michelin me llama a la Coppa Italia: gano en Vallelunga y rozo el Mundial SBK Sportbike.", z2d0: "Campeonato", z2v0: "Trofeo Aprilia RS 660 · Coppa Italia", z2d1: "Equipo", z2v1: "MMR", z2d2: "Moto", z2v2: "Aprilia RS 660 · #12", z2d3: "Imola", z2v3: "P13 en clasificación, dos abandonos desde el grupo de cabeza", z2s0: "Mugello", z2s1: "Vuelta rápida", z2s2: "Vallelunga", z3g: "Alpe Adria", z3t: "El renacer", z3m0: "Gradara Corse", z3m1: "Aprilia RS 660", z3l: "<em>Victoria en el Alpe Adria</em> tras la operación.", z3c: "Firmo con Gradara Corse en un campeonato de altísimo nivel y aprendo de compañeros muy fuertes. Corro con síndrome compartimental en el brazo derecho hasta la operación, y cierro la temporada ganando.", z3d0: "Equipo", z3v0: "Gradara Corse", z3d1: "Moto", z3v1: "Aprilia RS 660", z3d2: "Obstáculo", z3v2: "Síndrome compartimental, brazo derecho", z3d3: "Resultado", z3v3: "Victoria Alpe Adria", z3s0: "Alpe Adria", z4g: "Pirelli Cup 600 SC3", z4t: "El salto a la 600", z4m0: "600 cc", z4m1: "Neumáticos SC3", z4l: "<em>Campeón</em> a falta de dos carreras.", z4c: "Nueva categoría y neumáticos duros SC3 por entender con el calor. Un año para adaptarme, y el título llega igualmente.", z4d0: "Campeonato", z4v0: "Pirelli Cup 600 SC3", z4d1: "Resultado", z4v1: "Campeón", z4s0: "Campeonato", z4s1: "Carreras de margen", z5g: "Mundial de Flat Track", z5t: "El Ranch y el Mundial", z5m0: "Yamaha bLU cRU", z5m1: "R3 Cup · MMR", z5l: "<em>16 años:</em> el más joven del mundo en el Mundial de Flat Track.", z5c: "Yamaha me elige para el Ranch de Valentino Rossi: el más rápido y el mejor en la prueba física. Debuto en el Mundial en Boves y corro el Italiano y la Coppa Italia de Flat Track. En asfalto, en la R3 Cup con MMR, mucho potencial frenado por problemas técnicos.", z5d0: "Ranch", z5v0: "El más rápido, mejor prueba física", z5d1: "Mundial", z5v1: "Boves, con 16 años", z5d2: "Italia", z5v2: "Campeonato Italiano y Coppa Italia FT", z5d3: "Asfalto", z5v3: "Yamaha R3 Cup · MMR", z5s0: "Años", z5s1: "Ranch", z6g: "Yamaha R3 Cup", z6t: "Salida fulgurante", z6m0: "Yamaha R3", z6l: "<em>Pole, récord, podio y victoria</em> al inicio de temporada.", z6c: "Arranco a tope: pole, récord de la pista, podio y victoria. Luego una descalificación discutida y una lesión me paran la temporada.", z6d0: "Campeonato", z6v0: "Yamaha R3 Cup", z6d1: "Inicio", z6v1: "Pole, récord de la pista, podio, victoria", z6d2: "Parada", z6v2: "Descalificación discutida y lesión", z6s0: "Pole", z6s1: "Pista", z6s2: "Victoria", z7g: "Yamaha R3 Cup", z7t: "Ruedas altas", z7m0: "Debut", z7l: "<em>Directo al grupo de cabeza.</em>", z7c: "De la minimoto a la Yamaha R3: vueltas rápidas en carrera y podio rozado varias veces, perdido por los límites técnicos del equipo.", z7d0: "Campeonato", z7v0: "Yamaha R3 Cup", z7d1: "Carreras", z7v1: "Vueltas rápidas, grupo de cabeza", z7s0: "Vueltas rápidas", zet: "Los inicios", zel: "Gagliano, una minimoto y mi padre a mi lado en el box.", zer0: "Primera carrera, con 7 años", zer1: "Tres victorias SSBK Junior ASI", zer2: "Campeón SSBK Junior ASI, beca Lorenz School", zer3: "3.º Trofeo TT Racing Junior B", zer4: "Campeón CNV Ohvale selectiva Sur, debut CIV en el Top 5", zer5: "Victoria SIC Day, Top 8 Europeo Ohvale, 5.º CIV Junior Ohvale", zer6: "4.º Italia Cup MiniGP 12 pulgadas", careerLead: "Temporada a temporada, de la más reciente a los inicios. Nada ha llegado regalado.", k2027: 'Proyecto 2027', h2027a: 'Vuelta al', h2027b: 'Flat Track',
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
