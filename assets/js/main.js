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
    document.documentElement.classList.remove('intro-on');
    document.body.classList.remove('lock');
    try { sessionStorage.setItem('m12-intro', '1'); } catch (e) {}
  };
  const playIntro = () => {
    const fresh = document.createRange().createContextualFragment(tpl).firstElementChild;
    $('#intro').replaceWith(fresh);
    document.documentElement.classList.add('intro-on');           /* new node = animations restart */
    document.body.classList.add('lock');
    fresh.querySelector('#skipIntro').addEventListener('click', endIntro);
    clearTimeout(introTimer); introTimer = setTimeout(endIntro, 3200);
  };
  addEventListener('keydown', e => { if (e.key === 'Escape') endIntro(); });
  let seen = false;
  try { seen = sessionStorage.getItem('m12-intro') === '1'; } catch (e) {}
  if (seen || reduce || location.hash) { $('#intro').classList.add('out'); document.documentElement.classList.remove('intro-on'); } else playIntro();
  window.M12Intro = { play: playIntro };

  /* ---------- Nav ---------- */
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = open => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', !open);
    nav.classList.toggle('menu-open', open);
    nav.classList.remove('hide');
    $('#main').inert = open;
    if (!open && menu.contains(document.activeElement)) burger.focus({preventScroll:true});
    document.body.classList.toggle('lock', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  $('.logo').addEventListener('click', e => { e.preventDefault(); setMenu(false); scrollTo({ top: 0 }); if (!reduce) playIntro(); });

  const links = $$('#menu ul a, .quick a');
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false); });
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


  /* ---------- 2027 teaser: curtains open when in view ---------- */
  const tz = $('.teaser27');
  if (tz) { if (reduce || !('IntersectionObserver' in window)) tz.classList.add('open');
    else { const to = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { tz.classList.add('open'); to.disconnect(); } }), { threshold: .35 }); to.observe(tz); } }

  /* ---------- Contact form: FormSubmit (on the live site), fallback to e-mail app ---------- */
  const form = $('#cform');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const st = $('#fstatus'), lang = document.documentElement.lang;
    const M = { it: ['Compila tutti i campi con un’email valida.', 'Invio in corso…', 'Grazie! Messaggio inviato.', 'Apro la tua app di posta…'],
                en: ['Please fill in all fields with a valid e-mail.', 'Sending…', 'Thank you! Message sent.', 'Opening your e-mail app…'],
                es: ['Rellena todos los campos con un email válido.', 'Enviando…', '¡Gracias! Mensaje enviado.', 'Abriendo tu app de correo…'] }[lang] || [];
    if (!form.checkValidity()) { st.textContent = M[0]; return; }
    if (form._honey.value) return;
    const d = { name: form.name.value, email: form.email.value, message: form.message.value, _subject: 'Sito MARKO12 – nuovo messaggio' };
    st.textContent = M[1];
    try {
      const r = await fetch('https://formsubmit.co/ajax/ssh12work@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
      if (!r.ok) throw 0;
      st.textContent = M[2]; form.reset();
    } catch (err) {
      st.textContent = M[3];
      location.href = 'mailto:ssh12work@gmail.com?subject=' + encodeURIComponent(d._subject) + '&body=' + encodeURIComponent(d.message + '\n\n' + d.name + ' – ' + d.email);
    }
  });

  /* ---------- i18n (IT default, EN, ES) ---------- */
  const T = {
    en: {
      skip: 'Skip to content', skipIntro: 'Skip intro',
      nProfile: 'Gagliano', nWins: 'Results', nCareer: "Journey", n2027: '2027', nGallery: 'Gallery', nContact: "Contact",
      heroEyebrow: 'Gagliano · Catanzaro · <b>88100</b>',
      heroClaim: "A big dream from the deep South",
      ctaCareer: "Discover my journey", ctaContact: "Contact us",
      kProfile: 'Where it all began', hProfile2: '<span class="nw">Catanzaro</span><span class="dot"> · </span><span class="nw">Deep South</span>',
      profileLead: "Marco Paonessa was born in 2006 in Gagliano, a working-class neighbourhood of Catanzaro, where making ends meet was never a given. That is where his determination comes from: at 7 he was already racing, and since then he has turned every obstacle into speed, all the way to titles in Italy and Europe and the World Championship. Today he lives and trains in Valencia.",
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
      iq1: 'Waiter at night.', iq2: 'Mechanic in the morning.', iq3: 'Whatever it took to race.', iqc: '— Marco, from the 2026 brochure', nSocial: "Media & Sponsors", kSocial: "On and off the track", hSocial1: "A growing", hSocial2: "community", socialLead: "Training, paddock, races and Flat Track, told first-hand. On social media a partner’s brand becomes part of Marco’s story, not just a logo on the fairing.", r1: "views on TikTok", r1s: "46.1K likes · 1,779 followers · @marco.twelveee", r2: "Instagram followers", r2s: "80 posts · @markopaonessa12", r3: "views on the most-watched video", r3s: "Racing content that reaches beyond the paddock audience", w1: "Branded content", w1s: "Posts and stories at every race and training session.", w2: "Young audience", w2s: "Fans of road racing, Flat Track and motorbike culture.", w3: "Italy and Spain", w3s: "A community across the two countries where he races.", socialNote: "Instagram and TikTok figures as of 18 December 2026.", kContact: "Contact", hContact1: "Let’s do it", hContact2: "together", leadContact: "For partnerships, sponsorship and press, write to me or follow me on social media.", fName: "Name", fEmail: "Email", fMsg: "Message", fSend: "Send", kNext: "2027 season", hNext1: "The next step,", hNext2: "let’s take it together", ctaSponsor: "Become a sponsor", ctaWrite: "Write to us", cap_eyes: "Focus", cap_c_podio_mugello: "Podium · 3rd Mugello", cap_c_gradara_112: "Gradara Corse · Aprilia RS 660", cap_c_gradara_casco: "In the box", cap_c_alpeadria_trofei: "Alpe Adria trophies", cap_c_2023_piega: "Mugello · Honda 600", cap_c_2023_squadra: "Team and trophies", cap_c_ft_bagarre12: "Flat Track · battle", cap_c_r3_piega: "R3 Cup · MMR", cap_c_r3_mugello: "Mugello · Yamaha R3", cap_c_blucru: "R3 Cup paddock", cap_c_2020_piega: "Debut · Yamaha R3", cap_c_r3_azione: "Leading group", cap_eyes: "Focus", cap_c_podio_mugello: "Podium · 3rd Mugello", cap_c_gradara_112: "Gradara Corse · Aprilia RS 660", cap_c_gradara_casco: "In the box", cap_c_alpeadria_trofei: "Alpe Adria trophies", cap_c_2023_piega: "Mugello · Honda 600", cap_c_2023_squadra: "Team and trophies", cap_c_ft_bagarre12: "Flat Track · battle", cap_c_r3_piega: "R3 Cup · MMR", cap_c_r3_mugello: "Mugello · Yamaha R3", cap_c_blucru: "R3 Cup paddock", cap_c_2020_piega: "Debut · Yamaha R3", cap_c_r3_azione: "Leading group", cap_c_2026_piega: "ESBK · Aprilia RS 660", cap_c_2026_pit: "Pit lane", cap_c_podio_mugello: "Podium · 3rd Mugello", cap_c_gradara_112: "Gradara Corse · Aprilia RS 660", cap_c_gradara_casco: "In the box", cap_c_alpeadria_trofei: "Alpe Adria trophies", cap_c_2023_piega: "Mugello · Honda 600", cap_c_2023_squadra: "Team and trophies", cap_c_ft_bagarre12: "Flat Track · battle", cap_c_r3_piega: "R3 Cup · MMR", cap_c_r3_mugello: "Mugello · Yamaha R3", cap_c_blucru: "R3 Cup paddock", cap_c_2020_piega: "Debut · Yamaha R3", cap_c_r3_azione: "Leading group", kSpon: "Media & sponsors", hSpon1: "Your brand", hSpon2: "on track", sponLead: "In 2027 the 12 races the full Italian Flat Track Championship and targets a wildcard in the World Championship. Every race is content: on the leathers, on the bike, in the paddock and on social media.", c27a: "rounds in the 2027 FIM Flat Track World Championship", c27b: "countries: from Italy to Argentina", c27c: "all 2026 rounds streamed live on FIM-MOTO.TV", c27d: "users of the FIM-MOTO.TV platform", c27note: "The 2027 World Championship starts on 8 May at Terenzano, Italy. Sources: FIM, Cycle News, December 2026.", pl1: "Leathers", pl2: "Bike", pl3: "Helmet", pl4t: "Posts and stories at every race", pl5: "Paddock and events", ctaPack: "Ask for a tailored package", z1g: "ESBK", z1t: "A new chapter in Spain", z1m0: "Spain", z1m1: "Low budget", z1hl: "P8 · Navarra · Estoril", cap_c_2026_piega: "ESBK · Aprilia RS 660", cap_c_2026_pit: "Pit lane", z1l: "<em>P8 at Navarra and Estoril</em> in ESBK.", z1c: "Marco chooses Spain as his base to train and grow. On a reduced budget he takes on the ESBK championship and finishes eighth in both rounds he contests, at Navarra and Estoril. With that chapter closed, he focuses all his preparation on the 2027 Flat Track project.", z1d0: "Championship", z1v0: "ESBK", z1d1: "Base", z1v1: "Valencia", z1d2: "Results", z1v2: "P8 Navarra · P8 Estoril", z1s0: "Navarra", z1s1: "Estoril", z2g: "Aprilia RS 660 Trophy", z2t: "Aprilia RS 660 Trophy", z2m0: "MMR / IVR Project", z2m1: "Aprilia RS 660", z2m2: "Michelin", z2hl: "P3 · Mugello", cap_c_podio_mugello: "Podium · 3rd Mugello", z2l: "<em>Podium and fastest lap</em> at Mugello, win at Vallelunga.", z2c: "A season that confirms his speed: third place and fastest lap at Mugello, always fighting for the podium. Even after a mid-season team change he stays competitive: at Imola, without knowing the track, he runs in the leading group. At the end of the year Michelin selects him to test its tyres in the Coppa Italia, and he answers by winning at Vallelunga. His performances draw interest from the WorldSBK Sportbike class.", z2d0: "Championship", z2v0: "Aprilia RS 660 Trophy", z2d1: "Team", z2v1: "MMR / IVR Project", z2d2: "Bike", z2v2: "Aprilia RS 660 · #12", z2s0: "Mugello", z2s1: "Fastest lap", z2s2: "Vallelunga", z3g: "Alpe Adria", z3t: "Gradara Corse · Alpe Adria", z3m0: "Gradara Corse", z3m1: "Aprilia RS 660", z3hl: "Win · Alpe Adria", cap_c_gradara_112: "Gradara Corse · Aprilia RS 660", cap_c_gradara_casco: "In the box", cap_c_alpeadria_trofei: "Alpe Adria trophies", z3l: "<em>Alpe Adria win</em> after arm surgery.", z3c: "With Gradara Corse he takes on a top-level championship and grows alongside benchmark teammates. He races much of the season with compartment syndrome in his right arm: after surgery he is straight back at the front and closes the year with a win at Alpe Adria.", z3d0: "Team", z3v0: "Gradara Corse", z3d1: "Bike", z3v1: "Aprilia RS 660", z3d2: "Setback", z3v2: "Compartment syndrome, right arm", z3d3: "Result", z3v3: "Alpe Adria win", z3s0: "Alpe Adria", z4g: "Pirelli Cup 600 SC3", z4t: "Pirelli Cup 600 title", z4m0: "600 cc", z4m1: "SC3 tyres", z4hl: "Champion", cap_c_2023_piega: "Mugello · Honda 600", cap_c_2023_squadra: "Team and trophies", z4l: "<em>Pirelli Cup 600 SC3 Champion</em> with two races to spare.", z4c: "First year in the 600 class and the title straight away: Marco adapts quickly to the category and to hard SC3 tyres in high temperatures, sealing the championship with two races to spare.", z4d0: "Championship", z4v0: "Pirelli Cup 600 SC3", z4d1: "Bike", z4v1: "Honda 600", z4d2: "Result", z4v2: "Champion", z4s0: "Championship", z4s1: "Races to spare", z5g: "Flat Track World Championship", z5t: "Yamaha Ranch and Flat Track World Championship", z5m0: "Yamaha bLU cRU", z5m1: "R3 Cup · MMR", z5hl: "World Ch. at 16", cap_c_2022_derapata: "Flat Track", cap_c_2022_ranch: "Motor Ranch VR46", cap_c_2022_sorriso: "Flat Track paddock", z5l: "<em>Aged 16</em>, the youngest in the world in the Flat Track World Championship.", z5c: "A standout year on tarmac and dirt. Yamaha selects him for the bLU cRU campus at Valentino Rossi’s Ranch, where he is the fastest and the best in the physical test. At 16 he debuts in the FIM Flat Track World Championship at Boves, the youngest in the world to do so, and races the Italian Flat Track Championship and Coppa Italia. On tarmac, in the R3 Cup with MMR, he shows great potential.", z5d0: "World Ch.", z5v0: "FIM Flat Track World Championship · Boves", z5d1: "VR46 Ranch", z5v1: "Fastest and best in the physical test", z5d2: "Italy", z5v2: "Italian Championship and Coppa Italia Flat Track", z5d3: "Tarmac", z5v3: "Yamaha R3 Cup · MMR", z5s0: "Age at World Ch. debut", z5s1: "At the VR46 Ranch", z6g: "Yamaha R3 Cup", z6t: "Yamaha R3 Cup", z6m0: "Yamaha R3", z6hl: "Pole · Record · Win", cap_c_r3_mugello: "Mugello · Yamaha R3", cap_c_blucru: "R3 Cup paddock", z6l: "<em>Pole, track record, podium and win</em> at the start of the championship.", z6c: "Well-known rider Emanuele Pusceddu picks him to race for his team, EMC2 Squadra Corse. A front-running start: pole, track record, podium and win. A disputed disqualification and an injury cut the season short, but his speed is now proven.", z6d0: "Championship", z6v0: "Yamaha R3 Cup", z6d1: "Team", z6v1: "EMC2 Squadra Corse · chosen by Emanuele Pusceddu", z6d2: "Start", z6v2: "Pole, track record, podium, win", z6d3: "Stop", z6v3: "Disputed disqualification and injury", z6s0: "Pole", z6s1: "Track", z6s2: "Win", z7g: "Yamaha R3 Cup", z7t: "R3 Cup debut", z7m0: "Debut", z7hl: "Leading group", cap_c_2020_piega: "Debut · Yamaha R3", cap_c_r3_azione: "Leading group", z7l: "<em>Debut</em> on full-size bikes.", z7c: "The jump from MiniGP to the Yamaha R3 is immediate: fastest laps in races, consistently in the leading group and close to the podium several times.", z7d0: "Championship", z7v0: "Yamaha R3 Cup", z7d1: "Races", z7v1: "Fastest laps, leading group", z7s0: "Fastest laps", zet: "From minibikes to road racing", zesub: "The talent shows straight away.", zel: "His first minibike race at 7, with his father by his side. Then Ohvale, SIC and MiniGP: wins, titles and podiums all over Italy, up to the jump to full-size bikes.", zetag: "The beginnings", zer0: "4th Italia Cup MiniGP 12 inch, 3 podiums and a win", zer1: "SIC Day win, Top 8 Ohvale European, 5th CIV Junior Ohvale", zer2: "CNV Ohvale Southern selection Champion, CIV debut in the Top 5", zer3: "3rd TT Racing Junior B Trophy", zer4: "SSBK Junior ASI Champion, Lorenzo School scholarship", zer5: "Three SSBK Junior ASI wins", zer6: "First races, first wins", zecap1: "Minibike · first race 2013", zecap2: "SIC Supermoto Day · 2018", careerLead: "Season by season, the rise of a rider who has built his career on talent, hard work and determination.", k2027: "Next season", t27sub: "New year, new challenge: the return to Flat Track.", h2027a: 'Back to', h2027b: 'Flat Track',
      lead2027: '2027 starts again on dirt. Marco is preparing in Spain, training on tracks such as Rocco’s and Alcarràs.',
      g1: 'Target: Italian Flat Track Championship', g2: 'One or more World Championship wildcards', g3: 'Evaluating other national and European championships',
      note2027: 'Programme being defined: team, calendar and partners are not yet confirmed.', cta2027: 'Back the project',
      kGallery: 'Gallery', hGallery1: 'On track', hGallery2: 'and off', fAll: 'All', fSpeed: 'Road racing',
      credits: 'Photos: rider’s archive, photographer credits where shown.'
    },
    es: {
      skip: 'Ir al contenido', skipIntro: 'Saltar intro',
      nProfile: 'Gagliano', nWins: 'Palmarés', nCareer: "Trayectoria", n2027: '2027', nGallery: 'Galería', nContact: "Contacto",
      heroEyebrow: 'Gagliano · Catanzaro · <b>88100</b>',
      heroClaim: "Un gran sueño desde el sur profundo",
      ctaCareer: "Descubre mi camino", ctaContact: "Contáctanos",
      kProfile: 'Donde empieza todo', hProfile2: '<span class="nw">Catanzaro</span><span class="dot"> · </span><span class="nw">Sur profundo</span>',
      profileLead: "Marco Paonessa nace en 2006 en Gagliano, un barrio popular de Catanzaro, donde llegar a fin de mes no era algo seguro. De ahí nace su determinación: con 7 años ya compite y desde entonces convierte cada obstáculo en velocidad, hasta los títulos en Italia y Europa y el Mundial. Hoy vive y entrena en Valencia.",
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
      iq1: 'Camarero por la noche.', iq2: 'Mecánico por la mañana.', iq3: 'Lo que hiciera falta para correr.', iqc: '— Marco, del dossier 2026', nSocial: "Medios y patrocinio", kSocial: "Dentro y fuera de la pista", hSocial1: "Una comunidad", hSocial2: "que crece", socialLead: "Entrenamientos, paddock, carreras y Flat Track contados en primera persona. En redes, la marca de un patrocinador entra en la historia de Marco, no se queda en un logo en el carenado.", r1: "visualizaciones en TikTok", r1s: "46,1K me gusta · 1.779 seguidores · @marco.twelveee", r2: "seguidores en Instagram", r2s: "80 publicaciones · @markopaonessa12", r3: "visualizaciones en el vídeo más visto", r3s: "Contenido racing que llega más allá del público del paddock", w1: "Contenido con la marca", w1s: "Posts y stories en cada carrera y entrenamiento.", w2: "Público joven", w2s: "Aficionados a la velocidad, el Flat Track y la cultura motera.", w3: "Italia y España", w3s: "Una comunidad entre los dos países en los que corre.", socialNote: "Datos de Instagram y TikTok a 18 de diciembre de 2026.", kContact: "Contacto", hContact1: "Hagámoslo", hContact2: "juntos", leadContact: "Para colaboraciones, patrocinios y prensa, escríbeme o sígueme en redes.", fName: "Nombre", fEmail: "Email", fMsg: "Mensaje", fSend: "Enviar", kNext: "Temporada 2027", hNext1: "El próximo paso,", hNext2: "hagámoslo juntos", ctaSponsor: "Ser patrocinador", ctaWrite: "Escríbenos", cap_eyes: "Concentración", cap_c_podio_mugello: "Podio · 3.º Mugello", cap_c_gradara_112: "Gradara Corse · Aprilia RS 660", cap_c_gradara_casco: "En el box", cap_c_alpeadria_trofei: "Trofeos Alpe Adria", cap_c_2023_piega: "Mugello · Honda 600", cap_c_2023_squadra: "Equipo y trofeos", cap_c_ft_bagarre12: "Flat Track · batalla", cap_c_r3_piega: "R3 Cup · MMR", cap_c_r3_mugello: "Mugello · Yamaha R3", cap_c_blucru: "Paddock R3 Cup", cap_c_2020_piega: "Debut · Yamaha R3", cap_c_r3_azione: "Grupo de cabeza", cap_eyes: "Concentración", cap_c_podio_mugello: "Podio · 3.º Mugello", cap_c_gradara_112: "Gradara Corse · Aprilia RS 660", cap_c_gradara_casco: "En el box", cap_c_alpeadria_trofei: "Trofeos Alpe Adria", cap_c_2023_piega: "Mugello · Honda 600", cap_c_2023_squadra: "Equipo y trofeos", cap_c_ft_bagarre12: "Flat Track · batalla", cap_c_r3_piega: "R3 Cup · MMR", cap_c_r3_mugello: "Mugello · Yamaha R3", cap_c_blucru: "Paddock R3 Cup", cap_c_2020_piega: "Debut · Yamaha R3", cap_c_r3_azione: "Grupo de cabeza", cap_c_2026_piega: "ESBK · Aprilia RS 660", cap_c_2026_pit: "Pit lane", cap_c_podio_mugello: "Podio · 3.º Mugello", cap_c_gradara_112: "Gradara Corse · Aprilia RS 660", cap_c_gradara_casco: "En el box", cap_c_alpeadria_trofei: "Trofeos Alpe Adria", cap_c_2023_piega: "Mugello · Honda 600", cap_c_2023_squadra: "Equipo y trofeos", cap_c_ft_bagarre12: "Flat Track · batalla", cap_c_r3_piega: "R3 Cup · MMR", cap_c_r3_mugello: "Mugello · Yamaha R3", cap_c_blucru: "Paddock R3 Cup", cap_c_2020_piega: "Debut · Yamaha R3", cap_c_r3_azione: "Grupo de cabeza", kSpon: "Medios y patrocinio", hSpon1: "Tu marca", hSpon2: "en pista", sponLead: "En 2027 el 12 corre todo el Campeonato Italiano de Flat Track y busca una wildcard en el Mundial. Cada carrera es contenido: en el mono, en la moto, en el paddock y en redes.", c27a: "rondas en el Mundial FIM de Flat Track 2027", c27b: "países: de Italia a Argentina", c27c: "todas las rondas de 2026 en directo en FIM-MOTO.TV", c27d: "usuarios de la plataforma FIM-MOTO.TV", c27note: "El Mundial 2027 arranca el 8 de mayo en Terenzano, Italia. Fuentes: FIM, Cycle News, diciembre de 2026.", pl1: "Mono", pl2: "Moto", pl3: "Casco", pl4t: "Posts y stories en cada carrera", pl5: "Paddock y eventos", ctaPack: "Pide un paquete a medida", z1g: "ESBK", z1t: "Nuevo capítulo en España", z1m0: "España", z1m1: "Presupuesto reducido", z1hl: "P8 · Navarra · Estoril", cap_c_2026_piega: "ESBK · Aprilia RS 660", cap_c_2026_pit: "Pit lane", z1l: "<em>P8 en Navarra y en Estoril</em> en el ESBK.", z1c: "Marco elige España como base para entrenar y crecer. Con un presupuesto reducido afronta el campeonato ESBK y termina octavo en las dos rondas disputadas, en Navarra y en Estoril. Cerrada la experiencia con el equipo, centra toda su preparación en el proyecto Flat Track 2027.", z1d0: "Campeonato", z1v0: "ESBK", z1d1: "Base", z1v1: "Valencia", z1d2: "Resultados", z1v2: "P8 Navarra · P8 Estoril", z1s0: "Navarra", z1s1: "Estoril", z2g: "Trofeo Aprilia RS 660", z2t: "Trofeo Aprilia RS 660", z2m0: "MMR / IVR Project", z2m1: "Aprilia RS 660", z2m2: "Michelin", z2hl: "P3 · Mugello", cap_c_podio_mugello: "Podio · 3.º Mugello", z2l: "<em>Podio y vuelta rápida</em> en Mugello, victoria en Vallelunga.", z2c: "Una temporada que confirma su velocidad: tercer puesto y vuelta rápida en Mugello, siempre luchando por el podio. Incluso tras el cambio de equipo a mitad de año sigue siendo competitivo: en Imola, sin conocer la pista, rueda en el grupo de cabeza. A final de año Michelin lo elige para probar sus neumáticos en la Coppa Italia y él responde ganando en Vallelunga. Sus actuaciones despiertan el interés del Mundial SBK, clase Sportbike.", z2d0: "Campeonato", z2v0: "Trofeo Aprilia RS 660", z2d1: "Equipo", z2v1: "MMR / IVR Project", z2d2: "Moto", z2v2: "Aprilia RS 660 · #12", z2s0: "Mugello", z2s1: "Vuelta rápida", z2s2: "Vallelunga", z3g: "Alpe Adria", z3t: "Gradara Corse · Alpe Adria", z3m0: "Gradara Corse", z3m1: "Aprilia RS 660", z3hl: "Victoria · Alpe Adria", cap_c_gradara_112: "Gradara Corse · Aprilia RS 660", cap_c_gradara_casco: "En el box", cap_c_alpeadria_trofei: "Trofeos Alpe Adria", z3l: "<em>Victoria en el Alpe Adria</em> tras la operación del brazo.", z3c: "Con Gradara Corse afronta un campeonato de altísimo nivel y crece junto a compañeros de referencia. Corre gran parte de la temporada con un síndrome compartimental en el brazo derecho: tras la operación vuelve enseguida delante y cierra el año ganando en el Alpe Adria.", z3d0: "Equipo", z3v0: "Gradara Corse", z3d1: "Moto", z3v1: "Aprilia RS 660", z3d2: "Obstáculo", z3v2: "Síndrome compartimental, brazo derecho", z3d3: "Resultado", z3v3: "Victoria Alpe Adria", z3s0: "Alpe Adria", z4g: "Pirelli Cup 600 SC3", z4t: "Título Pirelli Cup 600", z4m0: "600 cc", z4m1: "Neumáticos SC3", z4hl: "Campeón", cap_c_2023_piega: "Mugello · Honda 600", cap_c_2023_squadra: "Equipo y trofeos", z4l: "<em>Campeón Pirelli Cup 600 SC3</em> a falta de dos carreras.", z4c: "Primer año en la clase 600 y el título a la primera: Marco se adapta rápido a la categoría y a los neumáticos duros SC3 con altas temperaturas, y cierra el campeonato a falta de dos carreras.", z4d0: "Campeonato", z4v0: "Pirelli Cup 600 SC3", z4d1: "Moto", z4v1: "Honda 600", z4d2: "Resultado", z4v2: "Campeón", z4s0: "Campeonato", z4s1: "Carreras de margen", z5g: "Mundial de Flat Track", z5t: "Ranch Yamaha y Mundial de Flat Track", z5m0: "Yamaha bLU cRU", z5m1: "R3 Cup · MMR", z5hl: "Mundial con 16 años", cap_c_2022_derapata: "Flat Track", cap_c_2022_ranch: "Motor Ranch VR46", cap_c_2022_sorriso: "Paddock Flat Track", z5l: "<em>Con 16 años</em>, el más joven del mundo en el Mundial de Flat Track.", z5c: "Un año como protagonista en asfalto y en tierra. Yamaha lo selecciona para el campus bLU cRU en el Ranch de Valentino Rossi, donde es el más rápido y el mejor en la prueba física. Con 16 años debuta en el FIM Flat Track World Championship en Boves, el más joven del mundo en lograrlo, y corre el Campeonato Italiano y la Coppa Italia de Flat Track. En asfalto, en la R3 Cup con MMR, demuestra un gran potencial.", z5d0: "Mundial", z5v0: "FIM Flat Track World Championship · Boves", z5d1: "Ranch VR46", z5v1: "El más rápido y el mejor en la prueba física", z5d2: "Italia", z5v2: "Campeonato Italiano y Coppa Italia Flat Track", z5d3: "Asfalto", z5v3: "Yamaha R3 Cup · MMR", z5s0: "Años en el debut mundial", z5s1: "En el Ranch VR46", z6g: "Yamaha R3 Cup", z6t: "Yamaha R3 Cup", z6m0: "Yamaha R3", z6hl: "Pole · Récord · Victoria", cap_c_r3_mugello: "Mugello · Yamaha R3", cap_c_blucru: "Paddock R3 Cup", z6l: "<em>Pole, récord de la pista, podio y victoria</em> al inicio del campeonato.", z6c: "El conocido piloto Emanuele Pusceddu lo elige para correr en su equipo, el EMC2 Squadra Corse. Un arranque como protagonista: pole, récord de la pista, podio y victoria. Una descalificación discutida y una lesión interrumpen la temporada, pero su velocidad ya está demostrada.", z6d0: "Campeonato", z6v0: "Yamaha R3 Cup", z6d1: "Equipo", z6v1: "EMC2 Squadra Corse · elegido por Emanuele Pusceddu", z6d2: "Inicio", z6v2: "Pole, récord de la pista, podio, victoria", z6d3: "Parada", z6v3: "Descalificación discutida y lesión", z6s0: "Pole", z6s1: "Pista", z6s2: "Victoria", z7g: "Yamaha R3 Cup", z7t: "Debut en la R3 Cup", z7m0: "Debut", z7hl: "Grupo de cabeza", cap_c_2020_piega: "Debut · Yamaha R3", cap_c_r3_azione: "Grupo de cabeza", z7l: "<em>Debut</em> en motos grandes.", z7c: "El salto de las MiniGP a la Yamaha R3 es inmediato: vueltas rápidas en carrera, siempre en el grupo de cabeza y varias veces cerca del podio.", z7d0: "Campeonato", z7v0: "Yamaha R3 Cup", z7d1: "Carreras", z7v1: "Vueltas rápidas, grupo de cabeza", z7s0: "Vueltas rápidas", zet: "De las minimotos a la velocidad", zesub: "El talento aparece enseguida.", zel: "Su primera carrera en minimoto con 7 años, con su padre a su lado. Después Ohvale, SIC y MiniGP: victorias, títulos y podios por toda Italia, hasta el salto a las motos grandes.", zetag: "Los inicios", zer0: "4.º Italia Cup MiniGP 12 pulgadas, 3 podios y una victoria", zer1: "Victoria SIC Day, Top 8 Europeo Ohvale, 5.º CIV Junior Ohvale", zer2: "Campeón CNV Ohvale selectiva Sur, debut CIV en el Top 5", zer3: "3.º Trofeo TT Racing Junior B", zer4: "Campeón SSBK Junior ASI, beca Lorenzo School", zer5: "Tres victorias SSBK Junior ASI", zer6: "Primeras carreras, primeras victorias", zecap1: "Minimoto · primera carrera 2013", zecap2: "SIC Supermoto Day · 2018", careerLead: "Temporada a temporada, el crecimiento de un piloto que ha construido su carrera con talento, trabajo y determinación.", k2027: "Próxima temporada", t27sub: "Nuevo año, nuevo reto: la vuelta al Flat Track.", h2027a: 'Vuelta al', h2027b: 'Flat Track',
      lead2027: 'El 2027 vuelve a la tierra. Marco se prepara en España, entrenando también en pistas como Rocco’s y Alcarràs.',
      g1: 'Objetivo: Campeonato Italiano de Flat Track', g2: 'Una o más wildcards en el Mundial', g3: 'Valoración de otros campeonatos nacionales y europeos',
      note2027: 'Programa en definición: equipo, calendario y patrocinadores aún no confirmados.', cta2027: 'Apoya el proyecto',
      kGallery: 'Galería', hGallery1: 'En pista', hGallery2: 'y fuera', fAll: 'Todas', fSpeed: 'Velocidad',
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
